import type { Metadata } from "next";
import Link from "next/link";
import { FREE_EVENTS, SEASON_ORDER, eventsBySeason } from "@/lib/freeEvents";
import { SEASON_STYLE } from "@/lib/seasonStyle";
import { breadcrumbSchema, itemListSchema, type FaqItem } from "@/lib/schema";
import { SITE_URL } from "@/lib/site";
import Breadcrumbs from "@/components/Breadcrumbs";
import CostBadge from "@/components/CostBadge";
import MonthCalendarGrid from "@/components/MonthCalendarGrid";
import PageFaq from "@/components/PageFaq";
import ShareBar from "@/components/ShareBar";

// Same reasoning as the day-trips and bus-trips guides: a distinct,
// durable search phrase ("free events calendar") that the per-activity and
// per-city pages don't target, grouped by season rather than bound to one
// calendar year since most organizers hadn't announced next year's exact
// dates yet (see lib/freeEvents.ts for why).
const TITLE = "Free Events Calendar for Seniors in Chicagoland";
const DESCRIPTION =
  "Real, year-round free events across Chicagoland and its suburbs -- holiday markets, free concert series, parades, and fall festivals -- grouped by season with sources and honest notes on which dates to double-check.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/guides/free-events-calendar-chicagoland" },
  openGraph: { title: TITLE, description: DESCRIPTION, type: "article" },
  robots: { index: true, follow: true },
};

// Calendar window: the next 12 months starting this month, so the grid
// always shows "what's coming up from today" rather than a fixed Jan-Dec.
const CALENDAR_START_YEAR = 2026;
const CALENDAR_START_MONTH0 = 11; // December (0-indexed)
const CALENDAR_MONTH_COUNT = 12;

const FAQS: FaqItem[] = [
  {
    question: "Are these events updated every year?",
    answer:
      "The events themselves are real annual traditions, most running for years or decades. What changes each year is the exact date -- so instead of a single hard date, each entry gives the typical time of year it happens and links to the organizer's own site for the current schedule.",
  },
  {
    question: "How do I find this year's exact date for an event?",
    answer:
      "Use the \"Official site & current dates\" link on each event's card. Most organizers announce the coming year's date a few weeks to a few months ahead, often not until the prior season has ended.",
  },
  {
    question: "Are these events really completely free?",
    answer:
      "Admission is free for every event listed here, but a few have real add-on costs to budget for -- parking at Brookfield Zoo, carnival rides at Fall Fest, food and drinks at the concert series. Each card notes it when that applies.",
  },
  {
    question: "What if an event near me isn't listed here?",
    answer:
      "This is a first batch, not every free event in Chicagoland -- it's intentionally suburb-heavy outside of winter, since winter is already well covered by this site's holiday events guide. If you know of a long-running free annual event we're missing, that's exactly the kind of thing this page should grow to include.",
  },
];

