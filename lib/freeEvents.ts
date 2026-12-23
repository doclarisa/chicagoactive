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
    /** "dates": only the exact ISO days listed in `dates` (museum free days). */
    displayMode: "range" | "weekly" | "marker" | "dates";
    dates?: string[];
    confidence: "confirmed" | "estimated";
  };
  /** Small picture shown next to the event name in the calendar and lists. */
  emoji?: string;
  /** Where it is, for the "In the suburbs" filter. */
  area?: "Chicago" | "Suburbs" | "Chicago & suburbs";
  /** Short hours line for the agenda, e.g. "9 a.m.–5 p.m." — only when the source states it. */
  hours?: string;
  /** Who gets in free, when it isn't everyone (e.g. "Illinois residents"). */
  freeFor?: string;
  /** True when the organizer asks you to book a free ticket ahead. */
  reserveAhead?: boolean;
  /** Per-day hours that differ from `hours`, keyed by ISO date (e.g. an evening-only free night). */
  dateNotes?: Record<string, string>;
};

/** Expand "a–b" day spans into ISO dates: days(2027, 1, [4, [11, 19]]) → 2027-01-04, 2027-01-11 … 2027-01-19. */
function days(year: number, month1: number, spec: (number | [number, number])[]): string[] {
  const out: string[] = [];
  const mm = String(month1).padStart(2, "0");
  for (const part of spec) {
    const [from, to] = Array.isArray(part) ? part : [part, part];
    for (let d = from; d <= to; d++) out.push(`${year}-${mm}-${String(d).padStart(2, "0")}`);
  }
  return out;
}

/** calendar block for an event that happens only on specific listed days. */
function onDates(dates: string[], confidence: "confirmed" | "estimated" = "confirmed") {
  const sorted = [...dates].sort();
  return { start: sorted[0], end: sorted[sorted.length - 1], dates: sorted, displayMode: "dates" as const, confidence };
}

