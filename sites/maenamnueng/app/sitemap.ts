import type { MetadataRoute } from "next";
import { articles, draws, guides, news } from "@/lib/content";
import { getFeedStories } from "@/lib/feed";
import { absoluteUrl } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticPaths = ["/", "/about", "/news", "/guides", "/archive", "/results", "/articles", "/faq", "/policy"];

  const feed = await getFeedStories().catch(() => []);
  const newsItems = feed.length > 0 ? feed : news;

  return [
    ...staticPaths.map((path) => ({
      url: absoluteUrl(path),
      changeFrequency: "weekly" as const,
      priority: path === "/" ? 1 : 0.7,
    })),
    ...newsItems.map((item) => ({
      url: absoluteUrl(`/news/${item.slug}`),
      lastModified: item.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...articles.map((item) => ({
      url: absoluteUrl(`/articles/${item.slug}`),
      lastModified: item.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...guides.map((item) => ({
      url: absoluteUrl(`/guides/${item.slug}`),
      lastModified: item.publishedAt,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...draws.map((item) => ({
      url: absoluteUrl(`/archive/${item.id}`),
      lastModified: item.date,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
  ];
}
