// Stage 2 Wave 2 — the activity tags that cleared the metro-wide 10+
// gate (see lib/activities.ts for the full 26-tag internal vocabulary).
// Phase 3 added languages (grew from 6 to 14 listings, clearing the gate);
// lifelong-learning (32) deliberately stays excluded — it's a routing hub
// (/classes-for-seniors) rather than a flat listing page, at any level.
// slug/h1 are the query-facing name; tag is the internal lib/activities.ts
// slug used to filter listings. "The tag is internal, the slug and H1 are
// the query" — e.g. congregate-meals stays internal, the page is
// senior-lunch-programs. intro is hand-written, proper-noun-first: it must
// open on a named program/venue/club/price, never a generic "Chicagoland
// has options" frame, even when — especially when — the underlying data
// is rich enough to support one.
import type { FaqItem } from "./schema";

export type ActivityPageDef = {
  slug: string;
  tag: string;
  h1: string;
  intro: string;
  // Hand-authored FAQs for an activity worth the extra research (mirrors
  // CityDef.extraFaqs) -- rendered ahead of the generic computed pair every
  // activity page gets. Reserved, not filled in by default.
  faqs?: FaqItem[];
};

export const ACTIVITY_PAGES: ActivityPageDef[] = [
  {
    slug: "senior-social-clubs",
    tag: "social-clubs",
    h1: "Senior Social Clubs in Chicagoland",
    intro:
      "Skokie Park District's Active Adults hub and Western Springs Senior Center's Friday mahjong crowd are two of the liveliest social scenes in the region, and dozens more park districts, libraries, and townships run their own standing clubs — from the Cary Canaries Glee Club to Chicago's 20 DFSS neighborhood centers.",
  },
  {
    slug: "fitness-classes-for-seniors",
    tag: "fitness-classes",
    h1: "Fitness Classes for Seniors in Chicagoland",
    intro:
      "Round Lake Area Park District's Senior Activities program runs chair yoga, Zumba Gold, and seated Strength and Stretch out of the Robert W. Rolek Community Center, and Skokie Park District's Active Adults hub adds Tai Chi Chih plus both Active Adult and Deep Water Aerobics at the pool — two of 87 fitness listings spanning every county.",
    faqs: [
      {
        question: "Are fitness classes for seniors in Chicagoland actually free?",
        answer:
          "Most are. The large majority of park district Active Adult and senior-center fitness classes are either free or included in a low annual membership (often $10-$35/year); some charge a small per-class or per-session drop-in fee instead. Each listing states its own cost.",
      },
      {
        question: "What kinds of fitness classes do senior centers and park districts typically run?",
        answer:
          "Chair yoga, Zumba Gold, tai chi, strength and balance classes, water aerobics, and general 'Active Adult' fitness are the most common. Several, like Skokie Park District's Active Adults hub, run multiple formats out of one facility.",
      },
      {
        question: "Do I need a SilverSneakers or Medicare fitness benefit to join?",
        answer:
          "No. Most classes on this page are open to anyone 50+ regardless of insurance, though some locations -- like the Lemont Park District's CORE Fitness & Aquatic Complex -- also happen to accept SilverSneakers and similar Medicare fitness benefits at no extra cost.",
      },
      {
        question: "Is there a minimum age to join a senior fitness class?",
        answer:
          "It varies by program, typically 50-62 -- check each listing's age eligibility, since several park districts set their own cutoff independent of Medicare's 65.",
      },
    ],
  },
  {
    slug: "senior-day-trips",
    tag: "day-trips",
    h1: "Day Trips for Seniors from Chicagoland",
    intro:
      "Bolingbrook Park District runs extended bus tours like a Smoky Mountains trip, and Crystal Lake's Grand Oaks Active Senior Center organizes fee-based outings to shows, concerts, and casinos — a sample of 73 senior day-trip programs departing from park districts, townships, and senior centers across the region.",
  },
  {
    slug: "senior-lunch-programs",
    tag: "congregate-meals",
    h1: "Senior Lunch Programs in Chicagoland",
    intro:
      "The Centre at North Park gives you a free first lunch as part of Franklin Park's weekday senior lunch program, and Evanston's Levy Senior Center serves a weekday congregate lunch for a suggested $5 donation — two of 65 senior lunch programs running on a suggested-donation or low-cost basis across the region.",
  },
  {
    slug: "card-games-for-seniors",
    tag: "cards-games",
    h1: "Card Games for Seniors in Chicagoland",
    intro:
      "Oak Lawn Park District's renovated Memorial Activity Center added a dedicated senior wing for bridge and pinochle in 2025, and Cary Park District runs a $5-ante Game Club covering Golf, No Sevens, Bunco, and UNO — a sample of 72 card and game programs, including pinochle (19 listings), mahjong (17), bridge (13), and canasta (11).",
  },
  {
    slug: "art-classes-for-seniors",
    tag: "art-classes",
    h1: "Art Classes for Seniors in Chicagoland",
    intro:
      "The Park District of Oak Park's Dole Center runs ceramics, stained glass, and weaving classes, and Cary Park District's senior hub adds its own art programming alongside a weekly Walking Club — a sample of 55 art programs, from drawing and painting to quilting and jewelry-making.",
  },
  {
    slug: "bingo-for-seniors",
    tag: "bingo",
    h1: "Bingo for Seniors in Chicagoland",
    intro:
      "Chicago Ridge Park District runs both a standard Senior Bingo night and a music-themed \"Music Bingo\" session as part of its Actively Aging series, and Zion Park District pairs Bingo and Lunch several times each summer — two of 49 bingo nights across the region, most free or under $5.",
  },
  {
    slug: "dance-classes-for-seniors",
    tag: "dance",
    h1: "Dance Classes for Seniors in Chicagoland",
    intro:
      "Arlington Heights Park District's Active Adult Program runs Zumba Gold and line dancing alongside Tai Chi and chair yoga, and Niles Senior Center's dance offerings sit inside a wider slate that also covers cooking and computer instruction — a sample of 42 dance programs, with line dancing the single most common style (10 of 42).",
  },
  {
    slug: "yoga-for-seniors",
    tag: "yoga",
    h1: "Yoga for Seniors in Chicagoland",
    intro:
      "Round Lake Area Park District runs chair yoga inside its Fluid Movement/Tai Chi block at the Robert W. Rolek Community Center, and Ridgeville Park District in Evanston runs a seated-friendly class entirely over Zoom for anyone who'd rather join from home — two of 44 yoga listings across the region.",
  },
  {
    slug: "computer-classes-for-seniors",
    tag: "computer-classes",
    h1: "Computer Classes for Seniors in Chicagoland",
    intro:
      "Plainfield Public Library runs a quarterly rotation of core technology classes plus one-off sessions on Google Suite and 3D printing, and Chicago's DFSS Regional Senior Centers build computer instruction into their standard program menu at all six regional sites — a sample of 30 computer-class listings.",
  },
  {
    slug: "walking-groups-for-seniors",
    tag: "walking-groups",
    h1: "Walking Groups for Seniors in Chicagoland",
    intro:
      "Cary Park District runs a dedicated Walking Club alongside its senior hub's weekly rotation, and Downers Grove Public Library pairs an outdoor walking book discussion with the Downers Grove Park District — two of 24 walking programs across the region, most free and drop-in.",
  },
  {
    slug: "book-clubs-for-seniors",
    tag: "book-clubs",
    h1: "Book Clubs for Seniors in Chicagoland",
    intro:
      "Downers Grove Public Library runs three distinct senior book groups — the daytime \"Real Reads\" nonfiction discussion, \"Celebrity Reads\" biography/memoir group, and an outdoor walking book discussion — and River Forest Public Library folds Film Lover Fridays and Coffee Monday into the same Adults & Seniors umbrella as its book programming, a sample of 43 book-club listings region-wide.",
  },
  {
    slug: "tai-chi-for-seniors",
    tag: "tai-chi",
    h1: "Tai Chi for Seniors in Chicagoland",
    intro:
      "Skokie Park District runs Tai Chi Chih at both beginning and continuing levels, and Schaumburg Township's Disability & Senior Services folds Chair Yoga and Chairobics into a full weekly slate alongside its tai chi offering — two of 19 tai chi listings across the region.",
  },
  {
    slug: "strength-training-for-seniors",
    tag: "strength-training",
    h1: "Strength Training for Seniors in Chicagoland",
    intro:
      "Summit Public Library runs a free weekly Senior Strength Training class over Zoom, led by certified instructor Leena Kalle in 45-minute sessions built around muscle tone, balance, and flexibility, and Skokie Park District runs its own Dynamic Strength & Balance class in person — two of 17 strength-training listings across the region.",
  },
  {
    slug: "tech-help-for-seniors",
    tag: "tech-help",
    h1: "Tech Help for Seniors in Chicagoland",
    intro:
      "Barrington Area Council on Aging runs a Senior Planet series from AARP covering smartphones and online safety, and Yorkville Public Library offers one-on-one Tech Help sessions specifically for seniors alongside its Computer Classes — two of 42 dedicated tech-help listings across the region, distinct from structured computer classes.",
    faqs: [
      {
        question: "What's the difference between tech help and a computer class?",
        answer:
          "Tech help is one-on-one, bring-your-own-device help with whatever you're stuck on -- email, a phone app, video calls with grandkids. A computer class is a scheduled group session following a set curriculum. Many libraries, like Yorkville Public Library, offer both separately.",
      },
      {
        question: "Do I need to bring my own device?",
        answer:
          "Usually, yes -- most tech-help sessions are built around helping you with your own phone, tablet, or laptop. A few locations lend devices (check each listing), but bringing your own means you'll remember the help once you're home.",
      },
      {
        question: "Is tech help for seniors free?",
        answer:
          "Nearly all of it. These are library- and township-run sessions, almost always free and open to residents and often non-residents too -- check each listing for any exceptions.",
      },
    ],
  },
  {
    slug: "pickleball-for-seniors",
    tag: "pickleball",
    h1: "Pickleball for Seniors in Chicagoland",
    intro:
      "Skokie Park District runs a genuinely senior-tied Women's 50+ Pickleball League with round-robin doubles play, and Northbrook Park District's Senior Center runs drop-in pickleball both indoors and outdoors alongside its card-game rotation — two of 56 pickleball listings across the region, most run as general-adult programming rather than age-restricted senior offerings.",
  },
  {
    slug: "water-aerobics-for-seniors",
    tag: "water-aerobics",
    h1: "Aqua & Water Aerobics for Seniors in Chicagoland",
    intro:
      "Homewood-Flossmoor Park District's Aqua Aerobics and Aqua Zumba classes at Lions Club Pool don't require any swim experience, and Mt. Prospect Park District's AquaFit includes a Low Intensity class built for arthritis — two of 24 water aerobics listings across the region, most run as general-adult classes rather than age-restricted senior programs.",
  },
  {
    slug: "swimming-for-seniors",
    tag: "swimming",
    h1: "Swimming for Seniors in Chicagoland",
    intro:
      "Wood Dale Park District's Dip & Dine pairs a private aquatics session at Beach Waterpark with brunch and transportation, and Chicago Park District runs a citywide Senior Swim for ages 60 and up — two of 14 swimming listings across the region, though most are general-adult lap-swim access rather than age-restricted programs.",
  },
  {
    slug: "choirs-and-music-for-seniors",
    tag: "music-chorus",
    h1: "Choirs & Music for Seniors in Chicagoland",
    intro:
      "Cary Park District runs the Cary Canaries Glee Club as part of its senior hub, and Antioch Township Senior Services folds a singing group into its walking-club-and-card-games lineup — two of 10 choir and music-group listings across the region.",
  },
  {
    slug: "language-classes-for-seniors",
    tag: "languages",
    h1: "Language Classes for Seniors in Chicagoland",
    intro:
      "Skokie Public Library's Mango Languages access covers 60+ languages for its Adult Learners program, and Indian Prairie Public Library in Darien pairs ESL instruction with citizenship preparation and genealogy research help — two of 14 language-learning listings across the region, most folded into a library's wider adult-services programs rather than run as standalone classes.",
  },
  // Exception to the 10+ metro gate (see file header): "cooking classes
  // chicago" gets ~990 searches/month, a top-3 term in the pilot keyword
  // list, which outweighs the thin listing count (5 at launch, 9 as of Dec 17, 2026). Compensate with a
  // fuller hand-written intro/FAQ rather than a bare card dump.
  {
    slug: "cooking-classes-for-seniors",
    tag: "cooking-classes",
    h1: "Cooking Classes for Seniors in Chicagoland",
    intro:
      "The Chopping Block's Lincoln Square school runs hands-on classes and multi-day boot camps alongside wine and cocktail sessions, and Marcel's Culinary Experience in Glen Ellyn pairs chef demonstrations with hands-on technique classes for every skill level — part of a small but established lineup of recreational cooking schools across the region, from Sur La Table's Michigan Avenue and Naperville locations to Whole Foods Market's own classroom in Lincoln Park.",
    faqs: [
      {
        question: "Are these cooking classes free?",
        answer:
          "No -- unlike most park-district and library programs on this site, these are paid classes run by cooking schools and retailers, typically $50-$150 per session. Several, like Lakeshore Sport & Fitness's water classes elsewhere on this site, offer a free first class, but cooking schools generally don't.",
      },
      {
        question: "Do I need experience to take a cooking class?",
        answer:
          "No. Every school listed here offers classes for beginners, and demonstration-style classes (where you watch and taste rather than cook yourself) are a good option if you'd rather not stand at a stove the whole time.",
      },
      {
        question: "Where are most senior-friendly cooking classes in Chicagoland?",
        answer:
          "Chicago (Lincoln Square, Lincoln Park, Lakeview, and Michigan Avenue) and the western suburbs (Glen Ellyn, Naperville, Lombard, and St. Charles) have the most options, with more in Bannockburn on the North Shore and in Schaumburg and Orland Park. Check each listing's registration link for the current class calendar.",
      },
    ],
  },
];

export function activityPageBySlug(slug: string): ActivityPageDef | undefined {
  return ACTIVITY_PAGES.find((a) => a.slug === slug);
}

// Reverse lookup — a Listing's `activities` field stores the internal tag
// (e.g. "tech-help"), not the public page slug ("tech-help-for-seniors").
export function activityPageByTag(tag: string): ActivityPageDef | undefined {
  return ACTIVITY_PAGES.find((a) => a.tag === tag);
}
