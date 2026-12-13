import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // Real search queries skew "senior activities," not the site's own brand
  // language -- the homepage (which has no title of its own, so it inherits
  // this default verbatim) is the single highest-traffic page missing that
  // word entirely until this change.
  title: {
    default: "Senior Activities in Chicagoland — Free Things to Do for Adults 50+",
    template: "%s | Active Chicagoland",
  },
  description:
    "A free, joyful directory of park district programs, senior center events, library classes, walking groups, pickleball, museum days, and day trips for active adults 50+ in the Chicago area.",
  // Search Console re-verification (2026-12-13) — a second/renewed
  // verification token, alongside the older HTML-file method still in
  // public/google56f3126524f7847c.html.
  verification: {
    google: "6yBqN5mrSpR2yi2zy7zrfetDdzTNV5tc1eXUzbDE5jc",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${nunito.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <Header />
        <div className="flex flex-1 flex-col">{children}</div>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
