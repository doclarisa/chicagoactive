import { notFound } from "next/navigation";
import Link from "next/link";
import { getPublishedListingsSafe } from "@/lib/db";
import { CITIES, cityBySlug } from "@/lib/cities";
import ListingCard from "@/components/ListingCard";
import NearbyListingRow from "@/components/NearbyListingRow";
import Breadcrumbs from "@/components/Breadcrumbs";
import PageFaq from "@/components/PageFaq";
import { itemListSchema } from "@/lib/schema";
import { haversineMiles, centroid, formatDistance, type GeoPoint } from "@/lib/geo";
import { countySpokeSlugForCounty, countySpokeBySlug, type County } from "@/lib/organizedTrips";
import { buildPageFaq, formatLastVerified } from "@/lib/pageFaq";

const RADIUS_MILES = 6;
const NEARBY_CAP = 12;
const NEAREST_CITIES_CAP = 6;

export function generateStaticParams() {
  return CITIES.map((c) => ({ citySlug: c.slug }));
}

// Google often rewrites the SERP snippet from page body text, but a generic
// description like "free things to do in X, Y County" never helps and
// sometimes gets used verbatim -- so it's worth spending the space on the
// real venue names from city.intro instead. Truncated at a word boundary
// rather than split on sentences: several intros contain abbreviations
// with periods (e.g. "S.T.A.R.") that break naive sentence-splitting.
function truncateAtWord(text: string, max: number): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const lastSpace = cut.lastIndexOf(" ");
  return `${cut.slice(0, lastSpace > 0 ? lastSpace : max).trimEnd()}…`;
}

// Real search queries skew "senior activities [town]" rather than the
// site's own brand language ("active adults 50+") -- so the title leads
// with that phrase, plus the real free/paid mix, a live count, and the
// current year, rather than reusing the cleaner but less query-matched H1.
export async function generateMetadata({
  params,
}: {
  params: Promise<{ citySlug: string }>;
}) {
  const { citySlug } = await params;
  const city = cityBySlug(citySlug);
  if (!city) return {};

  const all = await getPublishedListingsSafe();
  const own = all.filter((l) => l.citySlug === city.slug);
  const count = own.length;
  const freeCount = own.filter((l) => l.cost === "FREE").length;
  // Never claim "Free" outright unless every listing actually is -- museum
  // senior-discount days and some park-district programs are genuinely
  // paid, and a false "Free" in the title would be the kind of overclaim
  // this site has deliberately avoided everywhere else.
  const freePrefix = count === 0 ? "" : freeCount === count ? "Free " : freeCount > 0 ? "Free & Low-Cost " : "";
  const year = new Date().getFullYear();
  const countSuffix = count > 0 ? ` — ${count} Program${count === 1 ? "" : "s"}` : "";
  const title = `${freePrefix}Senior Activities in ${city.name} (${year})${countSuffix}`;
  const description = truncateAtWord(city.intro, 155);
  return {
    // absolute: drop the brand-suffix template -- these titles are already
    // close to Google's ~60-char display budget.
    title: { absolute: title },
    description,
    alternates: { canonical: `/city/${city.slug}` },
    openGraph: { title, description },
  };
}

