// Business listings (business link pilot, Dec 2026). Private businesses are
// listed free, labelled operatorType "business", and carry only what their own
// site confirms. Upsert just these rows: `npx tsx prisma/business-listings/chicago-tai-chi.ts`
import "dotenv/config";
import { PrismaClient, Prisma } from "../../app/generated/prisma/client";
import { PrismaNeon } from "@prisma/adapter-neon";

export const chicagoTaiChi = {
  name: "Chicago Tai Chi",
  slug: "chicago-tai-chi",
  description:
    "A downtown Chicago tai chi and qigong school led by head instructor Chris Cinnamon. Its \"Tai Chi for Balance\" online course is aimed at people concerned about balance or who have had a recent fall, and it also offers a free video lesson series, an in-person membership and private instruction. Classes are available in person and online, so it works even if getting downtown is hard. Check the website for the current class schedule and prices.",
  category: "pickleball-fitness",
  operatorType: "business",
  activities: ["tai-chi"],
  neighborhood: "Downtown Chicago (and online)",
  neighborhoodSlug: "",
  county: "Cook",
  city: "Chicago",
  citySlug: "chicago",
  cost: "PAID" as const,
  days: Prisma.DbNull,
  time: null,
  sourceUrl: "https://www.chicagotaichi.org/",
  lastVerified: new Date("2026-12-15"),
  registration: "See class schedule and online courses at chicagotaichi.org",
  registrationUrl: "https://www.chicagotaichi.org/",
  beginnerFriendly: true,
};

async function main() {
  const db = new PrismaClient({
    adapter: new PrismaNeon({ connectionString: process.env.POSTGRES_URL_NON_POOLING! }),
  });
  await db.listing.upsert({ where: { slug: chicagoTaiChi.slug }, update: chicagoTaiChi, create: chicagoTaiChi });
  console.log("upserted", chicagoTaiChi.slug);
}

main().catch((e) => { console.error(e); process.exit(1); });
