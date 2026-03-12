import type { MetadataRoute } from "next";
import { getBlogPosts } from "@/lib/content";
import { SITE_BASE_URL, STATIC_COMPATIBLE_ROUTES } from "@/lib/site-routes";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticEntries: MetadataRoute.Sitemap = STATIC_COMPATIBLE_ROUTES.map((path) => ({
    url: `${SITE_BASE_URL}${path === "/" ? "" : path}`,
    changeFrequency: "weekly",
    priority: path === "/" ? 1 : 0.7,
    lastModified: new Date(),
  }));

  const posts = await getBlogPosts(false);
  const postEntries: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${SITE_BASE_URL}/post/${post.slug}`,
    changeFrequency: "monthly",
    priority: 0.6,
    lastModified: new Date(post.publishedAt),
  }));

  return [...staticEntries, ...postEntries];
}