export default async function CityPage({
  params,
}: {
  params: Promise<{ citySlug: string }>;
}) {
  const { citySlug } = await params;
  const city = cityBySlug(citySlug);
  if (!city) notFound();

  const all = await getPublishedListingsSafe();

  const own = all.filter((l) => l.citySlug === city.slug);
  // Named-entity FAQs (when hand-authored for this city) answer the actual
  // long-tail query first; the generic computed pair still runs after so
  // every city page keeps at least those two.
  const faqItems = [...(city.extraFaqs ?? []), ...buildPageFaq(own)];
  const lastVerified = formatLastVerified(own);

  const ownPoints: GeoPoint[] = own
    .filter((l) => l.lat != null && l.lng != null)
    .map((l) => ({ lat: l.lat as number, lng: l.lng as number }));
  const cityCentroid = centroid(ownPoints);

  const nearby = cityCentroid
    ? all
        .filter((l) => l.citySlug !== city.slug && l.lat != null && l.lng != null)
        .map((l) => ({
          listing: l,
          distance: haversineMiles(cityCentroid, { lat: l.lat as number, lng: l.lng as number }),
        }))
        .filter((r) => r.distance <= RADIUS_MILES)
        .sort((a, b) => a.distance - b.distance)
        .slice(0, NEARBY_CAP)
    : [];

  // Mesh: nearest other qualifying cities, by centroid-to-centroid distance.
  const otherCentroids = CITIES.filter((c) => c.slug !== city.slug)
    .map((c) => {
      const pts: GeoPoint[] = all
        .filter((l) => l.citySlug === c.slug && l.lat != null && l.lng != null)
        .map((l) => ({ lat: l.lat as number, lng: l.lng as number }));
      const ct = centroid(pts);
      return ct ? { city: c, distance: cityCentroid ? haversineMiles(cityCentroid, ct) : Infinity } : null;
    })
    .filter((x): x is { city: (typeof CITIES)[number]; distance: number } => x !== null)
    .sort((a, b) => a.distance - b.distance)
    .slice(0, NEAREST_CITIES_CAP);

  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6 sm:py-12">
      {own.length > 0 && (
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(
              itemListSchema(own.map((l) => ({ name: l.name, path: `/${l.slug}` }))),
            ),
          }}
        />
      )}
      <Breadcrumbs
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Areas", path: "/areas" },
          { name: city.name, path: `/city/${city.slug}` },
        ]}
      />

      <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
        Senior Activities in {city.name}
      </h1>

      <p className="mt-4 text-lg leading-relaxed text-ink">{city.intro}</p>

      {lastVerified && (
        <p className="mt-2 text-sm text-ink-muted">Most recently verified: {lastVerified}</p>
      )}

      <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {own.map((l) => (
          <li key={l.id}>
            <ListingCard listing={l} />
          </li>
        ))}
      </ul>

      {nearby.length > 0 && (
        <section className="mt-14 border-t border-flag-blue-tint-2 pt-6">
          <h2 className="text-xl font-extrabold tracking-tight text-ink">
            Nearby, within {RADIUS_MILES} miles
          </h2>
          <p className="mt-1 text-base text-ink-muted">
            Municipal boundaries aren&apos;t how anyone actually drives — here&apos;s what&apos;s
            close by.
          </p>
          <ul className="mt-4 space-y-2">
            {nearby.map(({ listing, distance }) => (
              <li key={listing.id}>
                <NearbyListingRow
                  name={listing.name}
                  slug={listing.slug}
                  city={listing.city || listing.neighborhood || `${listing.county} County`}
                  distanceLabel={formatDistance(distance, listing.geoPrecision)}
                />
              </li>
            ))}
          </ul>
        </section>
      )}

      {otherCentroids.length > 0 && (
        <section className="mt-14 border-t border-flag-blue-tint-2 pt-6">
          <h2 className="text-xl font-extrabold tracking-tight text-ink">Nearby cities</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {otherCentroids.map(({ city: c }) => (
              <li key={c.slug}>
                <Link
                  href={`/city/${c.slug}`}
                  className="inline-flex min-h-10 items-center rounded-pill border border-flag-blue-tint-2 bg-white px-4 text-base font-semibold text-flag-blue-ink no-underline hover:bg-flag-blue-tint"
                >
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <PageFaq items={faqItems} />

      <p className="mt-6">
        <Link
          href="/guides/senior-transportation-chicago"
          className="text-base font-semibold text-flag-blue-ink no-underline hover:underline"
        >
          Need a ride there? See free and low-cost senior rides in Chicagoland →
        </Link>
      </p>

      <section className="mt-14 border-t border-flag-blue-tint-2 pt-6">
        <Link
          href={`/day-trips/${countySpokeSlugForCounty(city.county as County)}`}
          className="block rounded-card bg-flag-blue-tint p-4 no-underline"
        >
          <p className="text-base text-ink-muted">Planning something further afield?</p>
          <p className="mt-1 text-lg font-bold text-flag-blue-ink">
            See {countySpokeBySlug(countySpokeSlugForCounty(city.county as County))?.label} day trips →
          </p>
        </Link>
      </section>
    </main>
  );
}
