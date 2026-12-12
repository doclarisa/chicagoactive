import type { FreeEvent } from "@/lib/freeEvents";

export type DayCell = {
  date: string; // ISO yyyy-mm-dd
  dayOfMonth: number;
  inMonth: boolean;
};

const MS_PER_DAY = 24 * 60 * 60 * 1000;

function toIso(d: Date): string {
  return d.toISOString().slice(0, 10);
}

/** Monday-first 6-row grid for a given month, including leading/trailing days from adjacent months. */
export function buildMonthGrid(year: number, monthIndex0: number): DayCell[][] {
  const firstOfMonth = new Date(Date.UTC(year, monthIndex0, 1));
  // getUTCDay: 0=Sun..6=Sat. Convert to Monday-first offset (0=Mon..6=Sun).
  const mondayOffset = (firstOfMonth.getUTCDay() + 6) % 7;
  const gridStart = new Date(firstOfMonth);
  gridStart.setUTCDate(gridStart.getUTCDate() - mondayOffset);

  const weeks: DayCell[][] = [];
  let cursor = new Date(gridStart);
  for (let week = 0; week < 6; week++) {
    const row: DayCell[] = [];
    for (let day = 0; day < 7; day++) {
      row.push({
        date: toIso(cursor),
        dayOfMonth: cursor.getUTCDate(),
        inMonth: cursor.getUTCMonth() === monthIndex0 && cursor.getUTCFullYear() === year,
      });
      cursor = new Date(cursor.getTime() + MS_PER_DAY);
    }
    weeks.push(row);
  }
  return weeks;
}

/** JS Date#getDay-style weekday (0=Sun..6=Sat) for an ISO yyyy-mm-dd string, computed in UTC to avoid TZ drift. */
function isoWeekday(iso: string): number {
  return new Date(`${iso}T00:00:00Z`).getUTCDay();
}

/** Which events land on a given ISO date, per each event's calendar.displayMode. */
export function eventsOnDay(iso: string, events: FreeEvent[]): FreeEvent[] {
  return events.filter((e) => {
    const cal = e.calendar;
    if (!cal) return false;
    if (iso < cal.start || iso > cal.end) return false;
    if (cal.displayMode === "marker") return iso === cal.start;
    if (cal.displayMode === "weekly") return (cal.weekdays ?? []).includes(isoWeekday(iso));
    return true; // "range"
  });
}

export const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

export const WEEKDAY_HEADERS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
