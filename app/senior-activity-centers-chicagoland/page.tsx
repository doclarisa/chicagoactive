import type { Metadata } from "next";
import Link from "next/link";
import { getPublishedListingsSafe } from "@/lib/db";
import { COUNTIES } from "@/lib/counties";
import { itemListSchema, type FaqItem } from "@/lib/schema";
import Breadcrumbs from "@/components/Breadcrumbs";
import CostBadge from "@/components/CostBadge";
import PageFaq from "@/components/PageFaq";

const PAGE_FAQS: FaqItem[] = [
  {
    question: "Where can I enroll an older adult in organized senior activities?",
    answer:
      "Start with the senior center for wherever they live -- browse the county sections below, or use the directory's county filter. Enrollment varies by center, from simply showing up to a short membership or registration form; check the specific listing for details.",
  },
  {
    question: "Which senior activity centers offer engaging daytime programs?",
    answer:
      "Nearly all of them. Most centers on this page run a full weekday slate -- fitness classes, card games, arts and crafts, and social events -- rather than occasional events. GENCenter in Des Plaines (65+ ongoing programs) and the Evergreen Park Office of Citizens' Services Senior Center are two examples with especially packed calendars.",
  },
  {
    question: "Who offers supervised group activities for older adults?",
    answer:
      "Every center listed here does -- these are staffed, scheduled programs run by a city, village, township, or park district, not unsupervised drop-in space. Each listing names the specific activities and how to join.",
  },
  {
    question: "What's the difference between a senior center and a park district senior program?",
    answer:
      "A senior center (run by a city, village, or township) is usually a dedicated building with daily drop-in hours and its own full calendar. Park district senior programming is usually a set of classes offered inside a larger rec center that serves all ages. Many towns have both — this page covers the dedicated centers.",
  },
  {
    question: "Do I have to live in the town to use its senior center?",
    answer:
      "It varies by center. Some, like the Village of Schaumburg's Senior Center (The Barn), explicitly welcome seniors from neighboring towns; others charge non-residents a higher fee or require residency. Each listing notes residency rules when the organization states them.",
  },
  {
    question: "Is there an age minimum to join a senior center?",
    answer:
      "Most set a minimum between 50 and 62, with 55 and 60 the most common. A few explicitly welcome younger members in their late 50s alongside seniors 60+. Check each listing's age eligibility for the exact cutoff.",
  },
  {
    question: "How do I find the senior center closest to me?",
    answer:
      "Browse the county sections below, or use the directory's county filter to narrow by location. Each listing also links to the center's own site or phone number so you can confirm current hours before visiting.",
  },
];

// A dedicated hub for a broader, distinct search phrase ("senior activity
// centers") than the existing /category/senior-center-events page targets
// ("senior center events"). Same underlying 135 listings -- this page's job
// is different: a scannable, area-grouped directory of the centers
// themselves (name, place, one line, link out), not a flat program grid.
// That structural difference, plus a different title/H1/meta, is what
// keeps this from just being a second copy of the category page.
const TITLE = "Senior Activity Centers in Chicagoland";

export async function generateMetadata(): Promise<Metadata> {
  const all = await getPublishedListingsSafe();
  const centers = all.filter((l) => l.category === "senior-center-events");
  const title = `Senior Activity Centers in Chicago & Suburbs: ${centers.length} by County`;
  const description = `Every senior activity center in Chicagoland's free directory, grouped by county -- ${centers.length} senior centers and township senior offices with what they offer and a direct link to each one.`;
  return {
    // absolute: drop the brand-suffix template, same as the other hub
    // pages -- this formula is already close to the ~60-char budget.
    title: { absolute: title },
    description,
    alternates: { canonical: "/senior-activity-centers-chicagoland" },
    openGraph: { title, description },
  };
}

export default async function SeniorActivityCentersPage() {
  const all = await getPublishedListingsSafe();
  const centers = all.filter((l) => l.category === "senior-center-events");

  const groups = COUNTIES.map((county) => ({
    county,
    centers: centers
      .filter((c) => c.county === county)
      .sort((a, b) => (a.city || a.neighborhood || "").localeCompare(b.city || b.neighborhood || "") || a.name.localeCompare(b.name)),
  })).filter((g) => g.centers.length > 0);

  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Senior Activity Centers", path: "/senior-activity-centers-chicagoland" },
  ];

  return (
    <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-8 sm:px-6 sm:py-12">
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            itemListSchema(centers.map((c) => ({ name: c.name, path: `/${c.slug}` }))),
          ),
        }}
      />
      <Breadcrumbs crumbs={crumbs} />

      <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">{TITLE}</h1>

      <p className="mt-4 text-lg leading-relaxed text-ink">
        GENCenter in Des Plaines and the Evergreen Park Office of Citizens&apos; Services Senior
        Center are two of the {centers.length} senior centers and township senior offices across
        Chicagoland in this directory, grouped below by county — each one a real, verified
        organization with its own calendar of card games, fitness classes, bingo, day trips, and
        drop-in socializing. See the full{" "}
        <Link href="/category/senior-center-events" className="font-semibold text-flag-blue-ink no-underline hover:underline">
          senior center events directory →
        </Link>{" "}
        to browse by activity instead of by area.
      </p>

      {groups.map((group) => (
        <section key={group.county} className="mt-10">
          <h2 className="text-xl font-extrabold tracking-tight text-ink">
            {group.county} County ({group.centers.length})
          </h2>
          <ul className="mt-4 flex flex-col gap-3">
            {group.centers.map((center) => (
              <li key={center.id} className="rounded-card bg-card p-4 shadow-sm ring-1 ring-black/5">
                <Link
                  href={`/${center.slug}`}
                  className="text-lg font-bold text-flag-blue-ink no-underline hover:underline"
                >
                  {center.name}
                </Link>
                <span className="ml-2 inline-block">
                  <CostBadge cost={center.cost} />
                </span>
                <p className="mt-1 text-base text-ink-muted">
                  {center.neighborhood ? `${center.neighborhood}, ` : ""}
                  {center.city || `${center.county} County`}
                </p>
                <p className="mt-1 text-base text-ink">{center.description}</p>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <PageFaq items={PAGE_FAQS} />

      <p className="mt-14 border-t border-flag-blue-tint-2 pt-6 text-base text-ink-muted">
        Every listing above links to its own page with hours, registration, and accessibility details,
        verified against the organization&apos;s own site. Details change — confirm current programs
        and schedules directly with each center.
      </p>

      <p className="mt-6">
        <Link
          href="/guides/senior-transportation-chicago"
          className="text-base font-semibold text-flag-blue-ink no-underline hover:underline"
        >
          Need a ride there? See free and low-cost senior rides in Chicagoland →
        </Link>
      </p>

      <p className="mt-8">
        <Link href="/directory" className="text-base font-semibold text-flag-blue-ink no-underline hover:underline">
          ← Back to the free directory
        </Link>
      </p>
    </main>
  );
}
