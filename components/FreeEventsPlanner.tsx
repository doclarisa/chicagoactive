"use client";

import { useMemo, useState } from "react";
import {
  formatDay,
  formatShort,
  monthCells,
  monthTitle,
  mondayOf,
  weekdayShort,
  weekLabel,
  type AgendaDay,
  type AgendaItem,
} from "@/lib/eventAgenda";

// The interactive part of /guides/free-events-calendar-chicagoland:
//   1. a plain month calendar — numbers only, small dots on days that have
//      free events; tapping a day jumps to it in the list below
//   2. filter buttons (free for everyone / no booking / suburbs)
//   3. the week-by-week list, where an event that's free most of a week is
//      shown once at the top of that week instead of repeated every day.
// Everything is rendered on the server first (no filters on), so the full
// list is in the HTML for Google and for printing.

type FilterKey = "everyone" | "noBooking" | "suburbs";
const FILTERS: {
  key: FilterKey;
  label: string;
  test: (i: AgendaItem) => boolean;
}[] = [
  { key: "everyone", label: "Free for everyone", test: (i) => i.forEveryone },
  {
    key: "noBooking",
    label: "No booking needed",
    test: (i) => !i.reserveAhead,
  },
  { key: "suburbs", label: "In the suburbs", test: (i) => i.inSuburbs },
];

/** An event that is free on this many days of one week gets a single "most of this week" line. */
const GROUP_MIN_DAYS = 4;

const WEEKDAY_HEADERS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function Tags({ item }: { item: AgendaItem }) {
  return (
    <span className="mt-1 flex flex-wrap gap-1.5">
      <span className="rounded-pill bg-star-red px-2.5 py-0.5 text-sm font-bold text-white">Free</span>
      {item.freeFor && (
        <span className="rounded-pill bg-flag-blue-tint px-2.5 py-0.5 text-sm font-semibold text-flag-blue-ink">
          {item.forEveryone ? "Open to all" : item.freeFor}
        </span>
      )}
      {item.reserveAhead && (
        <span className="rounded-pill bg-flag-blue-tint px-2.5 py-0.5 text-sm font-semibold text-flag-blue-ink">
          Book ahead
        </span>
      )}
      {item.estimated && (
        <span className="rounded-pill border-2 border-dashed border-cat-orange-ink bg-cat-orange-tint px-2.5 py-0.5 text-sm font-semibold text-cat-orange-ink">
          ~ Dates not confirmed — check
        </span>
      )}
    </span>
  );
}

function Emoji({ emoji, size = "md" }: { emoji: string; size?: "md" | "sm" }) {
  const box = size === "md" ? "h-12 w-12 text-2xl" : "h-9 w-9 text-xl";
  return (
    <span
      aria-hidden="true"
      className={`flex ${box} shrink-0 items-center justify-center rounded-card bg-flag-blue-tint`}
    >
      {emoji}
    </span>
  );
}

