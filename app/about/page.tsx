import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";

const DESCRIPTION =
  "What Active Chicagoland is, how listings get verified, and how to reach us with a correction or a program to add.";

export const metadata = {
  title: "About",
  description: DESCRIPTION,
  alternates: { canonical: "/about" },
  openGraph: { title: "About | Active Chicagoland", description: DESCRIPTION },
};

export default function AboutPage() {
  return (
    <main className="mx-auto w-full max-w-2xl flex-1 px-4 py-8 sm:px-6 sm:py-12">
      <Breadcrumbs crumbs={[{ name: "Home", path: "/" }, { name: "About", path: "/about" }]} />

      <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
        About Active Chicagoland
      </h1>

      <p className="mt-6 text-lg leading-relaxed text-ink">
        Active Chicagoland is a free directory of things to do for active adults 50+ across
        Chicago and its seven surrounding counties — Cook, DuPage, Will, Lake, Kane, McHenry,
        and Kendall. Browse the{" "}
        <Link href="/directory" className="text-flag-blue-ink underline">
          full directory
        </Link>
        , every{" "}
        <Link href="/senior-activity-centers-chicagoland" className="text-flag-blue-ink underline">
          senior activity center
        </Link>{" "}
        by county, or{" "}
        <Link href="/areas" className="text-flag-blue-ink underline">
          your own city
        </Link>{" "}
        — park district programs, senior center events, library classes, day trips, fitness,
        card games, and more, organized by county, city, and activity.
      </p>

      <p className="mt-4 text-lg leading-relaxed text-ink">
        There&apos;s no cost to be listed, no pay-to-play placement, and no ads inside the
        listings themselves.
      </p>

      <h2 className="mt-10 text-xl font-extrabold tracking-tight text-ink">
        Who runs this site
      </h2>
      <p className="mt-3 text-lg leading-relaxed text-ink">
        Active Chicagoland is an independent project, built and maintained by a small team based
        in the Chicago area. It isn&apos;t run by a park district, library system, or senior
        center network — it&apos;s a single directory that pulls together what those
        organizations already publish separately, so you don&apos;t have to check a dozen
        different websites to find a Tuesday-morning tai chi class.
      </p>

      <h2 className="mt-10 text-xl font-extrabold tracking-tight text-ink">
        How listings are found
      </h2>
      <p className="mt-3 text-lg leading-relaxed text-ink">
        We start with the organizations that actually run senior programming in Chicagoland —
        park districts, library systems, township senior services, museums, and community
        centers — and work through their own published calendars and program guides county by
        county. A listing only gets added once we can point to that organization&apos;s own
        page describing it.
      </p>

      <h2 className="mt-10 text-xl font-extrabold tracking-tight text-ink">
        How listings are verified and dated
      </h2>
      <p className="mt-3 text-lg leading-relaxed text-ink">
        Every listing is built from that organization&apos;s own published information — never
        guessed or inferred. If a detail like an address, phone number, or schedule isn&apos;t
        publicly stated, we leave it blank rather than fill it in with a best guess. Each
        listing page shows a &quot;Verified [date]&quot; line marking when we last confirmed the
        facts against the source, and we periodically re-check listings so that date stays
        meaningful rather than frozen at launch.
      </p>
      <p className="mt-4 text-lg leading-relaxed text-ink">
        Programs change — schedules shift seasonally, fees change, staff change. If something on
        our site is out of date, telling us is the fastest way to get it fixed.
      </p>

      <h2 className="mt-10 text-xl font-extrabold tracking-tight text-ink">Contact</h2>
      <p className="mt-3 text-lg leading-relaxed text-ink">
        Spot an error, run a program we should add, or want to link back to us? Email{" "}
        <a href="mailto:info@chicagoactiveseniors.com" className="text-flag-blue-ink underline">
          info@chicagoactiveseniors.com
        </a>
        .
      </p>

      <p className="mt-10 border-t border-flag-blue-tint-2 pt-6 text-base">
        <Link href="/guides" className="font-semibold text-flag-blue-ink no-underline hover:underline">
          ← Browse all guides
        </Link>
      </p>
    </main>
  );
}
