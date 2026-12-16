import Link from "next/link";
import { getPublishedListingsSafe } from "@/lib/db";
import ListingCard from "@/components/ListingCard";
import Breadcrumbs from "@/components/Breadcrumbs";
import PageFaq from "@/components/PageFaq";
import { itemListSchema, type FaqItem } from "@/lib/schema";
import { buildPageFaq } from "@/lib/pageFaq";
import { CHICAGO_CELLS } from "@/lib/activityCounties";

// Hand-authored answers to real question-style queries GSC showed ranking
// 7-11 with 0 clicks -- rendered ahead of the generic computed pair.
const PAGE_FAQS: FaqItem[] = [
  {
    question: "Where can I enroll an older adult in organized senior activities?",
    answer:
      "In Chicago, start with one of the city's 20 DFSS neighborhood senior centers (listed below by neighborhood) or a citywide program like Chicago Park District's senior programming or CJE SeniorLife's My Go-To Place. Each one has its own sign-up process, from just showing up to a short registration form -- check the specific listing.",
  },
  {
    question: "Which senior activity centers offer engaging daytime programs?",
    answer:
      "All 20 of Chicago's DFSS Regional and Satellite Senior Centers run a daily weekday slate of fitness, computer, art, dance, and social programming, plus the daily Golden Diners lunch. Each center's own listing below details its specific weekly calendar.",
  },
  {
    question: "Who offers supervised group activities for older adults?",
    answer:
      "DFSS senior centers, Chicago Park District, and library-run programs all staff their senior programming with their own activity leaders or instructors -- these are scheduled, supervised group activities, not unsupervised drop-in space. Each listing names the specific activities and leader.",
  },
];

const DESCRIPTION =
  "Free and low-cost senior programs across Chicago — the city's 20 DFSS neighborhood senior centers plus citywide Park District, library, and museum programs for adults 50+.";

// Same free/count/year treatment as /city/[citySlug] and /category/[category]
// -- matches "senior activities Chicago" search phrasing better than the
// site's own brand language, with a real live count rather than a static claim.
export async function generateMetadata() {
  const all = await getPublishedListingsSafe();
  const listings = all.filter((l) => l.citySlug === "chicago");
  const count = listings.length;
  const freeCount = listings.filter((l) => l.cost === "FREE").length;
  const freePrefix = count === 0 ? "" : freeCount === count ? "Free " : freeCount > 0 ? "Free & Low-Cost " : "";
  const year = new Date().getFullYear();
  const countSuffix = count > 0 ? ` — ${count} Program${count === 1 ? "" : "s"}` : "";
  const title = `${freePrefix}Senior Activities in Chicago (${year})${countSuffix}`;
  return {
    // absolute: drop the brand-suffix template -- keeps this well under
    // Google's ~60-char display budget.
    title: { absolute: title },
    description: DESCRIPTION,
    alternates: { canonical: "/chicago" },
    openGraph: { title, description: DESCRIPTION },
  };
}

// Chicago gets one hub page, not 20 near-identical neighborhood pages — every
// DFSS satellite/regional center runs the same uniform citywide activity set,
// so per-neighborhood pages would have been a doorway pattern. This page
// aggregates all Chicago-city listings: the 20 DFSS venues (grouped by
// neighborhood) plus citywide programs that aren't tied to one center.
export default async function ChicagoHub() {
  const all = await getPublishedListingsSafe();
  const listings = all.filter((l) => l.citySlug === "chicago");

  const neighborhoodCenters = listings.filter((l) => l.neighborhoodSlug !== "");
  const citywide = listings.filter((l) => l.neighborhoodSlug === "");
  const faqItems = [...PAGE_FAQS, ...buildPageFaq(listings)];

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
      <Breadcrumbs
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Directory", path: "/directory" },
          { name: "Chicago", path: "/chicago" },
        ]}
      />

      <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
        Senior Activities in Chicago
      </h1>

      <p className="mt-4 text-lg leading-relaxed text-ink">
        Chicago&apos;s Department of Family and Support Services (DFSS) runs 20 satellite and
        regional senior centers across the city — from Rogers Park to Roseland — each offering
        the same core slate of fitness, computer, art, dance, day-trip, meal, and social
        programming. On top of that, citywide programs run independent of any single
        neighborhood: Chicago Park District&apos;s own senior programming, the Chicago Public
        Library&apos;s Seniors&apos; Circle, CJE SeniorLife&apos;s My Go-To Place resource, and
        discounted senior admission at the Art Institute of Chicago.
      </p>

      {CHICAGO_CELLS.length > 0 && (
        <section className="mt-8">
          <h2 className="text-xl font-extrabold tracking-tight text-ink">Browse by activity</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {CHICAGO_CELLS.map((c) => (
              <li key={c.tag}>
                <Link
                  href={`/chicago/${c.tag}`}
                  className="inline-flex min-h-10 items-center rounded-pill border border-flag-blue-tint-2 bg-white px-4 text-base font-semibold text-flag-blue-ink no-underline hover:bg-flag-blue-tint"
                >
                  {c.h1.replace(" in Chicago", "").replace(" from Chicago", "")}
                </Link>
              </li>
            ))}
          </ul>
          {/* Day trips and dance don't get their own cell: DFSS's own source
              names only a generic "Life Enrichment Activities" category for
              both, with no named trip brand or dance program to distinguish
              them from every other Chicago activity page. Named here
              instead of turned into a duplicate page. */}
          <p className="mt-3 text-base text-ink-muted">
            Day trips and dance classes run out of the same Regional and Satellite Centers
            listed below, folded into each center&apos;s Life Enrichment Activities rather than
            run as their own named citywide program.
          </p>
        </section>
      )}

      {neighborhoodCenters.length > 0 && (
        <section className="mt-10">
          <h2 className="text-xl font-extrabold tracking-tight text-ink">
            Neighborhood senior centers
          </h2>
          <ul className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {neighborhoodCenters.map((l) => (
              <li key={l.id}>
                <ListingCard listing={l} />
              </li>
            ))}
          </ul>
        </section>
      )}

      {citywide.length > 0 && (
        <section className="mt-14 border-t border-flag-blue-tint-2 pt-6">
          <h2 className="text-xl font-extrabold tracking-tight text-ink">Citywide programs</h2>
          <ul className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {citywide.map((l) => (
              <li key={l.id}>
                <ListingCard listing={l} />
              </li>
            ))}
          </ul>
        </section>
      )}

      <PageFaq items={faqItems} />
    </main>
  );
}
