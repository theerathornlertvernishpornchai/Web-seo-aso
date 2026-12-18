import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "/",
    "/guides",
    "/news",
    "/results",
    "/archive",
    "/faq",
    "/about",
    "/policy",
    "/app",
    "/app/about",
    "/app/privacy",
    "/app/contact",
  ].map((path) => ({
    url: new URL(path, site.url).toString(),
    changeFrequency: path === "/news" ? "daily" : "weekly",
    priority: path === "/" ? 1 : path === "/app" ? 0.9 : 0.7,
  }));
}
