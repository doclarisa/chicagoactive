// Neon serverless driver adapter (WebSocket) so the client works in Vercel's
// serverless runtime. Pooled DATABASE_URL is correct here; the singleton
// guard prevents connection exhaustion during Next.js hot-reload.
import { PrismaClient } from "@/app/generated/prisma/client";
import { PrismaNeon } from "@prisma/adapter-neon";
import { unstable_cache } from "next/cache";

const adapter = new PrismaNeon({ connectionString: process.env.DATABASE_URL! });

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export const prisma = globalForPrisma.prisma ?? new PrismaClient({ adapter });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

// Shared fetch for every route that needs "all published listings" --
// city/category/activities/chicago-tag pages all pull from this same set
// and filter client-side. Several of those routes use generateStaticParams,
// which means Next tries to fully prerender every one of them (every city,
// every category, ...) during `next build` -- a single DB hiccup there
// doesn't just break one page, it aborts the entire build/export and blocks
// the whole deployment (confirmed 2026-09-26: a Neon quota outage took down
// every subsequent deploy, not just the pages that touch the DB at
// runtime). unstable_cache only ever caches a *successful* result (a thrown
// error inside it is never cached), and the try/catch here is outside that
// cache so a failed attempt never poisons it -- it just falls back to an
// empty list for that one request/prerender, and the next attempt (once the
// DB is reachable) repopulates the cache normally.
// Neon's free tier suspends the database when idle, and the first WebSocket
// connection after a wake-up (or a dropped one) can fail with a bare
// ErrorEvent. Seen in Vercel runtime errors 2026-12-07/08 on this exact query,
// and as intermittent 5xx on listing pages in Search Console. A short retry
// covers the wake-up window so Googlebot gets a page instead of a 500.
export async function withDbRetry<T>(fn: () => Promise<T>, attempts = 3): Promise<T> {
  let lastError: unknown;
  for (let i = 0; i < attempts; i++) {
    try {
      return await fn();
    } catch (e) {
      lastError = e;
      if (i < attempts - 1) await new Promise((r) => setTimeout(r, 400 * (i + 1)));
    }
  }
  throw lastError;
}

const getPublishedListingsCached = unstable_cache(
  async () =>
    withDbRetry(() => prisma.listing.findMany({ where: { status: "PUBLISHED" }, orderBy: { name: "asc" } })),
  ["published-listings-all"],
  { revalidate: 3600, tags: ["listings"] },
);

// Single listing by slug for the /[slug] detail page (generateMetadata and
// the page both call it, so the cache also de-dupes that double lookup).
// Not wrapped in a safe fallback on purpose: if the DB is truly down after
// retries, a 500 makes Google retry later, while a fake 404 would tell it the
// page is gone.
const getListingBySlugCached = unstable_cache(
  async (slug: string) => withDbRetry(() => prisma.listing.findUnique({ where: { slug } })),
  ["listing-by-slug"],
  { revalidate: 3600, tags: ["listings"] },
);

// unstable_cache stores results as JSON, so DateTime columns come back as
// strings. Turn them back into Dates so callers can keep using
// listing.lastVerified.toLocaleDateString() etc.
export async function getListingBySlug(slug: string) {
  // A cached "not found" can outlive a newly added listing by up to an hour,
  // so a miss is always re-checked against the database before we 404.
  const listing =
    (await getListingBySlugCached(slug)) ??
    (await withDbRetry(() => prisma.listing.findUnique({ where: { slug } })));
  if (!listing) return null;
  return {
    ...listing,
    lastVerified: new Date(listing.lastVerified),
    createdAt: new Date(listing.createdAt),
    updatedAt: new Date(listing.updatedAt),
  };
}

export async function getPublishedListingsSafe() {
  try {
    return await getPublishedListingsCached();
  } catch (e) {
    console.error("getPublishedListingsSafe: DB unreachable, falling back to an empty list", e);
    return [];
  }
}
