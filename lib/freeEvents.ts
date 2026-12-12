// Free Events Calendar — real, sourced annual events across Chicagoland,
// grouped by season rather than bound to one calendar year. Exact dates
// shift every year (and several organizers hadn't announced next year's
// dates as of when this was written), so `typicalTiming` is deliberately a
// pattern ("Thursdays, late May through early September") rather than an
// invented exact date. Every entry traces to sourceUrl; where admission or
// scheduling details were genuinely unconfirmed, that's flagged in
// verifyNotes instead of guessed. Suburb-weighted on purpose — winter is
// already covered by two Chicago-heavy blog posts, so this file leans
// toward the suburbs for the other three seasons.

export type EventSeason = "Winter" | "Spring" | "Summer" | "Fall";

export type FreeEvent = {
  slug: string;
  name: string;
  season: EventSeason;
  typicalTiming: string;
  location: string;
  county: string;
  sourceUrl: string;
  lastVerified: string; // YYYY-MM-DD
  blurb: string;
  verifyNotes?: string[];
  /**
   * Where this event lands on the month-by-month wall calendar. `start`/`end`
   * are the best-available next occurrence, inclusive, ISO yyyy-mm-dd.
   * `displayMode` controls which days within that range get marked:
   *   - "range": every day in start..end (the event runs continuously)
   *   - "weekly": only the days matching `weekdays` within start..end
   *   - "marker": a single highlighted day/weekend, even if `end` differs
   * `confidence` is "confirmed" when an organizer has published this exact
   * occurrence; "estimated" when it's a pattern-match from prior years or a
   * fixed-rule holiday computed from the calendar (Memorial Day, July 4th) —
   * either way it's shown as a hint to verify, never asserted as official.
   */
  calendar?: {
    start: string;
    end: string;
    weekdays?: number[]; // 0=Sun..6=Sat
    displayMode: "range" | "weekly" | "marker";
    confidence: "confirmed" | "estimated";
  };
};

