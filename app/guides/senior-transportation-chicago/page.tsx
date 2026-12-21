import type { Metadata } from "next";
import Link from "next/link";
import { type FaqItem } from "@/lib/schema";
import Breadcrumbs from "@/components/Breadcrumbs";
import PageFaq from "@/components/PageFaq";

// Every fact below was checked against the agency's own site on Dec 15, 2026
// (NITA, Pace, Illinois Department on Aging) unless a line says otherwise.
// Fares and rules change -- recheck the sources in SOURCES before editing.
const TITLE = "Free & Low-Cost Rides for Seniors in Chicago & Suburbs";
const DESCRIPTION =
  "Who rides CTA, Pace and Metra free, who pays half fare, and how to book Dial-a-Ride, taxi, Uber and volunteer rides in Chicagoland.";
const LAST_CHECKED = "December 15, 2026";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/guides/senior-transportation-chicago" },
  openGraph: { title: TITLE, description: DESCRIPTION, type: "article" },
  robots: { index: true, follow: true },
};

const OPTIONS = [
  {
    emoji: "🎟️",
    name: "Ride Free permit",
    who: "65+ (or living with a disability) and enrolled in the state's Benefit Access Program, which has an income limit",
    what: "Free rides on CTA buses and trains, Pace buses and Metra trains",
    how: "Apply for the Benefit Access Program first (online, or call 1-800-252-8966), then apply for the permit",
  },
  {
    emoji: "💳",
    name: "Reduced Fare permit",
    who: "Everyone 65+ who doesn't qualify for Ride Free, plus anyone with a Medicare card",
    what: "About half the regular fare on CTA, Pace and Metra",
    how: "Apply online, at a registration site, or call (312) 913-3110 to get a paper application",
  },
  {
    emoji: "🚐",
    name: "Pace Dial-a-Ride",
    who: "Varies by town -- many are for residents 60+, some are open to everyone",
    what: "Door-to-door minibus rides inside a township or county, booked a day or more ahead, often for a few dollars",
    how: "Find your township's program on Pace's Dial-a-Ride pages and call to register",
  },
  {
    emoji: "♿",
    name: "ADA paratransit (Pace)",
    who: "People whose disability keeps them from using regular buses and trains some or all of the time -- age alone doesn't qualify",
    what: "Shared door-to-door rides anywhere regular transit runs, $3.25 a trip",
    how: "Apply for ADA certification through NITA Mobility Services, (312) 663-4357",
  },
  {
    emoji: "🚕",
    name: "Taxi and rideshare (TAP and RAP)",
    who: "ADA-paratransit-certified riders",
    what: "Same-day taxi rides in Chicago (TAP) or Uber/UZURV rides (RAP); you pay $3.25 and Pace covers up to $30 of the trip",
    how: "Enroll at PaceBus.com/TAP once you're ADA certified",
  },
  {
    emoji: "🤝",
    name: "Volunteer drivers",
    who: "Usually 60+, within a nonprofit's service area",
    what: "A screened volunteer drives you in their own car, mostly to medical appointments and errands",
    how: "Call the nonprofit for your area (examples below); book early, drivers fill up",
  },
];

