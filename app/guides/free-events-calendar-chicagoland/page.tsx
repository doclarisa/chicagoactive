import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { FREE_EVENTS, SEASON_ORDER, eventsBySeason, type FreeEvent } from "@/lib/freeEvents";
import { SEASON_STYLE } from "@/lib/seasonStyle";
import {
  addDays,
  buildAgenda,
  chicagoTodayIso,
  formatDay,
  formatShort,
  ongoingEvents,
  weekdayList,
  weeklyEvents,
} from "@/lib/eventAgenda";
import { breadcrumbSchema, itemListSchema, type FaqItem } from "@/lib/schema";
import { SITE_URL } from "@/lib/site";
import Breadcrumbs from "@/components/Breadcrumbs";
import CostBadge from "@/components/CostBadge";
import PageFaq from "@/components/PageFaq";
import ShareBar from "@/components/ShareBar";

// Same reasoning as the day-trips and bus-trips guides: a distinct,
// durable search phrase ("free events calendar") that the per-activity and
// per-city pages don't target.
//
// Layout (rebuilt 2026-12-12): the old 12-month grid repeated the same three
// month-long events in every day box and cut every name off, so it read as
// clutter. Now: long-running events are listed once ("Going on now"),
// weekly ones once ("Every week"), and the dated days — mostly museum free
// days — form a week-by-week list with full names, hours and who gets in free.
const TITLE = "Free Events Calendar for Seniors in Chicagoland";
const DESCRIPTION =
  "Free museum days, holiday markets, concerts and festivals across Chicago and the suburbs, listed week by week with hours, who gets in free, and whether to book ahead.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/guides/free-events-calendar-chicagoland" },
  openGraph: { title: TITLE, description: DESCRIPTION, type: "article" },
  robots: { index: true, follow: true },
};

// "This week" depends on today's date, so rebuild the page every few hours
// instead of freezing it at deploy time.
export const revalidate = 21600;

/** How far ahead the week-by-week list reaches. */
const AGENDA_DAYS = 70;

const FAQS: FaqItem[] = [
  {
    question: "Do I need to be an Illinois resident for the free museum days?",
    answer:
      "For most of them, yes — the Field Museum, Shedd, Griffin Museum of Science and Industry, Art Institute, Adler, Chicago History Museum and Botanic Garden free days are for Illinois residents. Bring a driver's license or state ID with an Illinois address. The American Writers Museum's third-Sunday free day and the Dame Myra Hess concerts are free for everyone.",
  },
  {
    question: "Do I need to book a free ticket ahead of time?",
    answer:
      "Often, yes. Events marked \"Book ahead\" ask you to reserve a free ticket online or by phone, and popular days (Shedd, Art Institute) can fill up. Shedd charges a $5 fee to book online, but booking by phone at 312-939-2438 is free.",
  },
  {
    question: "What does \"Dates not confirmed\" mean?",
    answer:
      "It means the organizer hasn't published this year's dates yet, so we show when it happened last year as a best guess. Check the organizer's site before you go — those dates can move.",
  },
  {
    question: "Are these events really completely free?",
    answer:
      "Admission is free on the days listed, but some have costs to plan for — parking at the Botanic Garden and Brookfield Zoo, add-ons like sky shows or dome films, and food and drinks. Each event's details below note it when that applies.",
  },
];

/** Where to go, without repeating the event's own name ("Field Museum — …" → its street address). */
function placeName(e: FreeEvent): string {
  const [first, ...rest] = e.location.split(",").map((p) => p.trim());
  return e.name.startsWith(first) && rest.length > 0 ? rest.join(", ") : first;
}

function Tag({ children, tone = "plain" }: { children: ReactNode; tone?: "plain" | "warn" }) {
  const cls =
    tone === "warn"
      ? "border-2 border-dashed border-cat-orange-ink bg-cat-orange-tint text-cat-orange-ink"
      : "bg-flag-blue-tint text-flag-blue-ink";
  return <span className={`inline-flex items-center rounded-pill px-3 py-0.5 text-sm font-semibold ${cls}`}>{children}</span>;
}

function EventTags({ e }: { e: FreeEvent }) {
  return (
    <span className="flex flex-wrap gap-2">
      <CostBadge cost="FREE" />
      {e.freeFor && <Tag>{e.freeFor}</Tag>}
      {e.reserveAhead && <Tag>Book ahead</Tag>}
      {e.calendar?.confidence === "estimated" && <Tag tone="warn">~ Dates not confirmed — check</Tag>}
    </span>
  );
}

