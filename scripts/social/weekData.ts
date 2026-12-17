// Builds the data for the weekly "Free this week in Chicagoland" social post
// from the same event list the website uses (lib/freeEvents.ts), so the post
// always matches the calendar page.
//
//   npx tsx scripts/social/weekData.ts                # the coming Mon–Sun
//   npx tsx scripts/social/weekData.ts 2027-01-04     # the week starting that Monday
//   npx tsx scripts/social/weekData.ts 2026-12-16 2026-12-20   # an exact date range (e.g. Wed–Sun for the email)
//
// Prints JSON to stdout; scripts/social/render_weekly.py turns it into images.

import { FREE_EVENTS, type FreeEvent } from "../../lib/freeEvents";
import {
  addDays,
  chicagoTodayIso,
  eventsOnDay,
  formatShort,
  mondayOf,
  ongoingEvents,
  weekdayShort,
  weeklyEvents,
} from "../../lib/eventAgenda";

const PAGE_URL = "https://www.chicagoactiveseniors.com/guides/free-events-calendar-chicagoland";
// Override with MAX_LINES=10 to fit a longer (e.g. holiday) issue on the image.
const MAX_LINES = Number(process.env.MAX_LINES ?? 6);
// Set when the range is longer than a week, so "Sat" can't mean two different days.
let LONG_RANGE = false;

type Line = { emoji: string; name: string; when: string; note: string; kind: "dated" | "weekly"; first: string };

function shortName(e: FreeEvent): string {
  return e.name.split(" — ")[0].replace(/ Winter Flower Show$/, " flower show");
}

function who(e: FreeEvent): string {
  const parts: string[] = [];
  if (e.freeFor === "Illinois residents") parts.push("IL residents");
  else if (e.freeFor === "Chicago residents") parts.push("Chicago residents");
  else if (e.freeFor === "Everyone") parts.push("open to all");
  if (e.reserveAhead) parts.push("book ahead");
  if (e.calendar?.confidence === "estimated") parts.push("dates not confirmed");
  return parts.join(" · ");
}

/** ["2026-12-14","2026-12-15","2026-12-16"] → "Mon–Wed"; non-consecutive → "Mon, Wed & Fri". */
function dayList(dates: string[]): string {
  if (dates.length === 1) return `${weekdayShort(dates[0])}, ${formatShort(dates[0])}`;
  if (LONG_RANGE) return datedList(dates);
  const runs: string[][] = [];
  for (const d of dates) {
    const last = runs.at(-1);
    if (last && addDays(last.at(-1)!, 1) === d) last.push(d);
    else runs.push([d]);
  }
  const parts = runs.map((r) => (r.length >= 3 ? `${weekdayShort(r[0])}–${weekdayShort(r.at(-1)!)}` : r.map(weekdayShort).join(", ")));
  if (parts.length === 1) return parts[0];
  return `${parts.slice(0, -1).join(", ")} & ${parts.at(-1)}`;
}

/** Long ranges: ["2026-12-20","2026-12-27"] → "Dec 20 & 27"; ["2026-12-18".."2026-12-20"] → "Dec 18–20". */
function datedList(dates: string[]): string {
  const runs: string[][] = [];
  for (const d of dates) {
    const last = runs.at(-1);
    if (last && addDays(last.at(-1)!, 1) === d) last.push(d);
    else runs.push([d]);
  }
  const day = (d: string) => String(Number(d.slice(8, 10)));
  const sameMonth = dates[0].slice(0, 7) === dates.at(-1)!.slice(0, 7);
  const label = (d: string, first: boolean) => (first || !sameMonth ? formatShort(d) : day(d));
  const parts: string[] = [];
  for (const r of runs) {
    const first = parts.length === 0;
    if (r.length >= 3) parts.push(`${label(r[0], first)}–${day(r.at(-1)!)}`);
    else r.forEach((d, j) => parts.push(label(d, first && j === 0)));
  }
  if (parts.length === 1) return parts[0];
  return `${parts.slice(0, -1).join(", ")} & ${parts.at(-1)}`;
}