const FAQS: FaqItem[] = [
  {
    question: "Can seniors ride the bus for free in Chicago?",
    answer:
      "Not automatically. Free rides (the Ride Free permit) are for people 65+ or living with a disability who are enrolled in the Illinois Department on Aging's Benefit Access Program, which has an income limit. Everyone else 65 and older can get a Reduced Fare permit and pay about half the regular fare.",
  },
  {
    question: "How can seniors get rides to medical appointments?",
    answer:
      "It depends on the need. If a disability affects your ability to use regular buses and trains, ADA paratransit covers any trip for $3.25 once you're certified through NITA Mobility Services. If you don't qualify for that, your township's Dial-a-Ride usually covers medical trips within its service area. For a free, door-to-door option specifically for appointments, a volunteer driver program -- like Connections to Care in the northwest suburbs or Senior Services Associates in McHenry and Kane counties -- is often the best fit, though drivers book up fast.",
  },
  {
    question: "Can I get a reduced fare before I turn 65?",
    answer:
      "Yes, if you have a Medicare card. Medicare cardholders qualify for the Reduced Fare permit at any age; if you're under 65 without a disability you'll need to show proof of current Medicare eligibility when you apply.",
  },
  {
    question: "What happened to the RTA? My permit says RTA.",
    answer:
      "In 2026 the Regional Transportation Authority (RTA) was replaced by the Northern Illinois Transit Authority (NITA). The Ride Free, Reduced Fare and ADA paratransit programs carried over unchanged, so a valid RTA permit still works. The customer service number is the same: (312) 913-3110.",
  },
  {
    question: "How do I get a ride if I live in the suburbs and there's no bus near me?",
    answer:
      "Start with your township. Most suburban townships run (or partner with Pace on) a Dial-a-Ride service: a small bus with a lift that picks you up at home if you book ahead, usually a day or more in advance. Fares are low, often a suggested donation of a few dollars, and many programs are just for residents 60 and older.",
  },
  {
    question: "Is paratransit just for seniors?",
    answer:
      "No. ADA paratransit is based on disability, not age: you qualify if a disability keeps you from using regular buses or trains for some or all trips. Many older adults do qualify, but you have to go through NITA's certification process first.",
  },
];

const SOURCES = [
  {
    label: "NITA: Discounted Fare and Ride Free Programs",
    url: "https://nita.illinois.gov/riders/free-and-reduced-fare-programs",
  },
  {
    label: "Illinois Department on Aging: Benefit Access Program",
    url: "https://ilaging.illinois.gov/benefitsaccess.html",
  },
  { label: "Pace: Dial-a-Ride programs", url: "https://pacebus.com/dar" },
  { label: "Pace: Paratransit", url: "https://pacebus.com/paratransit" },
  { label: "Pace: Taxi Access Program (TAP)", url: "https://pacebus.com/TAP" },
  {
    label: "NITA: Accessible transit (ADA paratransit, TAP, RAP)",
    url: "https://nita.illinois.gov/riders/accessible-transit",
  },
];

const DIAL_A_RIDE_PAGES = [
  {
    label: "Cook County (13 programs plus a Chicago taxi program)",
    url: "https://pacebus.com/dial-ride-services-cook-county",
  },
  { label: "DuPage County (14 programs)", url: "https://pacebus.com/dial-ride-services-dupage-county" },
  { label: "Will County (4 programs)", url: "https://pacebus.com/dial-ride-services-will-county" },
  { label: "Lake, Kane and McHenry: see Pace's full Dial-a-Ride list", url: "https://pacebus.com/dar" },
];