export default function FreeEventsCalendarPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Free Events Calendar", path: "/guides/free-events-calendar-chicagoland" },
  ];

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-8 sm:px-6 sm:py-12">
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema(crumbs)) }}
      />
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            itemListSchema(FREE_EVENTS.map((e) => ({ name: e.name, path: `/guides/free-events-calendar-chicagoland#${e.slug}` }))),
          ),
        }}
      />
      <Breadcrumbs crumbs={crumbs} />

      <h1 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl">
        {TITLE}
      </h1>

      <p className="mt-5 text-xl leading-relaxed text-ink">
        Rosemont&apos;s free Thursday-night concerts, St. Charles&apos; downtown full of scarecrows, and
        Chicago&apos;s own Christkindlmarket are three of the {FREE_EVENTS.length} free, real,
        year-round events on this page — all with free admission, grouped by season, and weighted
        toward the suburbs.
      </p>

      <div className="mt-6 flex items-start gap-3 rounded-card bg-card p-5 shadow-sm ring-1 ring-black/5">
        <span className="text-2xl" aria-hidden="true">
          📅
        </span>
        <p className="text-lg leading-relaxed text-ink">
          <strong>One honest note:</strong> these are real annual traditions, but most organizers don&apos;t
          lock in next year&apos;s exact date until a few months ahead. So instead of guessing a date,
          each event below says <em>when it typically happens</em> and links straight to the
          organizer&apos;s own site for this year&apos;s specifics.
        </p>
      </div>

      <ShareBar url={`${SITE_URL}/guides/free-events-calendar-chicagoland`} title={TITLE} />

      <section className="mt-12">
        <h2 className="text-2xl font-extrabold tracking-tight text-ink">This year, month by month</h2>
        <p className="mt-2 text-lg leading-relaxed text-ink-muted">
          Tap a colored event on any day to jump to its details below. A dashed border and a{" "}
          <strong>~</strong> mean the date is our best estimate from past years, not an official
          announcement — a solid border means the organizer has confirmed this exact date.
        </p>
        <div className="mt-4 flex flex-wrap gap-4 text-base text-ink">
          <span className="flex items-center gap-2">
            <span className="h-4 w-4 rounded border-2 border-flag-blue-ink bg-flag-blue-tint" aria-hidden="true" />
            Confirmed date
          </span>
          <span className="flex items-center gap-2">
            <span className="h-4 w-4 rounded border-2 border-dashed border-flag-blue-ink bg-flag-blue-tint" aria-hidden="true" />
            ~ Estimated — verify
          </span>
        </div>

        <div className="mt-6 flex flex-col gap-6">
          {Array.from({ length: CALENDAR_MONTH_COUNT }, (_, i) => {
            const absoluteMonth = CALENDAR_START_MONTH0 + i;
            const year = CALENDAR_START_YEAR + Math.floor(absoluteMonth / 12);
            const monthIndex0 = absoluteMonth % 12;
            return (
              <MonthCalendarGrid
                key={`${year}-${monthIndex0}`}
                year={year}
                monthIndex0={monthIndex0}
                events={FREE_EVENTS}
                isCurrentMonth={i === 0}
              />
            );
          })}
        </div>
      </section>

      <h2 className="mt-16 text-2xl font-extrabold tracking-tight text-ink">
        Full details and sources, by season
      </h2>

      {/* Big, finger-friendly season jump-nav — the whole point of grouping by
          season is so a reader can skip straight to the one they care about. */}
      <nav aria-label="Jump to a season" className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4 print:hidden">
        {SEASON_ORDER.map((season) => {
          const style = SEASON_STYLE[season];
          const count = eventsBySeason(season).length;
          return (
            <a
              key={season}
              href={`#${season.toLowerCase()}`}
              className={`flex min-h-24 flex-col items-center justify-center gap-1 rounded-card p-4 text-center no-underline ring-1 ring-black/5 transition-shadow hover:shadow-md ${style.tint}`}
            >
              <span className="text-3xl" aria-hidden="true">
                {style.icon}
              </span>
              <span className={`text-lg font-bold ${style.ink}`}>{season}</span>
              <span className="text-sm font-semibold text-ink-muted">
                {count} event{count === 1 ? "" : "s"}
              </span>
            </a>
          );
        })}
      </nav>

      {SEASON_ORDER.map((season) => {
        const events = eventsBySeason(season);
        if (events.length === 0) return null;
        const style = SEASON_STYLE[season];
        return (
          <section key={season} id={season.toLowerCase()} className="mt-16 scroll-mt-6">
            <div className={`flex items-center gap-3 rounded-card ${style.tint} px-5 py-4`}>
              <span className="text-3xl" aria-hidden="true">
                {style.icon}
              </span>
              <h2 className={`text-2xl font-extrabold tracking-tight ${style.ink}`}>{season}</h2>
            </div>

            <div className="mt-6 flex flex-col gap-6">
              {events.map((event) => (
                <article
                  key={event.slug}
                  id={event.slug}
                  className={`scroll-mt-6 rounded-card border-l-8 ${style.border} bg-card p-6 shadow-sm ring-1 ring-black/5`}
                >
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="text-2xl font-extrabold tracking-tight text-ink">{event.name}</h3>
                    <CostBadge cost="FREE" />
                  </div>

                  <dl className="mt-4 flex flex-col gap-2 text-lg text-ink">
                    <div className="flex items-start gap-2">
                      <span aria-hidden="true">📅</span>
                      <div>
                        <dt className="inline font-semibold">When: </dt>
                        <dd className="inline text-ink-muted">{event.typicalTiming}</dd>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <span aria-hidden="true">📍</span>
                      <div>
                        <dt className="inline font-semibold">Where: </dt>
                        <dd className="inline text-ink-muted">
                          {event.location} ({event.county} County)
                        </dd>
                      </div>
                    </div>
                  </dl>

                  <p className="mt-4 text-lg leading-relaxed text-ink">{event.blurb}</p>

                  {event.verifyNotes && event.verifyNotes.length > 0 && (
                    <div className="mt-4 rounded-card bg-flag-blue-tint px-4 py-3 text-base text-flag-blue-ink">
                      {event.verifyNotes.map((note) => (
                        <p key={note}>Verify — {note}</p>
                      ))}
                    </div>
                  )}

                  <a
                    href={event.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`mt-5 inline-flex min-h-11 items-center justify-center rounded-pill border-2 ${style.border} px-5 text-base font-bold ${style.ink} no-underline`}
                  >
                    Official site &amp; current dates →
                  </a>
                </article>
              ))}
            </div>
          </section>
        );
      })}

      <PageFaq items={FAQS} />

      <p className="mt-14 border-t border-flag-blue-tint-2 pt-6 text-base text-ink-muted">
        Every event above was checked against the organizer&apos;s own site or a specific local news
        report, not estimated. Dates, hours, and admission change — always confirm the current year&apos;s
        details directly with the organizer before you go.
      </p>

      <p className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
        <Link
          href="/blog/winter-holiday-events-seniors-chicagoland-2026"
          className="text-base font-semibold text-flag-blue-ink no-underline hover:underline"
        >
          ← See the full winter holiday events guide
        </Link>
        <Link href="/directory" className="text-base font-semibold text-flag-blue-ink no-underline hover:underline">
          ← Back to the free directory
        </Link>
      </p>
    </main>
  );
}
