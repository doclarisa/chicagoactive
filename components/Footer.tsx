import Link from "next/link";
import FlagMotif from "./FlagMotif";

export default function Footer() {
  return (
    <footer className="mt-auto bg-white print:hidden">
      <FlagMotif className="mx-auto max-w-5xl px-4 pt-3 sm:px-6" />
      <div className="mx-auto max-w-5xl px-4 py-6 text-sm text-ink-muted sm:px-6">
        <p>
          Active Chicagoland — free things to do for active adults 50+ in the Chicago area. —{" "}
          <Link href="/about" className="text-flag-blue-ink underline">
            About &amp; contact
          </Link>
        </p>
        <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
          <Link href="/guides" className="text-flag-blue-ink underline">
            All guides
          </Link>
          <Link href="/guides/free-events-calendar-chicagoland" className="text-flag-blue-ink underline">
            Free events calendar
          </Link>
          <Link href="/guides/senior-transportation-chicago" className="text-flag-blue-ink underline">
            Senior transportation
          </Link>
        </p>
        <p className="mt-2">
          Looking for senior care?{" "}
          <a href="https://chicagocareforseniors.com/" className="text-flag-blue-ink underline">
            See Chicago Care for Seniors
          </a>
          , our directory of assisted living, memory care, and supportive living communities.
        </p>
      </div>
    </footer>
  );
}
