import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { articleSchema } from "@/lib/schema";
import Breadcrumbs from "@/components/Breadcrumbs";
import { BLOG_POSTS } from "@/lib/blog";

const POST = BLOG_POSTS.find((p) => p.slug === "indoor-winter-activities-chicagoland")!;

export const metadata: Metadata = {
  title: POST.title,
  description: POST.dek,
  alternates: { canonical: `/blog/${POST.slug}` },
  openGraph: {
    title: POST.title,
    description: POST.dek,
    type: "article",
    images: [POST.heroImage],
  },
  robots: { index: true, follow: true },
};

function formatDate(iso: string): string {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

function Ext({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="font-semibold text-flag-blue-ink underline"
    >
      {children}
    </a>
  );
}

function Photo({
  src,
  alt,
  width,
  height,
  priority = false,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  priority?: boolean;
}) {
  return (
    <figure className="mt-6 -mx-4 overflow-hidden rounded-card sm:-mx-6">
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        priority={priority}
        className="h-auto w-full object-cover"
        sizes="(min-width: 672px) 672px, 100vw"
      />
    </figure>
  );
}

const H2 = "mt-10 text-2xl font-extrabold tracking-tight text-ink";
const H3 = "mt-8 text-xl font-bold text-ink";
const P = "mt-4 text-lg leading-relaxed text-ink";
const UL = "mt-4 flex flex-col gap-2 text-lg text-ink";

export default function IndoorWinterActivitiesPost() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
    { name: POST.title, path: `/blog/${POST.slug}` },
  ];

  return (
    <main className="mx-auto w-full max-w-2xl flex-1 px-4 py-8 sm:px-6 sm:py-12">
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            articleSchema({
              headline: POST.title,
              description: POST.dek,
              path: `/blog/${POST.slug}`,
              datePublished: POST.publishedDate,
            }),
          ),
        }}
      />
      <Breadcrumbs crumbs={crumbs} />

      <article>
        <header className="mt-4">
          <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl">
            {POST.title}
          </h1>
          <p className="mt-3 flex items-center gap-2 text-sm font-semibold text-ink-muted">
            <time dateTime={POST.publishedDate}>{formatDate(POST.publishedDate)}</time>
            <span aria-hidden="true">·</span>
            <span>{POST.readingMinutes} min read</span>
            <span aria-hidden="true">·</span>
            <span>Active Chicagoland</span>
          </p>
        </header>

        <Photo
          src={POST.heroImage}
          alt="A group of smiling older adults in winter layers chatting together at a recreation center"
          width={1536}
          height={1024}
          priority
        />

        <p className="mt-6 text-xl leading-relaxed text-ink">
          Mall walking has its own full guide (linked below), but it&apos;s only one piece of a
          Chicagoland winter. Between December and March, a warm greenhouse, a library tech-help
          desk, and a card table at the senior center all do the same job: keep you out of your
          house and moving toward other people.
        </p>

        <h2 className={H2}>Walk It Off Indoors</h2>
        <p className={P}>
          Mall corridors, park district tracks, and the downtown Pedway all stay flat, heated, and
          open through the worst of the season.{" "}
          <Link
            href="/blog/indoor-mall-walking-chicagoland"
            className="font-semibold text-flag-blue-ink underline"
          >
            Read the full guide to indoor and mall walking →
          </Link>
        </p>

        <h2 className={H2}>Warm Up in a Greenhouse</h2>
        <p className={P}>
          Two conservatories keep their glass rooms at summer temperature all winter, and a
          Chicagoland botanic garden runs a standing senior discount day.
        </p>

        <Photo
          src="/blog/indoor-winter-activities-chicagoland-greenhouse.png"
          alt="A smiling older woman admiring red poinsettias inside a warm indoor greenhouse"
          width={1536}
          height={1024}
        />

        <h3 className={H3}>Garfield Park Conservatory (West Side)</h3>
        <p className={P}>
          Admission is free for Chicago residents (donations welcome, bring ID); non-residents pay
          $10 adults, $5 seniors 65+. Closed Monday and Tuesday; open Wednesday 10 a.m.–8 p.m. and
          Thursday–Sunday 10 a.m.–5 p.m. 300 N. Central Park Ave., Chicago ·{" "}
          <Ext href="https://garfieldconservatory.org/faq">garfieldconservatory.org</Ext>
        </p>

        <h3 className={H3}>Lincoln Park Conservatory (Lincoln Park)</h3>
        <p className={P}>
          General admission is free. The Chicago Park District lists it open Wednesday through
          Sunday, 10 a.m. to 5 p.m. Its winter flower show, &quot;Frosty and Bright,&quot; runs
          November 25, 2026 through January 10, 2027, and timed-entry reservations are recommended,
          especially during the show. 2391 N. Stockton Dr., Chicago ·{" "}
          <Ext href="https://www.chicagoparkdistrict.com/parks-facilities/lincoln-park-conservatory">
            chicagoparkdistrict.com
          </Ext>
        </p>

        <h3 className={H3}>Chicago Botanic Garden (Glencoe)</h3>
        <p className={P}>
          Our own directory has a dedicated listing for the Garden&apos;s Senior Tuesday discount
          with current pricing and hours.{" "}
          <Link
            href="/chicago-botanic-garden-senior-tuesdays"
            className="font-semibold text-flag-blue-ink underline"
          >
            See the full listing →
          </Link>
        </p>

        <h2 className={H2}>Keep Up a Routine</h2>
        <p className={P}>
          If your membership runs through SilverSneakers, Renew Active, or Silver&amp;Fit, several
          gyms near you likely already take it. Beyond that, park districts and senior centers run
          their own indoor fitness classes — chair yoga, strength training, warm-water aerobics —
          almost all of them free or close to it.
        </p>
        <ul className={UL}>
          <li>
            <Link
              href="/guides/medicare-fitness-gyms"
              className="font-semibold text-flag-blue-ink underline"
            >
              Chicagoland gyms that take your Medicare fitness benefit →
            </Link>
          </li>
          <li>
            <Link
              href="/activities/fitness-classes-for-seniors"
              className="font-semibold text-flag-blue-ink underline"
            >
              Browse indoor fitness classes near you →
            </Link>
          </li>
        </ul>

        <h2 className={H2}>Learn Something New</h2>
        <p className={P}>
          Libraries don&apos;t slow down in winter — if anything, their senior programming picks up.
          One-on-one tech help and structured computer classes are both free almost everywhere.
        </p>
        <ul className={UL}>
          <li>
            <Link
              href="/activities/tech-help-for-seniors"
              className="font-semibold text-flag-blue-ink underline"
            >
              Find free tech help near you →
            </Link>
          </li>
          <li>
            <Link href="/category/library-classes" className="font-semibold text-flag-blue-ink underline">
              Browse library classes for seniors →
            </Link>
          </li>
        </ul>

        <h2 className={H2}>Play, Socialize, and Get a Coffee</h2>
        <p className={P}>
          Senior centers and township senior offices across Chicagoland run card games, bingo, and
          drop-in socializing indoors all winter — most with coffee already made.
        </p>
        <ul className={UL}>
          <li>
            <Link
              href="/senior-activity-centers-chicagoland"
              className="font-semibold text-flag-blue-ink underline"
            >
              Browse every county&apos;s senior activity centers →
            </Link>
          </li>
          <li>
            <Link
              href="/activities/card-games-for-seniors"
              className="font-semibold text-flag-blue-ink underline"
            >
              Find a card game or bingo night near you →
            </Link>
          </li>
        </ul>

        <h2 className={H2}>Hit the Pickleball Court</h2>
        <p className={P}>
          Park district pickleball courts are in the free directory year-round, but if you want a
          dedicated indoor club with its own senior league, a handful of commercial facilities
          around Chicagoland fit the bill.
        </p>
        <p className={P}>
          <Link href="/guides/pickleball-facilities" className="font-semibold text-flag-blue-ink underline">
            See indoor pickleball facilities in Chicagoland →
          </Link>
        </p>

        <h2 className={H2}>The Bottom Line</h2>
        <p className={P}>
          Winter in Chicago is long, but staying indoors and staying home aren&apos;t the same
          thing. Pick one category above, make one phone call, and you&apos;ve got somewhere warm to
          be on the gray Tuesdays between now and spring.
        </p>
        <p className="mt-6 text-base italic text-ink-muted">
          Hours, prices, and seasonal shows change. We verified the conservatory details above in
          December 2026, but call ahead before you go.
        </p>
      </article>

      <section className="mt-14 border-t border-flag-blue-tint-2 pt-8">
        <h2 className="text-xl font-bold text-ink">Explore the directory</h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Link
            href="/blog/indoor-mall-walking-chicagoland"
            className="flex flex-col gap-1 rounded-card bg-flag-blue-tint p-5 no-underline ring-1 ring-black/5 transition-shadow hover:shadow-md"
          >
            <span className="text-lg font-bold text-ink">Indoor &amp; Mall Walking →</span>
            <span className="text-base text-ink-muted">The full guide to walking spots this winter</span>
          </Link>
          <Link
            href="/senior-activity-centers-chicagoland"
            className="flex flex-col gap-1 rounded-card bg-flag-blue-tint p-5 no-underline ring-1 ring-black/5 transition-shadow hover:shadow-md"
          >
            <span className="text-lg font-bold text-ink">Senior Activity Centers →</span>
            <span className="text-base text-ink-muted">Browse every county&apos;s senior centers</span>
          </Link>
          <Link
            href="/activities/fitness-classes-for-seniors"
            className="flex flex-col gap-1 rounded-card bg-flag-blue-tint p-5 no-underline ring-1 ring-black/5 transition-shadow hover:shadow-md"
          >
            <span className="text-lg font-bold text-ink">Fitness Classes →</span>
            <span className="text-base text-ink-muted">More indoor ways to stay active this winter</span>
          </Link>
          <Link
            href="/guides/senior-transportation-chicago"
            className="flex flex-col gap-1 rounded-card bg-flag-blue-tint p-5 no-underline ring-1 ring-black/5 transition-shadow hover:shadow-md"
          >
            <span className="text-lg font-bold text-ink">Free &amp; Low-Cost Rides →</span>
            <span className="text-base text-ink-muted">How to get there without driving yourself</span>
          </Link>
        </div>
      </section>

      <p className="mt-8">
        <Link href="/blog" className="text-base font-semibold text-flag-blue-ink no-underline hover:underline">
          ← Back to the blog
        </Link>
      </p>
    </main>
  );
}
