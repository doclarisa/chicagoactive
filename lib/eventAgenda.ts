import type { FreeEvent } from "@/lib/freeEvents";

// Turns FREE_EVENTS into what a reader actually needs from a calendar:
//   - "ongoing": long runs (holiday markets, flower shows) shown ONCE in a
//     strip, instead of repeated in every day box the way the old month grid
//     did — that repetition made every day look identical.
//   - "weekly": every-Wednesday style events, also shown once.
//   - "agenda": the specific dated days (museum free days, one-off events),
//     grouped by week, so each day says something different.

const MS_PER_DAY = 24 * 60 * 60 * 1000;
/** A range longer than this counts as "ongoing" rather than listed day by day. */
const ONGOING_MIN_DAYS = 8;

export const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const MONTH_SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const WEEKDAY_SHORT = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const WEEKDAY_PLURAL = ["Sundays", "Mondays", "Tuesdays", "Wednesdays", "Thursdays", "Fridays", "Saturdays"];

/** Today's date in Chicago as ISO yyyy-mm-dd (the server may run in UTC). */
export function chicagoTodayIso(now: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Chicago" }).format(now);
}

function toDate(iso: string): Date {
  return new Date(`${iso}T00:00:00Z`);
}

export function addDays(iso: string, n: number): string {
  return new Date(toDate(iso).getTime() + n * MS_PER_DAY).toISOString().slice(0, 10);
}

function weekday(iso: string): number {
  return toDate(iso).getUTCDay();
}

function spanDays(start: string, end: string): number {
  return Math.round((toDate(end).getTime() - toDate(start).getTime()) / MS_PER_DAY) + 1;
}

/** "Mon, Jan 11" */
export function formatDay(iso: string): string {
  const d = toDate(iso);
  return `${WEEKDAY_SHORT[d.getUTCDay()]}, ${MONTH_SHORT[d.getUTCMonth()]} ${d.getUTCDate()}`;
}

/** "Jan 11" */
export function formatShort(iso: string): string {
  const d = toDate(iso);
  return `${MONTH_SHORT[d.getUTCMonth()]} ${d.getUTCDate()}`;
}

/** "Wednesdays" / "Mondays & Tuesdays" */
export function weekdayList(weekdays: number[] = []): string {
  return weekdays.map((w) => WEEKDAY_PLURAL[w]).join(" & ");
}

function isOngoing(e: FreeEvent): boolean {
  const cal = e.calendar;
  return !!cal && cal.displayMode === "range" && spanDays(cal.start, cal.end) >= ONGOING_MIN_DAYS;
}

function overlaps(e: FreeEvent, from: string, to: string): boolean {
  const cal = e.calendar;
  return !!cal && cal.start <= to && cal.end >= from;
}

/** Which events land on a given ISO date. */
export function eventsOnDay(iso: string, events: FreeEvent[]): FreeEvent[] {
  return events.filter((e) => {
    const cal = e.calendar;
    if (!cal) return false;
    if (iso < cal.start || iso > cal.end) return false;
    switch (cal.displayMode) {
      case "marker":
        return iso === cal.start;
      case "weekly":
        return (cal.weekdays ?? []).includes(weekday(iso));
      case "dates":
        return (cal.dates ?? []).includes(iso);
      default:
        return true;
    }
  });
}

/** Long-running events that overlap the window — listed once, not per day. */
export function ongoingEvents(events: FreeEvent[], from: string, to: string): FreeEvent[] {
  return events
    .filter((e) => isOngoing(e) && overlaps(e, from, to))
    .sort((a, b) => a.calendar!.start.localeCompare(b.calendar!.start));
}

/** Weekly events that overlap the window — listed once, not per day. */
export function weeklyEvents(events: FreeEvent[], from: string, to: string): FreeEvent[] {
  return events.filter((e) => e.calendar?.displayMode === "weekly" && overlaps(e, from, to));
}

/** Monday of the week containing `iso` (weeks run Monday–Sunday). */
export function mondayOf(iso: string): string {
  return addDays(iso, -((weekday(iso) + 6) % 7));
}

/** "This week" / "Next week" / "Week of Jan 4", relative to `today`. */
export function weekLabel(monday: string, today: string): string {
  const weeksAhead = Math.round((toDate(monday).getTime() - toDate(mondayOf(today)).getTime()) / (7 * MS_PER_DAY));
  return weeksAhead === 0 ? "This week" : weeksAhead === 1 ? "Next week" : `Week of ${formatShort(monday)}`;
}

/** Last day of the month containing `iso`. */
export function endOfMonth(iso: string): string {
  const d = toDate(iso);
  return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)).toISOString().slice(0, 10);
}

/** Where to go, without repeating the event's own name ("Field Museum — …" → its street address). */
export function placeName(e: FreeEvent): string {
  const [first, ...rest] = e.location.split(",").map((p) => p.trim());
  return e.name.startsWith(first) && rest.length > 0 ? rest.join(", ") : first;
}

/** Plain, serializable view of one event on one day — what the client calendar needs. */
export type AgendaItem = {
  slug: string;
  name: string;
  emoji: string;
  hours: string | null;
  place: string;
  freeFor: string | null;
  reserveAhead: boolean;
  estimated: boolean;
  forEveryone: boolean;
  inSuburbs: boolean;
};
export type AgendaDay = { date: string; items: AgendaItem[] };

export function toAgendaItem(e: FreeEvent, date?: string): AgendaItem {
  return {
    slug: e.slug,
    name: e.name,
    emoji: e.emoji ?? "🎈",
    hours: (date && e.dateNotes?.[date]) || e.hours || null,
    place: placeName(e),
    freeFor: e.freeFor ?? null,
    reserveAhead: !!e.reserveAhead,
    estimated: e.calendar?.confidence === "estimated",
    forEveryone: e.freeFor === "Everyone",
    inSuburbs: e.area === "Suburbs" || e.area === "Chicago & suburbs",
  };
}

/**
 * Every day from `from` to `to` that has a dated event (museum free days,
 * one-off events). Ongoing and weekly events are left out on purpose — they
 * have their own strips, and dotting every day for them made the old
 * calendar useless.
 */
export function buildAgendaDays(events: FreeEvent[], from: string, to: string): AgendaDay[] {
  const dated = events.filter((e) => e.calendar && !isOngoing(e) && e.calendar.displayMode !== "weekly");
  const out: AgendaDay[] = [];
  for (let date = from; date <= to; date = addDays(date, 1)) {
    const onDay = eventsOnDay(date, dated);
    if (onDay.length > 0) out.push({ date, items: onDay.map((e) => toAgendaItem(e, date)) });
  }
  return out;
}

/** "Mon" */
export function weekdayShort(iso: string): string {
  return WEEKDAY_SHORT[weekday(iso)];
}

/** Month grid for a "yyyy-mm" month: leading nulls pad to Monday, then ISO dates. */
export function monthCells(month: string): (string | null)[] {
  const first = `${month}-01`;
  const lead = (weekday(first) + 6) % 7;
  const last = endOfMonth(first);
  const cells: (string | null)[] = Array(lead).fill(null);
  for (let d = first; d <= last; d = addDays(d, 1)) cells.push(d);
  return cells;
}

/** "January 2027" for "2027-01". */
export function monthTitle(month: string): string {
  return `${MONTH_NAMES[Number(month.slice(5, 7)) - 1]} ${month.slice(0, 4)}`;
}
