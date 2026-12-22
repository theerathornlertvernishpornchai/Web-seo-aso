import type { MetadataRoute } from "next";
import { dreams } from "@/lib/dreams";
import { getFeedStories } from "@/lib/feed";
import { site } from "@/lib/site";
import { siteArticles } from "@/lib/stories";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const stories = await getFeedStories();
  const paths = [
    "/",
    "/guides",
    "/news",
    "/results",
    "/archive",
    "/mu",
    "/auspicious-colors",
    "/auspicious-calendar",
    "/dreams",
    "/prayers",
    "/sacred-places",
    "/sacred-symbols",
    "/horoscope",
    "/daily-tarot",
    "/articles",
    "/faq",
    "/about",
    "/policy",
    "/app",
    "/app/about",
    "/app/privacy",
    "/app/contact",
    ...siteArticles.map((item) => `/articles/${item.slug}`),
    ...dreams.map((item) => `/dreams/${item.slug}`),
  ];

  return [
    ...paths.map((path) => ({
      url: new URL(path, site.url).toString(),
      changeFrequency: path === "/news" ? ("daily" as const) : ("weekly" as const),
      priority: path === "/" ? 1 : path === "/app" ? 0.9 : 0.7,
    })),
    ...stories.map((item) => ({
      url: new URL(`/news/${item.slug}`, site.url).toString(),
      lastModified: item.updatedAt,
      changeFrequency: "weekly" as const,
      priority: 0.6,
    })),
  ];
}
