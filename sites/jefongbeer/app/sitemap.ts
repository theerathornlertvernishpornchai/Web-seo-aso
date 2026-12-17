import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/guides", "/news", "/results", "/about", "/policy"].map((path) => ({
    url: new URL(path, site.url).toString(),
    changeFrequency: path === "/news" ? "daily" : "weekly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