export default function FreeEventsPlanner({ days, today }: { days: AgendaDay[]; today: string }) {
  const [active, setActive] = useState<Record<FilterKey, boolean>>({
    everyone: false,
    noBooking: false,
    suburbs: false,
  });

  const filtered = useMemo(() => {
    const tests = FILTERS.filter((f) => active[f.key]).map((f) => f.test);
    return days
      .map((d) => ({
        ...d,
        items: d.items.filter((i) => tests.every((t) => t(i))),
      }))
      .filter((d) => d.items.length > 0);
  }, [days, active]);

  const countByDate = useMemo(() => new Map(filtered.map((d) => [d.date, d.items.length])), [filtered]);

  // Months the calendar can show: today's month through the last listed day.
  const months = useMemo(() => {
    const out: string[] = [];
    const last = (days.at(-1)?.date ?? today).slice(0, 7);
    let m = today.slice(0, 7);
    while (m <= last) {
      out.push(m);
      const [y, mo] = m.split("-").map(Number);
      m = mo === 12 ? `${y + 1}-01` : `${y}-${String(mo + 1).padStart(2, "0")}`;
    }
    return out;
  }, [days, today]);
  const [monthIdx, setMonthIdx] = useState(0);
  const month = months[Math.min(monthIdx, months.length - 1)];

  // Week-by-week list with "free most of this week" grouping.
  const weeks = useMemo(() => {
    const byWeek = new Map<string, AgendaDay[]>();
    for (const d of filtered) {
      const m = mondayOf(d.date);
      if (!byWeek.has(m)) byWeek.set(m, []);
      byWeek.get(m)!.push(d);
    }
    return [...byWeek.entries()].map(([monday, wdays]) => {
      const dates = new Map<string, string[]>();
      const sample = new Map<string, AgendaItem>();
      for (const d of wdays)
        for (const i of d.items) {
          dates.set(i.slug, [...(dates.get(i.slug) ?? []), d.date]);
          if (!sample.has(i.slug)) sample.set(i.slug, i);
        }
      const grouped = [...dates.entries()]
        .filter(([, ds]) => ds.length >= GROUP_MIN_DAYS)
        .map(([slug, ds]) => ({
          item: sample.get(slug)!,
          first: ds[0],
          last: ds.at(-1)!,
          count: ds.length,
        }));
      const groupedSlugs = new Set(grouped.map((g) => g.item.slug));
      return {
        monday,
        label: weekLabel(monday, today),
        grouped,
        groupedSlugs,
        days: wdays,
      };
    });
  }, [filtered, today]);

  const toggle = (k: FilterKey) => setActive((a) => ({ ...a, [k]: !a[k] }));

  return (
    <section className="mt-12" aria-labelledby="calendar-heading">
      <div id="calendar" className="scroll-mt-6 print:hidden">
        <h2 id="calendar-heading" className="text-2xl font-extrabold tracking-tight text-ink">
          Pick a day
        </h2>
        <p className="mt-1 text-lg text-ink-muted">Days with a dot have free events. Tap one to see what&apos;s on.</p>

        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter events">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              type="button"
              aria-pressed={active[f.key]}
              onClick={() => toggle(f.key)}
              className={`min-h-11 rounded-pill border-2 px-4 text-base font-semibold ${
                active[f.key]
                  ? "border-flag-blue-ink bg-flag-blue-ink text-white"
                  : "border-flag-blue-tint-2 bg-white text-flag-blue-ink"
              }`}
            >
              {active[f.key] ? "✓ " : ""}
              {f.label}
            </button>
          ))}
        </div>

        <div className="mt-5 rounded-card bg-card p-4 shadow-sm ring-1 ring-black/5 sm:p-6">
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => setMonthIdx((i) => Math.max(0, i - 1))}
              disabled={monthIdx === 0}
              aria-label="Previous month"
              className="flex h-11 w-11 items-center justify-center rounded-pill text-2xl font-bold text-flag-blue-ink disabled:opacity-30"
            >
              ‹
            </button>
            <p className="text-xl font-extrabold text-ink" aria-live="polite">
              {monthTitle(month)}
            </p>
            <button
              type="button"
              onClick={() => setMonthIdx((i) => Math.min(months.length - 1, i + 1))}
              disabled={monthIdx >= months.length - 1}
              aria-label="Next month"
              className="flex h-11 w-11 items-center justify-center rounded-pill text-2xl font-bold text-flag-blue-ink disabled:opacity-30"
            >
              ›
            </button>
          </div>

          <div className="mt-3 grid grid-cols-7 gap-1 text-center">
            {WEEKDAY_HEADERS.map((w) => (
              <span key={w} className="py-1 text-sm font-semibold text-ink-muted">
                {w}
              </span>
            ))}
            {monthCells(month).map((date, idx) => {
              if (!date) return <span key={`pad-${idx}`} />;
              const n = countByDate.get(date) ?? 0;
              const day = Number(date.slice(8, 10));
              const isToday = date === today;
              const past = date < today;
              const base = `flex h-14 flex-col items-center justify-center rounded-card text-lg ${
                isToday ? "ring-2 ring-flag-blue-ink" : ""
              }`;
              if (n === 0 || past) {
                return (
                  <span
                    key={date}
                    className={`${base} text-ink-muted/50`}
                    aria-label={`${formatDay(date)}, no free events listed`}
                  >
                    {day}
                  </span>
                );
              }
              return (
                <a
                  key={date}
                  href={`#day-${date}`}
                  aria-label={`${formatDay(date)}, ${n} free event${n === 1 ? "" : "s"}`}
                  className={`${base} font-bold text-ink no-underline hover:bg-flag-blue-tint`}
                >
                  {day}
                  <span className="mt-1 flex h-1.5 gap-1" aria-hidden="true">
                    {Array.from({ length: Math.min(n, 3) }, (_, k) => (
                      <span key={k} className="h-1.5 w-1.5 rounded-full bg-cat-green-ink" />
                    ))}
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      </div>

      <h2 id="agenda-heading" className="mt-12 text-2xl font-extrabold tracking-tight text-ink">
        Week by week
      </h2>
      {weeks.length === 0 ? (
        <p className="mt-3 text-lg text-ink-muted">
          Nothing matches those filters in the coming weeks — try turning one off.
        </p>
      ) : (
        <div className="mt-4 flex flex-col gap-10">
          {weeks.map((week) => (
            <div key={week.monday}>
              <h3 className="border-b-2 border-flag-blue-tint-2 pb-1 text-xl font-extrabold text-ink">{week.label}</h3>

              {week.grouped.length > 0 && (
                <div className="mt-3 break-inside-avoid rounded-card bg-cat-green-tint p-4">
                  <p className="text-base font-bold text-cat-green-ink">Free most of this week</p>
                  <ul className="mt-2 flex flex-col gap-3">
                    {week.grouped.map((g) => (
                      <li key={g.item.slug} className="flex gap-3">
                        <Emoji emoji={g.item.emoji} size="sm" />
                        <div>
                          <a
                            href={`#${g.item.slug}`}
                            className="text-lg font-bold text-ink underline-offset-4 hover:underline"
                          >
                            {g.item.name}
                          </a>
                          <p className="text-base text-ink-muted">
                            {weekdayShort(g.first)}, {formatShort(g.first)} – {weekdayShort(g.last)},{" "}
                            {formatShort(g.last)}
                            {g.count < Math.round((Date.parse(g.last) - Date.parse(g.first)) / 86400000) + 1
                              ? ` (${g.count} days)`
                              : ""}{" "}
                            · {g.item.place}
                          </p>
                          <Tags item={g.item} />
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <ul className="mt-4 flex flex-col gap-4">
                {week.days.map((day) => {
                  const own = day.items.filter((i) => !week.groupedSlugs.has(i.slug));
                  const also = day.items.filter((i) => week.groupedSlugs.has(i.slug));
                  return (
                    <li
                      key={day.date}
                      id={`day-${day.date}`}
                      className="scroll-mt-6 break-inside-avoid rounded-card p-2 target:bg-flag-blue-tint target:ring-2 target:ring-flag-blue-ink sm:flex sm:gap-4"
                    >
                      <p className="w-32 shrink-0 text-lg font-extrabold text-flag-blue-ink">{formatDay(day.date)}</p>
                      <div className="mt-1 flex flex-1 flex-col gap-3 sm:mt-0">
                        {own.map((i) => (
                          <div key={i.slug} className="flex gap-3">
                            <Emoji emoji={i.emoji} />
                            <div>
                              <a
                                href={`#${i.slug}`}
                                className="text-lg font-bold text-ink underline-offset-4 hover:underline"
                              >
                                {i.name}
                              </a>
                              <p className="text-base text-ink-muted">
                                {i.hours ? `${i.hours} · ` : ""}
                                {i.place}
                              </p>
                              <Tags item={i} />
                            </div>
                          </div>
                        ))}
                        {also.length > 0 && (
                          <p className="text-base text-ink-muted">
                            {own.length > 0 ? "Also free today: " : "Free today: "}
                            {also.map((i, k) => (
                              <span key={i.slug}>
                                {k > 0 ? ", " : ""}
                                <span aria-hidden="true">{i.emoji} </span>
                                {i.name.split(" — ")[0]}
                                {i.hours &&
                                i.hours !== (week.grouped.find((g) => g.item.slug === i.slug)?.item.hours ?? null)
                                  ? ` (${i.hours})`
                                  : ""}
                              </span>
                            ))}
                          </p>
                        )}
                        <a
                          href="#calendar"
                          className="self-start text-sm font-semibold text-flag-blue-ink no-underline hover:underline print:hidden"
                        >
                          ↑ Back to calendar
                        </a>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