function main() {
  const [arg, endArg] = process.argv.slice(2);
  const today = chicagoTodayIso();
  // Two dates = exact range; one date = that date's Mon–Sun week; none = next Mon–Sun.
  const weekStart = endArg ? arg : arg ? mondayOf(arg) : addDays(mondayOf(today), 7);
  const weekEnd = endArg ?? addDays(weekStart, 6);
  const weekDates: string[] = [];
  LONG_RANGE = weekEnd > addDays(weekStart, 6);
  for (let d = weekStart; d <= weekEnd; d = addDays(d, 1)) weekDates.push(d);

  // Social posts only include dates the organizer has confirmed — a guessed
  // date is fine on the website (it's labeled) but not in a public post.
  const confirmed = FREE_EVENTS.filter((e) => e.calendar?.confidence === "confirmed");
  const ongoing = ongoingEvents(confirmed, weekStart, weekEnd);
  const weekly = weeklyEvents(confirmed, weekStart, weekEnd);
  const skip = new Set([...ongoing, ...weekly].map((e) => e.slug));

  // Dated events: which days of this week each one is free.
  const datedDays = new Map<string, string[]>();
  for (const d of weekDates)
    for (const e of eventsOnDay(d, confirmed))
      if (!skip.has(e.slug)) datedDays.set(e.slug, [...(datedDays.get(e.slug) ?? []), d]);

  const bySlug = new Map(FREE_EVENTS.map((e) => [e.slug, e]));
  const lines: Line[] = [];

  for (const [slug, dates] of [...datedDays.entries()].sort((a, b) => a[1][0].localeCompare(b[1][0]))) {
    const e = bySlug.get(slug)!;
    let when = dayList(dates);
    const note = dates.length === 1 ? e.dateNotes?.[dates[0]] : undefined;
    if (note) when += ` (${note.replace(/^Evening only, /, "evening, ")})`;
    else if (dates.length === 1 && e.hours) when += `, ${e.hours}`;
    lines.push({ emoji: e.emoji ?? "🎈", name: shortName(e), when, note: who(e), kind: "dated", first: dates[0] });
  }
  for (const e of weekly) {
    const days = weekDates.filter((d) => eventsOnDay(d, [e]).length > 0);
    if (days.length === 0) continue;
    lines.push({
      emoji: e.emoji ?? "🎈",
      name: shortName(e),
      when: `${dayList(days)}${e.hours ? `, ${e.hours}` : ""}`,
      note: who(e),
      kind: "weekly",
      first: days[0],
    });
  }
  // Date order, so a Wednesday weekly event sits with the other Wednesday ones.
  lines.sort((a, b) => a.first.localeCompare(b.first));
  // Month-long events go on one shared line at the bottom of the image.
  const ongoingShort = ongoing.map((e) => ({
    emoji: e.emoji ?? "🎈",
    name: shortName(e).replace(/ Conservatory flower show$/, " flower show"),
    until: e.calendar!.end <= weekEnd ? `ends ${formatShort(e.calendar!.end)}` : `to ${formatShort(e.calendar!.end)}`,
  }));
  const ongoingCaption = ongoing.map(
    (e) => `${e.emoji ?? "🎈"} ${shortName(e)} – through ${formatShort(e.calendar!.end)}${who(e) ? ` (${who(e)})` : ""}`,
  );

  const shown = lines.slice(0, MAX_LINES);
  const hidden = lines.length - shown.length;
  const range =
    weekStart.slice(5, 7) === weekEnd.slice(5, 7)
      ? `${formatShort(weekStart)} – ${Number(weekEnd.slice(8, 10))}`
      : `${formatShort(weekStart)} – ${formatShort(weekEnd)}`;

  const link = `${PAGE_URL}?utm_source=facebook&utm_medium=social&utm_campaign=weekly-free-days`;
  const caption = [
    `${LONG_RANGE ? "Free in Chicagoland" : "Free this week in Chicagoland"} (${range}) 🎉`,
    "",
    ...lines.map((l) => `${l.emoji} ${l.name} – ${l.when}${l.note ? ` (${l.note})` : ""}`),
    ...(ongoingCaption.length ? ["", "Also going on now:", ...ongoingCaption] : []),
    "",
    "Hours, addresses and booking links for every one:",
    `👉 ${link}`,
    "",
    "Know someone who'd enjoy this? Tag or share with them 💙",
    "",
    "#Chicago #ChicagoSeniors #FreeThingsToDoChicago #ActiveAging",
  ].join("\n");

  const headline = LONG_RANGE ? "Free over the holidays" : "Free this week";
  console.log(JSON.stringify({ weekStart, weekEnd, range, headline, lines: shown, hiddenCount: hidden, ongoing: ongoingShort, caption, link }, null, 2));
}

main();
