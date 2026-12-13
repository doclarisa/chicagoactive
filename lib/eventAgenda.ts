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

export type AgendaDay = { date: string; events: FreeEvent[] };
export type AgendaWeek = { label: string; days: AgendaDay[] };

/**
 * Day-by-day list of the dated events from `from` for `dayCount` days,
 * grouped into Monday-start weeks. Ongoing and weekly events are left out
 * on purpose — they already have their own strips above the agenda.
 */
export function buildAgenda(events: FreeEvent[], from: string, dayCount: number): AgendaWeek[] {
  const dated = events.filter((e) => e.calendar && !isOngoing(e) && e.calendar.displayMode !== "weekly");
  const thisMonday = addDays(from, -((weekday(from) + 6) % 7));
  const weeks = new Map<string, AgendaDay[]>();

  for (let i = 0; i < dayCount; i++) {
    const date = addDays(from, i);
    const onDay = eventsOnDay(date, dated);
    if (onDay.length === 0) continue;
    const monday = addDays(date, -((weekday(date) + 6) % 7));
    if (!weeks.has(monday)) weeks.set(monday, []);
    weeks.get(monday)!.push({ date, events: onDay });
  }

  return [...weeks.entries()].map(([monday, agendaDays]) => {
    const weeksAhead = Math.round((toDate(monday).getTime() - toDate(thisMonday).getTime()) / (7 * MS_PER_DAY));
    const label =
      weeksAhead === 0 ? "This week" : weeksAhead === 1 ? "Next week" : `Week of ${formatShort(monday)}`;
    return { label, days: agendaDays };
  });
}