export const FREE_EVENTS: FreeEvent[] = [
  // ---------- Winter ----------
  {
    slug: "christkindlmarket",
    emoji: "🎄",
    area: "Chicago & suburbs",
    name: "Christkindlmarket",
    season: "Winter",
    typicalTiming: "Nov 20 – Dec 24, 2026 at Daley Plaza and in Aurora (Aurora Thursday–Sunday); Wrigleyville stays open through Dec 31",
    location: "Daley Plaza (Chicago), Wrigleyville (Chicago), and RiverEdge Park (Aurora)",
    county: "Cook / Kane",
    sourceUrl: "https://christkindlmarket.com/",
    lastVerified: "2026-12-13",
    blurb:
      "A German-style holiday market with free admission at all three locations — wooden stalls, mulled wine, and ornaments. The Aurora location is the one actually in the suburbs, with 60+ vendors and easier parking than the Loop.",
    verifyNotes: [
      "Daley Plaza and Aurora close for the season on Christmas Eve, Dec 24, open 11 a.m.–4 p.m. that day. The Wrigleyville market at Gallagher Way stays open through Dec 31, closed Christmas Day.",
    ],
    calendar: { start: "2026-11-20", end: "2026-12-24", displayMode: "range", confidence: "confirmed" },
  },
  {
    slug: "zoolights-lincoln-park-zoo",
    emoji: "✨",
    area: "Chicago",
    name: "ZooLights at Lincoln Park Zoo",
    season: "Winter",
    typicalTiming: "Nightly Nov 20, 2026 – Jan 3, 2027; free with registration on Mondays Nov 23, Nov 30, Dec 7 and Dec 14 (not Dec 21 or 28)",
    location: "Lincoln Park Zoo, Chicago",
    county: "Cook",
    sourceUrl: "https://www.choosechicago.com/event/zoolights-presented-by-invesco-and-comed/2026-12-21/",
    lastVerified: "2026-12-17",
    blurb:
      "Millions of lights across the zoo grounds. Most nights cost $7–$20, but early-season Mondays are free with advance registration — the best-value nights to go.",
    verifyNotes: [
      "This season the free Mondays skip Dec 21 and Dec 28 (paid nights), per Choose Chicago's ZooLights listing. Free tickets are released one week ahead at 11 a.m.",
    ],
    calendar: onDates(["2026-11-23", "2026-11-30", "2026-12-07", "2026-12-14"]),
  },
  {
    slug: "garfield-park-conservatory-winter-show",
    emoji: "🌺",
    area: "Chicago",
    name: "Garfield Park Conservatory Winter Flower Show — \"Oh Deer!\"",
    season: "Winter",
    typicalTiming: "Nov 25, 2026 – Jan 10, 2027, open Wednesday–Monday (closed Tuesdays)",
    location: "Garfield Park Conservatory, 300 N. Central Park Ave., Chicago",
    county: "Cook",
    sourceUrl: "https://www.chicagoparkdistrict.com/conservatory-flower-shows",
    lastVerified: "2026-12-13",
    blurb:
      "This year's show, \"Oh Deer!\", fills the conservatory with green deer sculptures, poinsettias and fir trees strung with lights — a warm, indoor outing on a cold day.",
    verifyNotes: ["Free for Chicago residents; registration is required. Visitors from outside Chicago should check the conservatory's site for admission.", "Open on Christmas Eve and Christmas Day 2026 (Chicago Park District holiday schedule)."],
    hours: "10 a.m.–5 p.m. (Wednesdays until 8 p.m.)",
    freeFor: "Chicago residents",
    reserveAhead: true,
    calendar: { start: "2026-11-25", end: "2027-01-10", displayMode: "range", confidence: "confirmed" },
  },
  {
    slug: "lincoln-park-conservatory-winter-show",
    emoji: "⛄",
    area: "Chicago",
    name: "Lincoln Park Conservatory Winter Flower Show — \"Frosty and Bright\"",
    season: "Winter",
    typicalTiming: "Nov 25, 2026 – Jan 10, 2027, open Wednesday–Sunday",
    location: "Lincoln Park Conservatory, 2391 N. Stockton Dr., Chicago",
    county: "Cook",
    sourceUrl: "https://www.chicagoparkdistrict.com/conservatory-flower-shows",
    lastVerified: "2026-12-13",
    blurb:
      "Frosty and six snowman friends among red and white poinsettias and fir trees in white lights — a small, quiet greenhouse that's easy to see in under an hour.",
    verifyNotes: ["Free for everyone, but registration is required.", "Open on Christmas Eve and Christmas Day 2026 (Chicago Park District holiday schedule)."],
    hours: "10 a.m.–4:30 p.m.",
    freeFor: "Everyone",
    reserveAhead: true,
    calendar: { start: "2026-11-25", end: "2027-01-10", displayMode: "range", confidence: "confirmed" },
  },
  {
    slug: "brookfield-zoo-free-winter-days",
    emoji: "🦁",
    area: "Suburbs",
    name: "Brookfield Zoo Free Winter Days",
    season: "Winter",
    typicalTiming: "Every day, January through February (except MLK Day and Presidents' Day)",
    location: "Brookfield Zoo Chicago, Brookfield",
    county: "Cook",
    sourceUrl: "https://brookfieldzoo.org/discountsandaccessprograms",
    lastVerified: "2026-12-13",
    blurb:
      "Free general admission every day for two full months — the zoo's own quiet season, with cold-weather animals at their most active. Parking still costs money even on free days.",
    verifyNotes: [
      "As of Dec 13, 2026 the zoo's page still lists only its 2026 free days. In 2026 they ran Jan 5–Feb 28, except Jan 19 and Feb 16 — check brookfieldzoo.org before you go.",
    ],
    calendar: { start: "2027-01-04", end: "2027-02-28", displayMode: "range", confidence: "estimated" },
  },

  {
    slug: "rosemont-skating-in-the-park",
    emoji: "⛸️",
    area: "Suburbs",
    name: "Skating in the Park — Chicago Wolves Ice Rink",
    season: "Winter",
    typicalTiming: "Late November through January 31, 2027",
    location: "Parkway Bank Park, 5501 Park Place, Rosemont",
    county: "Cook",
    sourceUrl: "https://rosemont.com/thepark/",
    lastVerified: "2026-12-13",
    blurb:
      "A free outdoor rink in Rosemont's entertainment district, surrounded by restaurants — skate, or just come to watch and see the lights.",
    verifyNotes: [
      "Admission is free; skate rental is $8. Hours change by day (for example 11 a.m.–9 p.m. on Dec 23) — check Rosemont's schedule. Reachable on the CTA Blue Line; parking is free with validation.",
    ],
    freeFor: "Everyone",
    calendar: { start: "2026-11-21", end: "2027-01-31", displayMode: "range", confidence: "confirmed" },
  },
  {
    slug: "city-of-chicago-christmas-tree",
    emoji: "🌲",
    area: "Chicago",
    name: "City of Chicago Christmas Tree",
    season: "Winter",
    typicalTiming: "Lit Nov 20, 2026 through Sunday, Jan 10, 2027",
    location: "Millennium Park, near Michigan Ave. & Washington St., Chicago",
    county: "Cook",
    sourceUrl: "https://do312.com/events/2026/11/20/city-of-chicago-christmas-tree-lighting-ceremony-tickets",
    lastVerified: "2026-12-17",
    blurb:
      "The city's official 50-foot tree, donated this year by a Campton Hills family. Free to see any day — go after dark, then walk over to the Bean and the Christkindlmarket at Daley Plaza.",
    freeFor: "Everyone",
    calendar: { start: "2026-11-20", end: "2027-01-10", displayMode: "range", confidence: "confirmed" },
  },
  {
    slug: "winterland-gallagher-way",
    emoji: "🎅",
    area: "Chicago",
    name: "Winterland at Gallagher Way — Santa's Workshop & Christkindlmarket Wrigleyville",
    season: "Winter",
    typicalTiming: "Through Dec 31, 2026 (closed Christmas Day)",
    location: "Gallagher Way, next to Wrigley Field, Chicago",
    county: "Cook",
    sourceUrl: "https://www.mlb.com/cubs/tickets/winterland",
    lastVerified: "2026-12-17",
    blurb:
      "Free to walk in — no tickets needed. Visit Santa's Workshop for free (bring your own camera, or buy photos there), browse the Wrigleyville Christkindlmarket and see the lights. Only skating costs extra.",
    verifyNotes: [
      "Hours vary by day and New Year's Eve closes early — check the Cubs' Winterland page before you go. Red Line to Addison.",
    ],
    freeFor: "Everyone",
    calendar: { start: "2026-12-06", end: "2026-12-31", displayMode: "range", confidence: "confirmed" },
  },
  {
    slug: "millennium-park-holiday-sing-along",
    emoji: "🎶",
    area: "Chicago",
    name: "Millennium Park Holiday Sing-Along",
    season: "Winter",
    typicalTiming: "Fridays Dec 4, 11 and 18, 2026 at 6 p.m.",
    location: "Cloud Gate (the Bean), Millennium Park, Chicago",
    county: "Cook",
    sourceUrl: "https://news.wttw.com/node/55406",
    lastVerified: "2026-12-17",
    blurb:
      "Sing holiday songs at the Bean with a local choir. Songbooks are handed out and ASL interpretation is provided. Dress warmly — it's outdoors.",
    hours: "6 p.m.",
    freeFor: "Everyone",
    calendar: onDates(["2026-12-04", "2026-12-11", "2026-12-18"]),
  },
  {
    slug: "cta-holiday-train",
    emoji: "🚆",
    area: "Chicago & suburbs",
    name: "CTA Holiday Train & Bus",
    season: "Winter",
    typicalTiming: "Late November to Dec 22, 2026, on a different line each day",
    location: "CTA 'L' lines and bus routes, Chicago and nearby suburbs",
    county: "Cook",
    sourceUrl: "https://www.nbcchicago.com/news/local/cta-holiday-train-bus-schedule-routes-2026/4018322/",
    lastVerified: "2026-12-17",
    blurb:
      "A train covered in lights, with Santa riding an open flatcar, running as part of regular service — just pay your usual fare (Reduced Fare and Ride Free cards work as normal). Watching from the platform costs nothing.",
    verifyNotes: [
      "Exact times for each line are on transitchicago.com/holidayfleet. The Holiday Bus runs through Mon, Dec 21 (#34 South Michigan that day).",
    ],
    dateNotes: {
      "2026-12-15": "Red Line",
      "2026-12-16": "Purple Line",
      "2026-12-17": "Red Line",
      "2026-12-18": "Purple Line",
      "2026-12-19": "Red & Purple lines",
      "2026-12-21": "Holiday Bus, #34 South Michigan",
      "2026-12-22": "Yellow Line, last day",
    },
    calendar: onDates(["2026-12-15", "2026-12-16", "2026-12-17", "2026-12-18", "2026-12-19", "2026-12-21", "2026-12-22"]),
  },
  {
    slug: "renegade-craft-fair-holiday",
    emoji: "🛍️",
    area: "Chicago",
    name: "Renegade Craft Fair — Holiday Market",
    season: "Winter",
    typicalTiming: "Dec 18–20, 2026: Friday night market 5–8 p.m., Saturday and Sunday 11 a.m.–5 p.m.",
    location: "Bridgeport Art Center, 1200 W. 35th St., Chicago",
    county: "Cook",
    sourceUrl: "https://www.renegadecraft.com/event/chicago-winter/",
    lastVerified: "2026-12-17",
    blurb:
      "Hundreds of local makers selling handmade gifts, indoors, with food and drink. Good for last-minute shopping without the mall crowds.",
    verifyNotes: ["Entry is free with a $5 suggested donation, paid by QR code at the door. #35 bus stops nearby."],
    dateNotes: {
      "2026-12-18": "Night market 5–8 p.m.",
      "2026-12-19": "11 a.m.–5 p.m.",
      "2026-12-20": "11 a.m.–5 p.m.",
    },
    calendar: { start: "2026-12-18", end: "2026-12-20", displayMode: "range", confidence: "confirmed" },
  },
  {
    slug: "navy-pier-winter-fireworks",
    emoji: "🎆",
    area: "Chicago",
    name: "Navy Pier Winter Fireworks",
    season: "Winter",
    typicalTiming: "Saturdays at 8 p.m., Nov 21 – Dec 26, 2026, plus a midnight show on New Year's Eve",
    location: "Navy Pier, 600 E. Grand Ave., Chicago",
    county: "Cook",
    sourceUrl: "https://www.choosechicago.com/event/winter-fireworks-at-navy-pier/2026-12-26/",
    lastVerified: "2026-12-23",
    blurb:
      "A free 10-minute fireworks show over the lake with the skyline behind it. Walk out toward the end of the pier for the best view, or watch warm from inside the Crystal Gardens windows.",
    verifyNotes: ["Shows can be cancelled for wind or weather — check navypier.org that evening."],
    freeFor: "Everyone",
    dateNotes: { "2026-12-31": "New Year's Eve, midnight" },
    hours: "8 p.m.",
    calendar: onDates(["2026-11-21", "2026-11-28", "2026-12-05", "2026-12-12", "2026-12-19", "2026-12-26", "2026-12-31"]),
  },
  {
    slug: "art-on-the-mart-nutcracker",
    emoji: "🩰",
    area: "Chicago",
    name: "Art on the Mart — The Nutcracker",
    season: "Winter",
    typicalTiming: "Thursday–Sunday evenings, Nov 19 – Dec 27, 2026 (about 30 minutes a night)",
    location: "Chicago Riverwalk between Wells and Franklin (projected on the Merchandise Mart)",
    county: "Cook",
    sourceUrl: "https://artonthemart.com/news/2026-projection-calendar",
    lastVerified: "2026-12-23",
    blurb:
      "The Joffrey Ballet's Nutcracker projected across the huge front of the Merchandise Mart after dark. Free, outdoors, about half an hour — watch from the Riverwalk.",
    verifyNotes: ["Start time depends on sunset, and Christmas Eve/Day shows aren't guaranteed — check artonthemart.com before going."],
    freeFor: "Everyone",
    calendar: { start: "2026-11-19", end: "2026-12-27", weekdays: [4, 5, 6, 0], displayMode: "weekly", confidence: "confirmed" },
  },
  {
    slug: "wicker-park-indoor-farmers-market",
    emoji: "🥕",
    area: "Chicago",
    name: "Wicker Park Indoor Farmers Market",
    season: "Winter",
    typicalTiming: "Select Sundays through winter, 10 a.m.–2 p.m. (December: 6, 13, 20, 27)",
    location: "Royal Palms Shuffleboard Club, 1750 N. Milwaukee Ave., Chicago",
    county: "Cook",
    sourceUrl: "https://www.choosechicago.com/event/series/wicker-parks-indoor-farmers-market/",
    lastVerified: "2026-12-17",
    blurb:
      "About 20 local vendors — produce, meat, baked goods, tamales and flowers — indoors and warm. Free to walk around.",
    verifyNotes: ["January–March dates are announced as the season goes; check before going."],
    hours: "10 a.m.–2 p.m.",
    freeFor: "Everyone",
    calendar: onDates(["2026-12-06", "2026-12-13", "2026-12-20", "2026-12-27"]),
  },

  // ---------- Winter museum free days (Illinois residents) ----------
  // Every date below was read off the institution's own page on 2026-12-12,
  // except the Nature Museum, Obama Presidential Center and Art Institute
  // evening dates, which come from Choose Chicago's list (the museums' own
  // pages wouldn't load) — those carry a note saying so.
  {
    slug: "field-museum-free-wednesdays",
    emoji: "🦖",
    area: "Chicago",
    name: "Field Museum — Free Wednesdays",
    season: "Winter",
    typicalTiming: "Every Wednesday for Illinois residents (listed through April 28, 2027)",
    location: "Field Museum, 1400 S. DuSable Lake Shore Dr., Chicago",
    county: "Cook",
    sourceUrl: "https://www.fieldmuseum.org/our-events/free-wednesdays",
    lastVerified: "2026-12-12",
    blurb:
      "Free basic admission every Wednesday — SUE the T. rex, the Egypt tomb and the halls of animals. Wednesdays are usually calmer than weekends.",
    verifyNotes: ["Bring an Illinois driver's license or state ID. Special exhibits and 3D movies cost extra."],
    hours: "9 a.m.–5 p.m.",
    freeFor: "Illinois residents",
    reserveAhead: true,
    calendar: { start: "2026-12-16", end: "2027-04-28", weekdays: [3], displayMode: "weekly", confidence: "confirmed" },
  },
  {
    slug: "shedd-aquarium-illinois-free-days",
    emoji: "🐠",
    area: "Chicago",
    name: "Shedd Aquarium — Illinois Resident Free Days",
    season: "Winter",
    typicalTiming: "Select days in January and February, plus Tuesday free evenings",
    location: "Shedd Aquarium, 1200 S. DuSable Lake Shore Dr., Chicago",
    county: "Cook",
    sourceUrl: "https://www.sheddaquarium.org/plan-a-visit/Illinois-Resident-Free-Days",
    lastVerified: "2026-12-12",
    blurb:
      "Free entry to the whole aquarium, including the penguins and the Caribbean Reef. Most free days are 9 a.m.–5 p.m.; several Tuesdays stay open until 9 p.m.",
    verifyNotes: [
      "Booking online adds a $5 fee per order; booking by phone at 312-939-2438 (9 a.m.–4 p.m.) is free. Dec 15 is an evening-only free night, 5–9 p.m.",
    ],
    freeFor: "Illinois residents",
    reserveAhead: true,
    dateNotes: {
      "2026-12-15": "Evening only, 5–9 p.m.",
      "2027-01-05": "9 a.m.–9 p.m.",
      "2027-01-12": "9 a.m.–9 p.m.",
      "2027-01-18": "9 a.m.–9 p.m.",
      "2027-01-19": "9 a.m.–9 p.m.",
      "2027-01-26": "9 a.m.–9 p.m.",
      "2027-02-02": "9 a.m.–9 p.m.",
    },
    calendar: onDates([
      "2026-12-15",
      ...days(2027, 1, [[4, 8], [11, 19], [26, 28]]),
      ...days(2027, 2, [[2, 4], 11]),
    ]),
  },
  {
    slug: "griffin-msi-illinois-free-days",
    emoji: "🚂",
    area: "Chicago",
    name: "Griffin Museum of Science and Industry — Free Days",
    season: "Winter",
    typicalTiming: "Most weekdays from mid-January through February",
    location: "Griffin Museum of Science and Industry, 5700 S. DuSable Lake Shore Dr., Chicago",
    county: "Cook",
    sourceUrl: "https://www.griffinmsi.org/zipcode-validation",
    lastVerified: "2026-12-12",
    blurb:
      "Free general admission to the coal mine, the U-505 submarine and the giant train layout. It's a big building with a lot of walking, so plan on seeing one or two areas, not all of it.",
    verifyNotes: ["Enter your ZIP code on the museum's page and bring proof of residency. Giant Dome Theater films cost extra."],
    freeFor: "Illinois residents",
    reserveAhead: true,
    calendar: onDates([
      ...days(2027, 1, [[11, 13], [24, 27], 31]),
      ...days(2027, 2, [[1, 4], [8, 11], [16, 18], [22, 25]]),
    ]),
  },
  {
    slug: "chicago-history-museum-free-days",
    emoji: "🏛️",
    area: "Chicago",
    name: "Chicago History Museum — Free Days",
    season: "Winter",
    typicalTiming: "Late January, and Tuesday–Friday most of February (including MLK Day and Presidents' Day)",
    location: "Chicago History Museum, 1601 N. Clark St., Chicago",
    county: "Cook",
    sourceUrl: "https://www.chicagohistory.org/visit/",
    lastVerified: "2026-12-12",
    blurb:
      "A museum about the city itself — the Great Fire of 1871, the 1893 World's Fair and Chicago neighborhoods. Smaller than the lakefront museums, so it's a good pick if you want a free day without miles of walking.",
    hours: "9:30 a.m.–4:30 p.m.",
    freeFor: "Illinois residents",
    calendar: onDates([
      "2026-12-16",
      ...days(2027, 1, [[18, 22], [26, 29]]),
      ...days(2027, 2, [[2, 5], [9, 12], [15, 19], [23, 27]]),
    ]),
  },
  {
    slug: "adler-planetarium-illinois-free-days",
    emoji: "🔭",
    area: "Chicago",
    name: "Adler Planetarium — Illinois Resident Free Days",
    season: "Winter",
    typicalTiming: "A few select days each month",
    location: "Adler Planetarium, 1300 S. DuSable Lake Shore Dr., Chicago",
    county: "Cook",
    sourceUrl: "https://www.adlerplanetarium.org/tickets/",
    lastVerified: "2026-12-12",
    blurb:
      "Free museum entry to the exhibits on space and the history of astronomy, with one of the best skyline views in the city from the lakefront out front.",
    verifyNotes: ["Free tickets are booked online in advance. Sky shows are not included — add them on at checkout if you want one."],
    freeFor: "Illinois residents",
    reserveAhead: true,
    calendar: onDates([...days(2027, 1, [6, 8, 12, 14, 26]), ...days(2027, 2, [[1, 5], 8, 22])]),
  },
  {
    slug: "art-institute-free-hours",
    emoji: "🎨",
    area: "Chicago",
    name: "Art Institute of Chicago — Free Hours",
    season: "Winter",
    typicalTiming: "Weekdays in early December, then the third Thursday of each month, 5–8 p.m.",
    location: "Art Institute of Chicago, 111 S. Michigan Ave., Chicago",
    county: "Cook",
    sourceUrl: "https://www.artic.edu/visit/free-admission",
    lastVerified: "2026-12-12",
    blurb:
      "Free entry to one of the world's great art museums — the Impressionists, Nighthawks, American Gothic.",
    verifyNotes: [
      "Reserve free tickets online; residency is checked by the ZIP code on your billing address. The museum is usually closed Tuesdays. January and February dates are from Choose Chicago's list.",
    ],
    freeFor: "Illinois residents",
    reserveAhead: true,
    dateNotes: {
      "2026-12-14": "11 a.m.–5 p.m.",
      "2026-12-16": "11 a.m.–5 p.m.",
      "2026-12-17": "11 a.m.–8 p.m.",
      "2026-12-18": "11 a.m.–5 p.m.",
      "2027-01-21": "Evening only, 5–8 p.m.",
      "2027-02-18": "Evening only, 5–8 p.m.",
    },
    calendar: onDates(["2026-12-14", "2026-12-16", "2026-12-17", "2026-12-18", "2027-01-21", "2027-02-18"]),
  },
  {
    slug: "chicago-botanic-garden-free-days",
    emoji: "🌿",
    area: "Suburbs",
    name: "Chicago Botanic Garden — Free Admission Days",
    season: "Winter",
    typicalTiming: "About a week in early January and early February, plus MLK Day and Presidents' Day",
    location: "Chicago Botanic Garden, 1000 Lake Cook Rd., Glencoe",
    county: "Cook",
    sourceUrl: "https://www.chicagobotanic.org/visit/free-admission-opportunities",
    lastVerified: "2026-12-12",
    blurb:
      "Free admission to the greenhouses — warm, green and in bloom in the middle of winter — plus the snowy outdoor gardens if you're up for it. The easiest big free day for the north suburbs.",
    verifyNotes: ["Free tickets must be booked ahead (up to two months out). Parking is not free on free days."],
    freeFor: "Illinois residents",
    reserveAhead: true,
    calendar: onDates([...days(2027, 1, [[4, 10], 18, 31]), ...days(2027, 2, [[1, 5], 15])]),
  },
  {
    slug: "nature-museum-free-days",
    emoji: "🦋",
    area: "Chicago",
    name: "Peggy Notebaert Nature Museum — Free Days",
    season: "Winter",
    typicalTiming: "A few days in January and two weeks in February",
    location: "Peggy Notebaert Nature Museum, 2430 N. Cannon Dr., Chicago",
    county: "Cook",
    sourceUrl: "https://www.choosechicago.com/articles/museums-art/free-museum-days-in-chicago/",
    lastVerified: "2026-12-12",
    blurb:
      "A small, easy-to-walk nature museum in Lincoln Park. The warm butterfly room is the highlight on a gray winter day.",
    verifyNotes: [
      "Dates are from Choose Chicago's list — the museum's own site wouldn't load when we checked. A $10 household donation is suggested, and the Butterfly Haven is a $5 add-on.",
    ],
    freeFor: "Illinois residents",
    reserveAhead: true,
    calendar: onDates([...days(2027, 1, [[11, 13]]), ...days(2027, 2, [[1, 5], [8, 11]])]),
  },
  {
    slug: "american-writers-museum-free-sundays",
    emoji: "📚",
    area: "Chicago",
    name: "American Writers Museum — Free Third Sunday",
    season: "Winter",
    typicalTiming: "Third Sunday of every month",
    location: "American Writers Museum, 180 N. Michigan Ave., Chicago",
    county: "Cook",
    sourceUrl: "https://americanwritersmuseum.org/chicago-museum-free-days/",
    lastVerified: "2026-12-12",
    blurb:
      "A compact one-floor museum about American authors — easy to see in an hour or two, and free for everyone (not just Illinois residents) once a month.",
    hours: "10 a.m.–5 p.m.",
    freeFor: "Everyone",
    calendar: onDates(["2026-12-20", "2027-01-17", "2027-02-21"]),
  },
  {
    slug: "dame-myra-hess-concerts",
    emoji: "🎻",
    area: "Chicago",
    name: "Dame Myra Hess Memorial Concerts",
    season: "Winter",
    typicalTiming: "Wednesdays at lunchtime",
    location: "Seventeenth Church of Christ, Scientist, 55 E. Wacker Dr., Chicago",
    county: "Cook",
    sourceUrl: "https://classicalmusicchicago.org/",
    lastVerified: "2026-12-12",
    blurb:
      "Free live classical chamber music in the Loop on a weekday afternoon — a long-running Chicago tradition. Come early for a good seat.",
    verifyNotes: ["Check the start time on the concert's page — the listing we found gives the dates but not the time."],
    freeFor: "Everyone",
    calendar: onDates(["2027-01-06", "2027-01-13", "2027-01-20"]),
  },

  // ---------- Spring ----------
  {
    slug: "lincoln-park-conservatory-spring-show",
    emoji: "🌷",
    area: "Chicago",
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
    emoji: "🇺🇸",
    area: "Suburbs",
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
    emoji: "🎸",
    area: "Suburbs",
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
    emoji: "🎶",
    area: "Suburbs",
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
    emoji: "🎺",
    area: "Suburbs",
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
    emoji: "📖",
    area: "Suburbs",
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
    emoji: "🎷",
    area: "Suburbs",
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
    emoji: "🎆",
    area: "Suburbs",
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
    emoji: "🍂",
    area: "Suburbs",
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
    emoji: "🎃",
    area: "Suburbs",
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
    emoji: "🌾",
    area: "Suburbs",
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