export const FREE_EVENTS: FreeEvent[] = [
  // ---------- Winter ----------
  {
    slug: "christkindlmarket",
    name: "Christkindlmarket",
    season: "Winter",
    typicalTiming: "Late November through Christmas Eve (Aurora and Wrigleyville run into early January)",
    location: "Daley Plaza (Chicago), Wrigleyville (Chicago), and RiverEdge Park (Aurora)",
    county: "Cook / Kane",
    sourceUrl: "https://christkindlmarket.com/",
    lastVerified: "2026-11-01",
    blurb:
      "A German-style holiday market with free admission at all three locations — wooden stalls, mulled wine, and ornaments. The Aurora location is the one actually in the suburbs, with 60+ vendors and easier parking than the Loop.",
    verifyNotes: ["Bring cash — many vendors don't take cards. Confirm each year's exact open/close dates on christkindlmarket.com."],
    calendar: { start: "2026-11-20", end: "2027-01-03", displayMode: "range", confidence: "confirmed" },
  },
  {
    slug: "zoolights-lincoln-park-zoo",
    name: "ZooLights at Lincoln Park Zoo",
    season: "Winter",
    typicalTiming: "Nightly from late November into early January; free on most Mondays with registration",
    location: "Lincoln Park Zoo, Chicago",
    county: "Cook",
    sourceUrl: "https://www.lpzoo.org/zoolights/",
    lastVerified: "2026-11-01",
    blurb:
      "Millions of lights across the zoo grounds. Most nights charge admission, but Mondays are free with advance registration (a couple of holiday Mondays are excluded) — the single best-value night to go.",
    verifyNotes: ["Monday exclusions change year to year — check lpzoo.org before counting on a specific Monday."],
    calendar: { start: "2026-11-21", end: "2027-01-03", weekdays: [1], displayMode: "weekly", confidence: "confirmed" },
  },
  {
    slug: "garfield-park-conservatory-winter-show",
    name: "Garfield Park Conservatory Winter Flower Show",
    season: "Winter",
    typicalTiming: "Late November through early January",
    location: "Garfield Park Conservatory, Chicago",
    county: "Cook",
    sourceUrl: "https://garfieldconservatory.org/gardens/flower-shows/",
    lastVerified: "2026-11-01",
    blurb:
      "A warm, indoor poinsettia-filled show included with general admission — free for Chicago residents with ID, $5 for seniors 65+ from outside the city. Closed Mondays and Tuesdays; reservations recommended.",
    calendar: { start: "2026-11-25", end: "2027-01-03", displayMode: "range", confidence: "confirmed" },
  },
  {
    slug: "lincoln-park-conservatory-winter-show",
    name: "Lincoln Park Conservatory Winter Flower Show",
    season: "Winter",
    typicalTiming: "Late November through early January, Wednesday–Sunday",
    location: "Lincoln Park Conservatory, Chicago",
    county: "Cook",
    sourceUrl: "https://www.chicagoparkdistrict.com/conservatory-flower-shows",
    lastVerified: "2026-11-01",
    blurb: "Completely free, with spots reserved in advance — a warm, quiet greenhouse escape on a cold day.",
    calendar: { start: "2026-11-25", end: "2027-01-03", displayMode: "range", confidence: "estimated" },
  },
  {
    slug: "brookfield-zoo-free-winter-days",
    name: "Brookfield Zoo Free Winter Days",
    season: "Winter",
    typicalTiming: "Every day, January through February (except MLK Day and Presidents' Day)",
    location: "Brookfield Zoo Chicago, Brookfield",
    county: "Cook",
    sourceUrl: "https://www.brookfieldzoo.org/discounts-and-free-days",
    lastVerified: "2026-11-01",
    blurb:
      "Free general admission every day for two full months — the zoo's own quiet season, with cold-weather animals at their most active. Parking still costs money even on free days.",
    verifyNotes: ["The zoo sets a new free-day schedule every year, typically announced in December — confirm current dates on brookfieldzoo.org."],
    calendar: { start: "2027-01-04", end: "2027-02-28", displayMode: "range", confidence: "estimated" },
  },

  // ---------- Spring ----------
  {
    slug: "lincoln-park-conservatory-spring-show",
    name: "Lincoln Park Conservatory Spring Flower Show",
    season: "Spring",
    typicalTiming: "Mid-March through early May",
    location: "Lincoln Park Conservatory, Chicago",
    county: "Cook",
    sourceUrl: "https://www.chicagoparkdistrict.com/conservatory-flower-shows",
    lastVerified: "2026-11-01",
    blurb:
      "Free, with a timed entry ticket — a warm, blooming stop as winter breaks, popular enough that reserving ahead is worth it.",
    calendar: { start: "2027-03-15", end: "2027-05-02", displayMode: "range", confidence: "estimated" },
  },
  {
    slug: "memorial-day-parades-chicagoland",
    name: "Memorial Day Parades & Ceremonies",
    season: "Spring",
    typicalTiming: "Memorial Day (last Monday of May)",
    location: "Many suburbs, including Arlington Heights, Elmhurst, Itasca, Libertyville, and Mount Prospect",
    county: "Various",
    sourceUrl: "https://www.ahpd.org/event/memorial-day-parade-ceremony/",
    lastVerified: "2026-12-12",
    blurb:
      "Free parades and wreath-laying ceremonies run every Memorial Day across dozens of Chicagoland suburbs. Arlington Heights' is one of the largest and longest-running (105 years and counting) — step-off is late morning, with a ceremony at Memorial Park right after.",
    verifyNotes: ["Each town sets its own route and time every year — check that suburb's own village or park district site, not just this page, before you go."],
    calendar: { start: "2027-05-31", end: "2027-05-31", displayMode: "marker", confidence: "confirmed" },
  },

  // ---------- Summer ----------
  {
    slug: "rosemont-rockin-in-the-park",
    name: "Rockin' in the Park",
    season: "Summer",
    typicalTiming: "Thursdays and select Fridays, late May through early September, 7–10 p.m.",
    location: "Parkway Bank Park, Rosemont",
    county: "Cook",
    sourceUrl: "https://www.rosemont.com/",
    lastVerified: "2026-12-12",
    blurb:
      "Free tribute-band concerts on the great lawn at Parkway Bank Park, with food and drink tents on site (outside food and coolers aren't allowed). Parking is free with validation from any park venue.",
    verifyNotes: ["Exact weekly lineup and any schedule changes are posted at ParkwayBankPark.com each season."],
    calendar: { start: "2027-05-27", end: "2027-09-02", weekdays: [4], displayMode: "weekly", confidence: "estimated" },
  },
  {
    slug: "wilmette-sounds-of-summer",
    name: "Sounds of Summer",
    season: "Summer",
    typicalTiming: "June through September, various evenings",
    location: "Several parks around Wilmette (Wallace Bowl, Village Green, Mallinckrodt Park)",
    county: "Cook",
    sourceUrl: "https://wilmettepark.org/wilmettes-sounds-of-summer/",
    lastVerified: "2026-12-12",
    blurb:
      "Wilmette Park District's free outdoor concert series, spread across several neighborhood parks over the summer. Free concert parking is available at the Gillson Beach lot.",
    calendar: { start: "2027-06-01", end: "2027-09-30", displayMode: "marker", confidence: "estimated" },
  },
  {
    slug: "downers-grove-summer-concert-series",
    name: "Summer Concert Series at Fishel Park",
    season: "Summer",
    typicalTiming: "Tuesday evenings, early June through mid-August, music 7–8:30 p.m.",
    location: "Veterans Memorial Pavilion, Fishel Park, 1036 Grove St., Downers Grove",
    county: "DuPage",
    sourceUrl: "https://www.dgparks.org/summer-concert-series",
    lastVerified: "2026-12-12",
    blurb:
      "The Downers Grove Park District's free Tuesday-night concert series — bring a chair and settle in on the lawn. Food and drink tents are on site, including $7 adult-beverage tickets, but the music itself is free.",
    verifyNotes: [
      "Some Tuesdays get rained out and aren't rescheduled — check the rainout line or the Park District's Facebook page before you head out.",
    ],
    calendar: { start: "2027-06-08", end: "2027-08-10", weekdays: [2], displayMode: "weekly", confidence: "estimated" },
  },
  {
    slug: "oak-park-library-book-fair",
    name: "Friends Book Fair at Oak Park Public Library",
    season: "Summer",
    typicalTiming: "A weekend in mid-July",
    location: "Oak Park Public Library (Main Library), 834 Lake St., Oak Park",
    county: "Cook",
    sourceUrl: "https://oppl.org/fair",
    lastVerified: "2026-12-12",
    blurb:
      "A used-book sale that's run for over 50 years (the 2026 edition was the 54th) inside the library itself — free to walk in and browse, with books individually priced and a $10-a-bag deal on the last afternoon. Proceeds fund the library's own free programs, including its Folk Music Series.",
    verifyNotes: [
      "The library's own fair page doesn't use the words \"free admission\" — browsing a public library event has no entry fee, but individual books and the bag deal are priced. Confirm current dates and hours on oppl.org/fair.",
    ],
    calendar: { start: "2027-07-09", end: "2027-07-11", displayMode: "range", confidence: "estimated" },
  },
  {
    slug: "lisle-community-band-concerts",
    name: "Lisle Community Band — Concerts in Community Park",
    season: "Summer",
    typicalTiming: "Thursday evenings, late June through mid-July, 7:30 p.m.",
    location: "Community Park, Lisle",
    county: "DuPage",
    sourceUrl: "https://www.lisleparkdistrict.org/",
    lastVerified: "2026-12-12",
    blurb:
      "A free, old-fashioned community band concert series put on by the Lisle Park District — bring a lawn chair and settle in for the evening.",
    calendar: { start: "2027-06-24", end: "2027-07-15", weekdays: [4], displayMode: "weekly", confidence: "estimated" },
  },
  {
    slug: "suburban-fourth-of-july-fireworks",
    name: "Fourth of July Fireworks",
    season: "Summer",
    typicalTiming: "Around July 4th each year (some towns celebrate a day early)",
    location: "Dozens of suburbs, including Rolling Meadows, Yorkville, Bartlett, Vernon Hills, and Evanston",
    county: "Various",
    sourceUrl: "https://www.nbcchicago.com/news/local/a-full-list-of-2026-fourth-of-july-fireworks-across-chicago-and-the-suburbs/3949622/",
    lastVerified: "2026-12-12",
    blurb:
      "Free fireworks displays run in dozens of Chicagoland suburbs around the Fourth of July every year — most pair with a free community festival or concert beforehand. Evanston has run a free family event with fireworks a day early.",
    verifyNotes: ["This is a roundup, not one organizer's own page — confirm your specific town's date, time, and viewing spot on its own village or park district site."],
    calendar: { start: "2027-07-04", end: "2027-07-04", displayMode: "marker", confidence: "confirmed" },
  },

  // ---------- Fall ----------
  {
    slug: "des-plaines-fall-fest",
    name: "Fall Fest",
    season: "Fall",
    typicalTiming: "A weekend in mid-September",
    location: "Lake Park, Des Plaines",
    county: "Cook",
    sourceUrl: "https://www.desplaineshistory.org/programs/calendar",
    lastVerified: "2026-12-12",
    blurb:
      "A long-running community festival with free admission, free parking, and free concerts every day. Carnival rides charge their own fee, but everything else is free to walk through and enjoy.",
    verifyNotes: ["Confirm the current year's exact dates and the festival's current official site before you go."],
    calendar: { start: "2027-09-11", end: "2027-09-12", displayMode: "marker", confidence: "estimated" },
  },
  {
    slug: "st-charles-scarecrow-festival",
    name: "Scarecrow Festival (Scarecrow Weekend)",
    season: "Fall",
    typicalTiming: "A weekend in October, typically the second weekend",
    location: "Downtown St. Charles",
    county: "Kane",
    sourceUrl: "https://www.stcharlesil.gov/News-Events/Scarecrow-Weekend",
    lastVerified: "2026-12-12",
    blurb:
      "Free to attend — over 100 scarecrows on display downtown, plus a make-your-own scarecrow activity and pumpkin decorating. One of the Fox Valley's best-known fall traditions.",
    verifyNotes: ["Exact dates move every year — check stcharlesil.gov for the current year's weekend before planning around it."],
    calendar: { start: "2027-10-09", end: "2027-10-10", displayMode: "marker", confidence: "estimated" },
  },
  {
    slug: "barrington-scarecrow-festival",
    name: "Scarecrow Festival",
    season: "Fall",
    typicalTiming: "A Saturday in October, typically 11 a.m.–2 p.m.",
    location: "Memorial Park, Barrington",
    county: "Cook",
    sourceUrl: "https://www.barrington-il.gov/",
    lastVerified: "2026-12-12",
    blurb:
      "A free, family-friendly fall afternoon — pumpkins, scarecrow-decorating supplies, and cookies are all provided at no cost, plus pony rides and face painting. Bring old clothes for the scarecrow-stuffing.",
    verifyNotes: ["Confirm the current year's date on barrington-il.gov — this one isn't always announced far in advance."],
    calendar: { start: "2027-10-09", end: "2027-10-09", displayMode: "marker", confidence: "estimated" },
  },
];

export function eventsBySeason(season: EventSeason): FreeEvent[] {
  return FREE_EVENTS.filter((e) => e.season === season);
}

export const SEASON_ORDER: EventSeason[] = ["Winter", "Spring", "Summer", "Fall"];
