import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { siteArticles } from "@/lib/stories";

export default function sitemap(): MetadataRoute.Sitemap {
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
    ...siteArticles.map((item) => `/articles/${item.slug}`),
  ];
  return paths.map((path) => ({
    url: new URL(path, site.url).toString(),
    changeFrequency: path === "/news" ? "daily" : "weekly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
