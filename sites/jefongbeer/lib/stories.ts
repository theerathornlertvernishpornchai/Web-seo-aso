import { lifestyleArticles } from "@/lib/lifestyle-articles";
import { mongkolArticles } from "@/lib/mongkol";
import { storyArt } from "@/lib/mu-art";

export type SiteArticle = {
  slug: string;
  kicker: string;
  title: string;
  summary: string;
  body: readonly string[];
  image?: { src: string; alt: string };
};

export const siteArticles: SiteArticle[] = [
  ...mongkolArticles.map((item) => ({
    slug: item.slug,
    kicker: item.kicker,
    title: item.title,
    summary: item.summary,
    body: item.body,
    image: storyArt[item.slug],
  })),
  ...lifestyleArticles.map((item) => ({
    slug: item.slug,
    kicker: item.kicker,
    title: item.title,
    summary: item.summary,
    body: item.body,
    image: item.figures[0] ? { src: item.figures[0].src, alt: item.figures[0].alt } : undefined,
  })),
];

export function getSiteArticle(slug: string) {
  return siteArticles.find((item) => item.slug === slug);
}
