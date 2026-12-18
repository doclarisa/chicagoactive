import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { getPublishedListingsSafe } from "@/lib/db";
import CategoryTiles from "@/components/CategoryTiles";
import { organizationSchema, websiteSchema } from "@/lib/schema";

const DESCRIPTION =
  "A free, joyful directory of park district programs, senior center events, library classes, walking groups, pickleball, museum days, and day trips for active adults 50+ in the Chicago area.";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: {
    title: "Senior Activities in Chicagoland — Free Things to Do for Adults 50+",
    description: DESCRIPTION,
    type: "website",
  },
};

export default async function Home() {
  const count = (await getPublishedListingsSafe()).length;

  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema()) }}
      />
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema()) }}
      />

      {/* Full-bleed photo band — a fixed responsive height rather than the
          source's native ~3:1 ratio, which would shrink to a sliver on
          mobile. object-position shifts the crop toward the walking group
          on narrow screens (where there isn't width to show the full
          frame) and centers once there's room to show everyone. */}
      <div className="relative h-56 w-full overflow-hidden sm:h-72 md:h-80 lg:h-96">
        <Image
          src="/home-hero.png"
          alt="Five active adults smiling and walking together along the Chicago lakefront, with the downtown skyline behind them"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[30%_center] sm:object-center"
        />
      </div>

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
          Senior Activities in Chicagoland
        </h1>
        <p className="mt-2 text-xl font-semibold italic text-flag-blue-ink">Find your next Tuesday.</p>
        <p className="mt-4 text-lg text-ink-muted sm:text-xl">
          A free, joyful directory of park district programs, senior center events, library classes,
          walking groups, pickleball, museum days, and day trips for active adults 50+ — browse{" "}
          <Link href="/areas" className="font-semibold text-flag-blue-ink no-underline hover:underline">
            city by city
          </Link>{" "}
          across Chicago and its suburbs, or jump straight into{" "}
          <Link
            href="/senior-activity-centers-chicagoland"
            className="font-semibold text-flag-blue-ink no-underline hover:underline"
          >
            senior activity centers
          </Link>{" "}
          by county.
        </p>

        {/* One red CTA per screen — this is it. */}
        <Link
          href="/directory"
          className="mt-8 inline-flex min-h-14 items-center justify-center rounded-pill bg-star-red px-8 text-lg font-bold text-white no-underline shadow-sm transition-colors hover:bg-[#c40025]"
        >
          Browse the free directory →
        </Link>

        <p className="mt-4 text-base text-ink-muted">
          {count} thing{count === 1 ? "" : "s"} to do, and counting.
        </p>
      </div>

      {/* "What's happening" — two big, equally-weighted colored cards. The
          holiday one is seasonal (remove/swap once the season ends through
          early January 2027); the calendar one is evergreen, so it's built
          to stay. Kept co-equal and high on the page on purpose — a plain
          text link here reads as buried. */}
      <section className="mt-12">
        <h2 className="text-center text-2xl font-extrabold tracking-tight text-ink">
          What&apos;s happening
        </h2>
        <div className="mx-auto mt-6 grid max-w-3xl gap-5 sm:grid-cols-2">
          <Link
            href="/blog/winter-holiday-events-seniors-chicagoland-2026"
            className="flex flex-col gap-1 rounded-card bg-flag-blue-tint p-6 no-underline ring-1 ring-black/5 transition-shadow hover:shadow-md"
          >
            <span className="text-3xl" aria-hidden="true">
              🎄
            </span>
            <span className="mt-2 text-xl font-extrabold text-ink">
              Holiday season is here →
            </span>
            <span className="mt-1 text-base text-ink-muted">
              Lights, markets &amp; flower shows for seniors — real dates and prices through early
              January
            </span>
          </Link>
          <Link
            href="/guides/free-events-calendar-chicagoland"
            className="flex flex-col gap-1 rounded-card bg-cat-green-tint p-6 no-underline ring-1 ring-black/5 transition-shadow hover:shadow-md"
          >
            <span className="text-3xl" aria-hidden="true">
              📅
            </span>
            <span className="mt-2 text-xl font-extrabold text-ink">
              The free events calendar →
            </span>
            <span className="mt-1 text-base text-ink-muted">
              Free museum days, markets &amp; concerts, week by week — with hours and who gets in free
              round
            </span>
          </Link>
        </div>
      </section>

      <section className="mt-16">
        <h2 className="text-center text-2xl font-extrabold tracking-tight text-ink">
          Browse by category
        </h2>
        <div className="mt-6">
          <CategoryTiles
            extraTiles={[
              {
                href: "/classes-for-seniors",
                icon: "🎨",
                label: "Cooking & Art & Dance Classes",
                tint: "bg-cat-indigo-tint",
                ink: "text-cat-indigo-ink",
              },
            ]}
          />
        </div>
      </section>

      <section className="mt-16 text-center">
        <h2 className="text-2xl font-extrabold tracking-tight text-ink">Browse by area</h2>
        <p className="mx-auto mt-3 max-w-xl text-lg text-ink-muted">
          Find things to do city by city, from Evanston to the far suburbs.
        </p>
        <Link
          href="/areas"
          className="mt-6 inline-flex min-h-12 items-center justify-center rounded-pill border-2 border-flag-blue-ink px-6 text-base font-bold text-flag-blue-ink no-underline hover:bg-flag-blue-tint"
        >
          See all areas →
        </Link>
        <p className="mt-4">
          <Link
            href="/senior-activity-centers-chicagoland"
            className="text-base font-semibold text-flag-blue-ink no-underline hover:underline"
          >
            Looking for a senior activity center near you? See them all by county →
          </Link>
        </p>
      </section>

      <section className="mt-16 text-center">
        <h2 className="text-2xl font-extrabold tracking-tight text-ink">Want to go further afield?</h2>
        <p className="mx-auto mt-3 max-w-xl text-lg text-ink-muted">
          13 verified day trips from Chicago — driving and train times, honest walking difficulty, and
          senior discounts, all in one guide.
        </p>
        <Link
          href="/guides/day-trips-from-chicago"
          className="mt-6 inline-flex min-h-12 items-center justify-center rounded-pill border-2 border-flag-blue-ink px-6 text-base font-bold text-flag-blue-ink no-underline hover:bg-flag-blue-tint"
        >
          See day trips from Chicago →
        </Link>
        <p className="mt-4">
          <Link
            href="/guides/senior-bus-trips-from-chicago"
            className="text-base font-semibold text-flag-blue-ink no-underline hover:underline"
          >
            Prefer someone else drives? See senior bus trips from Chicago →
          </Link>
        </p>
        <p className="mt-3">
          <Link
            href="/guides/senior-transportation-chicago"
            className="text-base font-semibold text-flag-blue-ink no-underline hover:underline"
          >
            No car? How to get around: free transit, Dial-a-Ride &amp; volunteer drivers →
          </Link>
        </p>
      </section>

      <section className="mt-16 text-center">
        <h2 className="text-2xl font-extrabold tracking-tight text-ink">Need senior care instead?</h2>
        <p className="mx-auto mt-3 max-w-xl text-lg text-ink-muted">
          For assisted living, memory care, or supportive living, our sister site{" "}
          <span className="font-semibold">Chicago Care for Seniors</span> is a free, honestly-vetted
          directory across the same Chicagoland counties.
        </p>
        <a
          href="https://chicagocareforseniors.com/"
          className="mt-6 inline-flex min-h-12 items-center justify-center rounded-pill border-2 border-flag-blue-ink px-6 text-base font-bold text-flag-blue-ink no-underline hover:bg-flag-blue-tint"
        >
          Visit Chicago Care for Seniors →
        </a>
      </section>
      </main>
    </>
  );
}
