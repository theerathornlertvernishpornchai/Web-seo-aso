import type { MetadataRoute } from "next";
import { articles, draws, guides, isPublishedGuide } from "@/lib/content";
import { drawIdFromIsoDate } from "@/lib/draws";
import { getArticleFeedStories } from "@/lib/feed";
import { getSiteNewsStories } from "@/lib/lottery-news";
import { getDrawPeriods, getLatestLottery } from "@/lib/lottery";
import { absoluteUrl } from "@/lib/site";
import { wallpapers } from "@/lib/wallpapers";
import { dreams } from "@/lib/dreams";
import { getTagRecords } from "@/lib/tags";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticPaths = [
    "/",
    "/about",
    "/gallery",
    "/news",
    "/guides",
    "/archive",
    "/results",
    "/articles",
    "/articles/government-lottery-guide",
    "/auspicious-colors",
    "/auspicious-calendar",
    "/sacred-places",
    "/prayers",
    "/sacred-symbols",
    "/horoscope",
    "/daily-tarot",
    "/wallpapers",
    "/dreams",
    "/lottery-stats",
    "/faq",
    "/editorial",
    "/contact",
    "/policy",
    "/privacy",
    "/terms",
    "/site-map",
    "/credits",
  ];

  const newsItems = await getSiteNewsStories();
  const feedArticles = await getArticleFeedStories();
  const tags = (await getTagRecords()).filter((tag) => tag.indexable);
  const latest = await getLatestLottery();
  const year = latest?.date.slice(0, 4) ?? "2026";
  const previousYear = String(Number(year) - 1);
  const periods = [...(await getDrawPeriods(year)), ...(await getDrawPeriods(previousYear))];
  const archiveIds = new Set([
    ...draws.map((item) => item.id),
    ...periods.map((period) => drawIdFromIsoDate(period.date)).filter(Boolean),
  ]);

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
    ...feedArticles.map((item) => ({
      url: absoluteUrl(`/articles/${item.slug}`),
      lastModified: item.updatedAt,
      changeFrequency: "weekly" as const,
      priority: 0.6,
    })),
    ...dreams.map((item) => ({
      url: absoluteUrl(`/dreams/${item.slug}`),
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
    ...tags.map((tag) => ({
      url: absoluteUrl(`/tag/${tag.slug}`),
      changeFrequency: "weekly" as const,
      priority: 0.4,
    })),
    ...wallpapers.map((item) => ({
      url: absoluteUrl(`/wallpapers/${item.slug}`),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...guides.filter(isPublishedGuide).map((item) => ({
      url: absoluteUrl(`/guides/${item.slug}`),
      lastModified: item.publishedAt,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...[...archiveIds].map((id) => ({
      url: absoluteUrl(`/archive/${id}`),
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
  ];
}