export default function FreeEventsCalendarPage() {
  const today = chicagoTodayIso();
  const monthEnd = addDays(today, 30);
  const ongoing = ongoingEvents(FREE_EVENTS, today, monthEnd);
  const weekly = weeklyEvents(FREE_EVENTS, today, monthEnd);
  const agenda = buildAgenda(FREE_EVENTS, today, AGENDA_DAYS);
  const agendaEnd = addDays(today, AGENDA_DAYS - 1);
  const lastChecked = FREE_EVENTS.map((e) => e.lastVerified).sort().at(-1)!;
  const venueCount = new Set(
    [...ongoing, ...weekly, ...agenda.flatMap((w) => w.days.flatMap((d) => d.events))].map((e) => e.slug),
  ).size;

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
      <div className="print:hidden">
        <Breadcrumbs crumbs={crumbs} />
      </div>

      <h1 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl">
        {TITLE}
      </h1>

      <p className="mt-5 text-xl leading-relaxed text-ink">
        Free museum days, holiday markets and concerts across Chicago and the suburbs — {venueCount} places
        with free days in the next ten weeks, listed week by week with hours, who gets in free, and whether
        you need to book.
      </p>
      <p className="mt-3 text-base text-ink-muted">
        Dates last checked {formatShort(lastChecked)}, {lastChecked.slice(0, 4)}. Every date comes from the
        organizer&apos;s own site unless the event&apos;s details say otherwise.
      </p>

      <ShareBar url={`${SITE_URL}/guides/free-events-calendar-chicagoland`} title={TITLE} />

      {ongoing.length > 0 && (
        <section className="mt-12 break-inside-avoid" aria-labelledby="ongoing-heading">
          <h2 id="ongoing-heading" className="text-2xl font-extrabold tracking-tight text-ink">
            Going on now
          </h2>
          <p className="mt-1 text-lg text-ink-muted">Long-running events — go on any day they&apos;re open.</p>
          <ul className="mt-4 flex flex-col gap-3">
            {ongoing.map((e) => (
              <li key={e.slug} className="rounded-card bg-card p-4 shadow-sm ring-1 ring-black/5">
                <a href={`#${e.slug}`} className="text-lg font-bold text-ink underline-offset-4 hover:underline">
                  {e.name}
                </a>
                <p className="mt-1 text-base text-ink-muted">
                  {e.calendar!.start <= today ? "Now" : formatShort(e.calendar!.start)} – {formatShort(e.calendar!.end)} ·{" "}
                  {placeName(e)}
                </p>
                <div className="mt-2">
                  <EventTags e={e} />
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      {weekly.length > 0 && (
        <section className="mt-10 break-inside-avoid" aria-labelledby="weekly-heading">
          <h2 id="weekly-heading" className="text-2xl font-extrabold tracking-tight text-ink">
            Every week
          </h2>
          <ul className="mt-4 flex flex-col gap-3">
            {weekly.map((e) => (
              <li key={e.slug} className="rounded-card bg-card p-4 shadow-sm ring-1 ring-black/5">
                <p className="text-base font-bold uppercase tracking-wide text-flag-blue-ink">
                  {weekdayList(e.calendar!.weekdays)}
                  {e.hours ? ` · ${e.hours}` : ""}
                </p>
                <a href={`#${e.slug}`} className="mt-1 block text-lg font-bold text-ink underline-offset-4 hover:underline">
                  {e.name}
                </a>
                <p className="mt-1 text-base text-ink-muted">
                  {placeName(e)}
                  {e.calendar!.start > today ? ` · starts ${formatShort(e.calendar!.start)}` : ""}
                </p>
                <div className="mt-2">
                  <EventTags e={e} />
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="mt-12" aria-labelledby="agenda-heading">
        <h2 id="agenda-heading" className="text-2xl font-extrabold tracking-tight text-ink">
          Week by week: {formatShort(today)} – {formatShort(agendaEnd)}
        </h2>
        {agenda.length === 0 ? (
          <p className="mt-3 text-lg text-ink-muted">
            No dated free events in this stretch yet — see &ldquo;Going on now&rdquo; and &ldquo;Every week&rdquo; above.
          </p>
        ) : (
          <div className="mt-4 flex flex-col gap-8">
            {agenda.map((week) => (
              <div key={week.label}>
                <h3 className="border-b-2 border-flag-blue-tint-2 pb-1 text-xl font-extrabold text-ink">{week.label}</h3>
                <ul className="mt-3 flex flex-col gap-4">
                  {week.days.map((day) => (
                    <li key={day.date} className="break-inside-avoid sm:flex sm:gap-4">
                      <p className="w-32 shrink-0 text-lg font-extrabold text-flag-blue-ink">{formatDay(day.date)}</p>
                      <ul className="mt-1 flex flex-1 flex-col gap-3 sm:mt-0">
                        {day.events.map((e) => (
                          <li key={e.slug} className="border-l-4 border-flag-blue-tint-2 pl-4">
                            <a href={`#${e.slug}`} className="text-lg font-bold text-ink underline-offset-4 hover:underline">
                              {e.name}
                            </a>
                            <p className="mt-1 text-base text-ink-muted">
                              {(e.dateNotes?.[day.date] ?? e.hours) ? `${e.dateNotes?.[day.date] ?? e.hours} · ` : ""}
                              {placeName(e)}
                            </p>
                            <div className="mt-2">
                              <EventTags e={e} />
                            </div>
                          </li>
                        ))}
                      </ul>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
        <p className="mt-8 hidden text-sm text-ink-muted print:block">
          Printed from chicagoactiveseniors.com/guides/free-events-calendar-chicagoland — check the organizer&apos;s
          site before you go; dates can change.
        </p>
      </section>

      <div className="print:hidden">
        <h2 className="mt-16 text-2xl font-extrabold tracking-tight text-ink">Details and sources for every event</h2>

        {/* Big, finger-friendly season jump-nav. */}
        <nav aria-label="Jump to a season" className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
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
                    <h3 className="text-2xl font-extrabold tracking-tight text-ink">{event.name}</h3>
                    <div className="mt-3">
                      <EventTags e={event} />
                    </div>

                    <dl className="mt-4 flex flex-col gap-2 text-lg text-ink">
                      <div className="flex items-start gap-2">
                        <span aria-hidden="true">📅</span>
                        <div>
                          <dt className="inline font-semibold">When: </dt>
                          <dd className="inline text-ink-muted">
                            {event.typicalTiming}
                            {event.hours ? `, ${event.hours}` : ""}
                          </dd>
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
                          <p key={note}>Good to know — {note}</p>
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
          Dates, hours and admission change — always confirm with the organizer before you go. Know a free
          event we&apos;re missing? That&apos;s exactly what this page should grow to include.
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
      </div>
    </main>
  );
}
