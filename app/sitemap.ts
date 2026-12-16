import type { MetadataRoute } from "next";
import { getPublishedListingsSafe } from "@/lib/db";
import { CATEGORIES } from "@/lib/categories";
import { GUIDES, INDEXED_GUIDE_SLUGS } from "@/lib/guides";
import { BLOG_POSTS } from "@/lib/blog";
import { CITIES } from "@/lib/cities";
import { ACTIVITY_PAGES } from "@/lib/activityPages";
import { COUNTY_CELLS, CHICAGO_CELLS } from "@/lib/activityCounties";
import { COUNTY_SPOKES } from "@/lib/organizedTrips";
import { GYM_SPOKES } from "@/lib/medicareGyms";
import { SITE_URL } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const listings = await getPublishedListingsSafe();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/directory`, changeFrequency: "daily", priority: 0.9 },
    { url: `${SITE_URL}/areas`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/senior-activity-centers-chicagoland`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/guides`, changeFrequency: "weekly", priority: 0.6 },
    { url: `${SITE_URL}/blog`, changeFrequency: "weekly", priority: 0.6 },
    { url: `${SITE_URL}/chicago`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/classes-for-seniors`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${SITE_URL}/about`, changeFrequency: "monthly", priority: 0.3 },
  ];

  const cityRoutes: MetadataRoute.Sitemap = CITIES.map((c) => ({
    url: `${SITE_URL}/city/${c.slug}`,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const activityRoutes: MetadataRoute.Sitemap = ACTIVITY_PAGES.map((a) => ({
    url: `${SITE_URL}/activities/${a.slug}`,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const countyCellRoutes: MetadataRoute.Sitemap = COUNTY_CELLS.map((c) => ({
    url: `${SITE_URL}/activities/${c.activitySlug}/${c.countySlug}`,
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  const chicagoCellRoutes: MetadataRoute.Sitemap = CHICAGO_CELLS.map((c) => ({
    url: `${SITE_URL}/chicago/${c.tag}`,
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  // day-trips-near-chicago 301s to the Day Trips guide (next.config.ts) —
  // don't offer it as a second indexable URL.
  const categoryRoutes: MetadataRoute.Sitemap = CATEGORIES.filter(
    (c) => c.slug !== "day-trips-near-chicago",
  ).map((c) => ({
    url: `${SITE_URL}/category/${c.slug}`,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const listingRoutes: MetadataRoute.Sitemap = listings.map((l) => ({
    url: `${SITE_URL}/${l.slug}`,
    // lastVerified (the fact-check date shown on the page itself, e.g.
    // "Verified July 16, 2026") is the real freshness signal here -- not
    // updatedAt, which only moves when the DB row is touched (a bulk
    // import/seed run) and had hundreds of listings sharing one date.
    lastModified: l.lastVerified,
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  const guideRoutes: MetadataRoute.Sitemap = GUIDES.filter((g) => INDEXED_GUIDE_SLUGS.has(g.slug)).map(
    (g) => ({
      url: `${SITE_URL}/guides/${g.slug}`,
      changeFrequency: "monthly",
      priority: 0.5,
    }),
  );

  const blogRoutes: MetadataRoute.Sitemap = BLOG_POSTS.map((p) => ({
    url: `${SITE_URL}/blog/${p.slug}`,
    lastModified: p.publishedDate,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  // Day Trips county spokes + the commercial tour-companies page.
  const dayTripSpokeRoutes: MetadataRoute.Sitemap = COUNTY_SPOKES.map((s) => ({
    url: `${SITE_URL}/day-trips/${s.slug}`,
    changeFrequency: "weekly",
    priority: 0.7,
  }));
  const dayTripCompanyRoute: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/day-trips/tour-companies`, changeFrequency: "monthly", priority: 0.6 },
  ];

  const gymSpokeRoutes: MetadataRoute.Sitemap = GYM_SPOKES.map((s) => ({
    url: `${SITE_URL}/gyms/${s.slug}`,
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  return [
    ...staticRoutes,
    ...cityRoutes,
    ...activityRoutes,
    ...countyCellRoutes,
    ...chicagoCellRoutes,
    ...categoryRoutes,
    ...listingRoutes,
    ...guideRoutes,
    ...blogRoutes,
    ...dayTripSpokeRoutes,
    ...dayTripCompanyRoute,
    ...gymSpokeRoutes,
  ];
}
