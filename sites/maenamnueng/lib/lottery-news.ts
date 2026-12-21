import fs from "node:fs";
import path from "node:path";
import { news } from "@/lib/content";
import { getFeedStories, type FeedStory } from "@/lib/feed";
import { nextDrawNewsStory } from "@/lib/next-draw-news";
import { getSeoNewsStories } from "@/lib/seo-news";

export type LotteryNewsSource = {
  name: string;
  url: string;
  publishedAt: string;
  note: string;
};

export type LotteryNewsItem = {
  slug: string;
  drawDate: string;
  drawId: string;
  drawLabel: string;
  publishedAt: string;
  updatedAt: string;
  kicker: string;
  title: string;
  summary: string;
  summaryLine: string;
  body: string[];
  featured: string[];
  twoDigit: string[];
  threeDigit: string[];
  fourDigit: string[];
  upperTwo: string[];
  lowerTwo: string[];
  cover: { url: string; width: number; height: number; alt: string };
  inner: { url: string; width: number; height: number; alt: string };
  sources: LotteryNewsSource[];
  tags: string[];
  author: string;
  seoTitle: string;
  metaDescription: string;
  status: "published" | "draft";
};

type LotteryNewsFile = {
  updatedAt: string;
  source: string;
  items: LotteryNewsItem[];
};

const dataPath = path.join(process.cwd(), "data", "lottery-news.json");

export function readLotteryNewsFile(): LotteryNewsFile {
  try {
    return JSON.parse(fs.readFileSync(dataPath, "utf8")) as LotteryNewsFile;
  } catch {
    return { updatedAt: "", source: "compiled-from-news", items: [] };
  }
}

export function writeLotteryNewsFile(file: LotteryNewsFile) {
  fs.mkdirSync(path.dirname(dataPath), { recursive: true });
  fs.writeFileSync(dataPath, `${JSON.stringify(file, null, 2)}\n`);
}

export function getLotteryNewsItems() {
  return readLotteryNewsFile()
    .items.filter((item) => item.status === "published")
    .sort((left, right) => right.drawDate.localeCompare(left.drawDate));
}

export function getLotteryNewsItem(slug: string) {
  return getLotteryNewsItems().find((item) => item.slug === slug) ?? null;
}

export function lotteryNewsToStory(item: LotteryNewsItem): FeedStory {
  return {
    slug: item.slug,
    publishedAt: item.publishedAt,
    updatedAt: item.updatedAt,
    kicker: item.kicker,
    title: item.title,
    summary: item.summary,
    body: item.body,
    images: [item.cover, item.inner],
    sources: item.sources.map((source) => ({ name: source.name, url: source.url })),
    tags: item.tags,
    author: item.author,
    seoTitle: item.seoTitle,
    metaDescription: item.metaDescription,
    status: item.status,
    category: "",
  };
}

export function getLotteryNewsStories() {
  return getLotteryNewsItems().map(lotteryNewsToStory);
}

function titleKey(title: string) {
  return title.replace(/\s+/g, "").toLowerCase();
}

export async function getSiteNewsStories() {
  const lottery = getLotteryNewsStories();
  const editorial = news.map((item) => ({
    slug: item.slug,
    publishedAt: item.publishedAt,
    updatedAt: item.updatedAt,
    category: "",
    kicker: item.kicker,
    title: item.title,
    summary: item.summary,
    body: item.body,
    images: [],
    sources: [],
    tags: item.tags ?? [],
    author: item.author ?? "กองบรรณาธิการ",
    seoTitle: item.seoTitle ?? item.title,
    metaDescription: item.metaDescription ?? item.summary,
    status: item.status ?? "published",
  })) satisfies FeedStory[];
  const local = [...getSeoNewsStories(), nextDrawNewsStory(), ...lottery, ...editorial];
  const feed = await getFeedStories();
  const seen = new Set(local.map((item) => titleKey(item.title)));
  const incoming = feed.filter((item) => {
    const key = titleKey(item.title);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
  return [...incoming, ...local].sort((left, right) => right.publishedAt.localeCompare(left.publishedAt));
}
