import type { MetadataRoute } from "next";
import { db } from "@/db";
import { practiceAreas, articles } from "@/db/schema";
import { eq } from "drizzle-orm";

const BASE_URL = "https://alirazalaw.pk";

// Built on request so the build never needs the database.
export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  let areas: { slug: string; updatedAt: string }[] = [];
  let posts: { slug: string; publishedAt: string }[] = [];
  try {
    [areas, posts] = await Promise.all([
      db.select({ slug: practiceAreas.slug, updatedAt: practiceAreas.updatedAt }).from(practiceAreas).where(eq(practiceAreas.published, true)),
      db.select({ slug: articles.slug, publishedAt: articles.publishedAt }).from(articles).where(eq(articles.published, true)),
    ]);
  } catch {
    // If the database is unreachable, still serve the static pages.
  }

  const staticRoutes = [
    "", "about", "practice-areas", "insights", "contact", "faq", "privacy", "terms",
  ].map((path) => ({
    url: `${BASE_URL}/${path}`.replace(/\/$/, "") || BASE_URL,
    lastModified: new Date(),
  }));

  const practiceAreaRoutes = areas.map((a) => ({
    url: `${BASE_URL}/practice-areas/${a.slug}`,
    lastModified: new Date(a.updatedAt),
  }));

  const articleRoutes = posts.map((p) => ({
    url: `${BASE_URL}/insights/${p.slug}`,
    lastModified: new Date(p.publishedAt),
  }));

  return [...staticRoutes, ...practiceAreaRoutes, ...articleRoutes];
}
