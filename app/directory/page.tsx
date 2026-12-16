import type { Metadata } from "next";
import Link from "next/link";
import { getPublishedListingsSafe } from "@/lib/db";
import { CATEGORIES } from "@/lib/categories";
import { COUNTIES } from "@/lib/counties";
import { DAYS } from "@/lib/days";
import ListingCard from "@/components/ListingCard";
import Breadcrumbs from "@/components/Breadcrumbs";
import PageFaq from "@/components/PageFaq";
import { itemListSchema, type FaqItem } from "@/lib/schema";
import { buildPageFaq } from "@/lib/pageFaq";

type SearchParams = {
  county?: string;
  category?: string;
  cost?: string;
  day?: string;
};

const PAGE_FAQS: FaqItem[] = [
  {
    question: "Is everything in this directory really free?",
    answer:
      "No, and we don't claim it is. Most listings are free or low-cost, but some -- like discounted museum admission days -- genuinely charge a fee. Use the cost filter below (Free / $ / $$) to see only what matches your budget.",
  },
  {
    question: "How do I find something specific to my town or neighborhood?",
    answer:
      "Filter by county below, or browse by area from the homepage -- every Chicagoland city and Chicago neighborhood with its own listings has a dedicated page grouping everything nearby.",
  },
  {
    question: "How often is this directory updated?",
    answer:
      "Listings are checked against the organization's own website and re-verified periodically; each listing page shows when it was last verified. Programs change -- always confirm current hours and cost directly with the organizer before visiting.",
  },
];

// Canonical points at the unfiltered page regardless of ?county/?category/
// etc. — filter combinations are the same content, not distinct pages, so
// this avoids duplicate-content signals from the query params. Title/
// description are computed from the live total rather than a static
// string -- a bare "Directory" told a searcher nothing about scope.
export async function generateMetadata(): Promise<Metadata> {
  const all = await getPublishedListingsSafe();
  const title = `Chicagoland Senior Activities Directory: ${all.length} Programs`;
  const description = `Browse all ${all.length} free and low-cost activities for active adults 50+ across Chicagoland -- filter by county, category, cost, and day.`;
  return {
    // absolute: drop the brand-suffix template -- keeps this well under
    // Google's ~60-char display budget.
    title: { absolute: title },
    description,
    alternates: { canonical: "/directory" },
    openGraph: { title, description },
  };
}

const selectClass =
  "min-h-12 rounded-pill border border-flag-blue-tint-2 bg-white px-4 text-base font-semibold text-ink focus:border-flag-blue";

export default async function DirectoryPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const { county, category, cost, day } = await searchParams;

  // Unlike city/category pages, /directory takes filters via searchParams,
  // which forces Next to render it dynamically -- so it can't fall back to
  // a statically cached page the way the rest of the site can. Without the
  // shared cache+fallback in getPublishedListingsSafe, every single
  // request (including every Googlebot crawl) would need a live,
  // successful DB round-trip, so a transient DB hiccup (e.g. a Neon quota
  // blip) took this one page down while the rest of the site kept serving
  // cached pages.
  const all = await getPublishedListingsSafe();

  const listings = all.filter((l) => {
    if (county && l.county !== county) return false;
    if (category && l.category !== category) return false;
    if (cost && l.cost !== cost) return false;
    if (day) {
      const days = Array.isArray(l.days) ? (l.days as string[]) : [];
      if (!days.includes(day)) return false;
    }
    return true;
  });

  const hasFilters = Boolean(county || category || cost || day);
  const faqItems = [...PAGE_FAQS, ...buildPageFaq(all)];

  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6 sm:py-12">
      {listings.length > 0 && (
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(
              itemListSchema(listings.map((l) => ({ name: l.name, path: `/${l.slug}` }))),
            ),
          }}
        />
      )}
      <Breadcrumbs crumbs={[{ name: "Home", path: "/" }, { name: "Directory", path: "/directory" }]} />
      <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">Directory</h1>
      <p className="mt-2 text-lg text-ink-muted">
        {all.length} free and low-cost activities for active adults 50+, all across Chicagoland —
        filter by county, category, cost, or day below.
      </p>

      <form
        method="get"
        className="mt-6 flex flex-wrap gap-3 rounded-card bg-flag-blue-tint p-4"
      >
        <select
          name="county"
          aria-label="Filter by county"
          defaultValue={county ?? ""}
          className={selectClass}
        >
          <option value="">All counties</option>
          {COUNTIES.map((c) => (
            <option key={c} value={c}>
              {c} County
            </option>
          ))}
        </select>

        <select
          name="category"
          aria-label="Filter by category"
          defaultValue={category ?? ""}
          className={selectClass}
        >
          <option value="">All categories</option>
          {CATEGORIES.map((c) => (
            <option key={c.slug} value={c.slug}>
              {c.label}
            </option>
          ))}
        </select>

        <select
          name="cost"
          aria-label="Filter by cost"
          defaultValue={cost ?? ""}
          className={selectClass}
        >
          <option value="">Any cost</option>
          <option value="FREE">Free</option>
          <option value="LOW_COST">$</option>
          <option value="PAID">$$</option>
        </select>

        <select
          name="day"
          aria-label="Filter by day"
          defaultValue={day ?? ""}
          className={selectClass}
        >
          <option value="">Any day</option>
          {DAYS.map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </select>

        <button
          type="submit"
          className="min-h-12 rounded-pill bg-flag-blue-ink px-6 text-base font-bold text-white"
        >
          Filter
        </button>
        {hasFilters && (
          <Link
            href="/directory"
            className="flex min-h-12 items-center rounded-pill px-4 text-base font-semibold text-ink-muted no-underline hover:bg-white"
          >
            Clear
          </Link>
        )}
      </form>

      <p className="mt-4 text-base text-ink-muted">
        Need a ride there?{" "}
        <Link
          href="/guides/senior-transportation-chicago"
          className="font-semibold text-flag-blue-ink no-underline hover:underline"
        >
          See senior transportation options →
        </Link>
      </p>

      <p className="mt-6 text-base font-semibold text-ink-muted">
        {listings.length} result{listings.length === 1 ? "" : "s"}
      </p>

      {listings.length === 0 ? (
        <p className="mt-4 text-lg text-ink-muted">
          Nothing matches yet — try clearing a filter.
        </p>
      ) : (
        <ul className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {listings.map((l) => (
            <li key={l.id}>
              <ListingCard listing={l} />
            </li>
          ))}
        </ul>
      )}

      {!hasFilters && <PageFaq items={faqItems} />}
    </main>
  );
}