export default function SeniorTransportationPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Guides", path: "/guides" },
    { name: "Senior Transportation", path: "/guides/senior-transportation-chicago" },
  ];

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-8 sm:px-6 sm:py-12">
      <Breadcrumbs crumbs={crumbs} />

      <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">{TITLE}</h1>

      <p className="mt-4 text-lg leading-relaxed text-ink">
        Giving up the car keys — or just not wanting to drive downtown — doesn&apos;t have to mean staying home.
        Chicagoland has six main ways for older adults to get around: two transit fare programs that cut the cost of
        every CTA, Pace and Metra ride, township Dial-a-Ride buses in the suburbs, door-to-door paratransit, subsidized
        taxis, and volunteer drivers. Here&apos;s who each one is for and how to sign up.
      </p>
      <p className="mt-3 text-base text-ink-muted">Checked against each agency&apos;s own site on {LAST_CHECKED}.</p>

      <section className="mt-10">
        <h2 className="text-2xl font-extrabold tracking-tight text-ink">The six options at a glance</h2>
        <div className="mt-6 flex flex-col gap-4">
          {OPTIONS.map((o) => (
            <div key={o.name} className="rounded-card bg-card p-5 shadow-sm ring-1 ring-black/5">
              <h3 className="text-xl font-bold text-ink">
                <span aria-hidden="true">{o.emoji}</span> {o.name}
              </h3>
              <dl className="mt-3 grid grid-cols-1 gap-2 text-lg text-ink sm:grid-cols-[7rem_1fr]">
                <dt className="font-semibold text-ink-muted">Who</dt>
                <dd>{o.who}</dd>
                <dt className="font-semibold text-ink-muted">What you get</dt>
                <dd>{o.what}</dd>
                <dt className="font-semibold text-ink-muted">How</dt>
                <dd>{o.how}</dd>
              </dl>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-extrabold tracking-tight text-ink">Free and half-price transit fares</h2>
        <p className="mt-3 text-lg leading-relaxed text-ink">
          If you&apos;re 65 or older, you should have one of these two permits — there&apos;s no reason to pay full
          fare. Both work on CTA buses and &apos;L&apos; trains, Pace buses and Metra trains.
        </p>
        <ul className="mt-4 flex flex-col gap-3 text-lg text-ink">
          <li>
            <strong>Ride Free</strong> is for people enrolled in the Illinois Department on Aging&apos;s{" "}
            <strong>Benefit Access Program</strong>, which is for residents 65+ (or 16+ with a disability) under an
            income limit. The same application also gets you a discount on your license plate renewal. The Benefit
            Access application is online only; if you need help, call the Senior HelpLine at{" "}
            <strong>1-800-252-8966</strong> (weekdays 8:30–5) or ask your township or senior center, many of which help
            people file.
          </li>
          <li>
            <strong>Reduced Fare</strong> is for everyone else 65+, people with a qualifying disability, and anyone with
            a Medicare card. Riders pay roughly half the full fare.
          </li>
        </ul>
        <p className="mt-4 text-lg leading-relaxed text-ink">
          <strong>How to apply:</strong> online through NITA&apos;s fare programs portal, in person at a registration
          site, or by calling <strong>(312) 913-3110</strong> to have an application mailed to you. In Chicago, the
          in-person sites include City Hall (121 N. LaSalle, Room 100) and the city&apos;s regional senior centers — the
          Southwest Center (6117 S. Kedzie), Southeast Center (1767 E. 79th St.) and Northeast (Levy) Center (2019 W.
          Lawrence).
        </p>
        <p className="mt-3 text-base text-ink-muted">
          Heads up: in 2026 the RTA was replaced by the Northern Illinois Transit Authority (NITA). The programs
          didn&apos;t change, and permits that say &quot;RTA&quot; still work.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-extrabold tracking-tight text-ink">
          In the suburbs: your township&apos;s Dial-a-Ride
        </h2>
        <p className="mt-3 text-lg leading-relaxed text-ink">
          Fixed bus routes thin out fast past the city limits, so most suburbs fill the gap with Dial-a-Ride: a small
          bus, usually with a wheelchair lift, that picks you up at home and takes you anywhere within the service area
          — the grocery store, the library, the senior center. Pace runs or funds dozens of these together with
          townships, villages and counties. Each sets its own rules:
        </p>
        <ul className="mt-4 flex flex-col gap-2 text-lg text-ink">
          <li>
            • <strong>Who can ride:</strong> often residents 60+ and adults with disabilities; a few are open to anyone
          </li>
          <li>
            • <strong>Booking:</strong> typically a day to a week ahead by phone
          </li>
          <li>
            • <strong>Cost:</strong> usually a few dollars a ride, sometimes a suggested donation
          </li>
          <li>
            • <strong>Registration:</strong> many ask you to sign up with the township before your first ride
          </li>
        </ul>
        <p className="mt-4 text-lg leading-relaxed text-ink">
          Find your township&apos;s program and phone number on Pace&apos;s county pages:
        </p>
        <ul className="mt-3 flex flex-col gap-2 text-lg">
          {DIAL_A_RIDE_PAGES.map((p) => (
            <li key={p.url}>
              <a href={p.url} className="font-semibold text-flag-blue-ink hover:underline" rel="noopener">
                {p.label} →
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-base text-ink-muted">
          Not sure which township you live in? Your township is often different from your village name — the township
          office or your village&apos;s senior services desk can tell you in one phone call.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-extrabold tracking-tight text-ink">
          Door-to-door rides: ADA paratransit, taxis and rideshare
        </h2>
        <p className="mt-3 text-lg leading-relaxed text-ink">
          If a disability makes regular buses and trains hard or impossible to use, you can apply for{" "}
          <strong>ADA paratransit</strong>. Pace runs it across the whole six-county region, including Chicago: a shared
          van that picks you up at your door, booked in advance, for <strong>$3.25 a ride</strong>. Eligibility is based
          on how your disability affects travel, not on age, and it starts with a certification through NITA Mobility
          Services at <strong>(312) 663-4357</strong>.
        </p>
        <p className="mt-3 text-lg leading-relaxed text-ink">
          Once you&apos;re certified, two programs let you skip the advance booking:
        </p>
        <ul className="mt-3 flex flex-col gap-3 text-lg text-ink">
          <li>
            <strong>Taxi Access Program (TAP):</strong> hail or call any Chicago taxi for a same-day trip that starts in
            the city. You pay $3.25; Pace covers up to $30 of the meter, and you pay anything above that. Enroll at{" "}
            <a
              href="https://pacebus.com/TAP"
              className="font-semibold text-flag-blue-ink hover:underline"
              rel="noopener"
            >
              PaceBus.com/TAP
            </a>
            .
          </li>
          <li>
            <strong>Rideshare Access Program (RAP):</strong> the same idea with Uber or UZURV. You can be in TAP or RAP,
            not both.
          </li>
        </ul>
        <p className="mt-3 text-base text-ink-muted">
          Since July 2026, riders can ask to raise their monthly TAP/RAP limit from 30 to 40 rides.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-extrabold tracking-tight text-ink">Volunteer driver programs</h2>
        <p className="mt-3 text-lg leading-relaxed text-ink">
          Where buses don&apos;t reach, local nonprofits match older adults with screened volunteers who drive them in
          their own cars — mostly to medical and dental appointments, sometimes to errands. Rides are free or low-cost,
          but drivers book up, so call as early as you can. A few examples:
        </p>
        <ul className="mt-4 flex flex-col gap-3 text-lg text-ink">
          <li>
            <strong>Connections to Care</strong> (northwest suburbs, based in Arlington Heights) — adults 60+ across 14
            suburbs, mainly for medical appointments
          </li>
          <li>
            <strong>Senior Services Associates</strong> (McHenry and Kane counties) — volunteer drivers for homebound
            adults 60+ to doctor visits and other appointments
          </li>
          <li>
            <strong>Norwood Seniors Network</strong> (Northwest Side of Chicago and nearby suburbs) — transportation
            along with meals and activities for older adults living independently
          </li>
        </ul>
        <p className="mt-4 text-base text-ink-muted">
          Elsewhere, ask your township office or senior center — they usually know which volunteer program covers your
          address.
        </p>
      </section>

      <section className="mt-10 rounded-card border-2 border-flag-blue-ink bg-white p-5">
        <h2 className="text-xl font-extrabold tracking-tight text-ink">Getting there is half the fun</h2>
        <p className="mt-2 text-lg leading-relaxed text-ink">
          Once you&apos;ve sorted out the ride, find somewhere to go: free museum days and events on our{" "}
          <Link
            href="/guides/free-events-calendar-chicagoland"
            className="font-semibold text-flag-blue-ink hover:underline"
          >
            free events calendar
          </Link>
          , or let someone else drive on a{" "}
          <Link
            href="/guides/senior-bus-trips-from-chicago"
            className="font-semibold text-flag-blue-ink hover:underline"
          >
            senior bus trip
          </Link>
          .
        </p>
      </section>

      <PageFaq items={FAQS} />

      <section className="mt-14 border-t border-flag-blue-tint-2 pt-6">
        <h2 className="text-lg font-bold text-ink">Sources</h2>
        <ul className="mt-3 flex flex-col gap-1 text-base">
          {SOURCES.map((s) => (
            <li key={s.url}>
              <a href={s.url} className="text-flag-blue-ink hover:underline" rel="noopener">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-base text-ink-muted">
          Fares, eligibility rules and phone numbers were checked on {LAST_CHECKED}. They change — confirm with the
          agency before you count on a ride.
        </p>
      </section>

      <p className="mt-8">
        <Link href="/directory" className="text-base font-semibold text-flag-blue-ink no-underline hover:underline">
          ← Back to the free directory
        </Link>
      </p>
    </main>
  );
}
