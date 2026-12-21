import fs from "node:fs";
import path from "node:path";
import { cacheLife } from "next/cache";

const FEED_BASE = (process.env.NEWS_FEED_BASE_URL || "https://bluedragon-th.xyz").replace(/\/$/, "");
export const NEWS_FEED_CATEGORY = process.env.NEWS_FEED_CATEGORY?.trim() || "hauy-001";
export const ARTICLE_FEED_CATEGORY = process.env.NEWS_ARTICLE_CATEGORY?.trim() || "";
const PAGE_LIMIT = 20;
const MAX_PAGES = 50;
const FEED_TIMEOUT_MS = 8_000;
const NEWS_CATEGORY_CODE = /^hauy-\d+$/i;
const HTML_BODY = /<[a-z][\s\S]*>/i;

type RawImage = { url?: string; width?: number; height?: number; alt?: string | null };
type RawSource = { source_name?: string; source_url?: string };
type RawItem = {
  id: number | string;
  title: string;
  summary?: string | null;
  body?: string | null;
  category?: string | null;
  published_at: string;
  updated_at?: string;
  sources?: RawSource[];
  images?: RawImage[];
  tags?: string[] | null;
  author?: string | null;
  seo_title?: string | null;
  meta_description?: string | null;
  status?: string | null;
  slug?: string | null;
};

export type FeedImage = { url: string; width?: number; height?: number; alt?: string };
export type FeedSource = { name: string; url?: string };

export type FeedStory = {
  slug: string;
  publishedAt: string;
  updatedAt: string;
  category?: string;
  kicker: string;
  title: string;
  summary: string;
  body: string[];
  bodyHtml?: string | null;
  images: FeedImage[];
  sources: FeedSource[];
  tags: string[];
  author: string;
  seoTitle: string;
  metaDescription: string;
  status: "published" | "draft";
};

type PageEntry = {
  etag: string;
  items: RawItem[];
  nextCursor: string | null;
  checkedAt: number;
};

type StoryEntry = {
  etag: string;
  story: FeedStory;
  checkedAt: number;
};

const pages = new Map<string, PageEntry>();
const stories = new Map<string, StoryEntry>();

function readKey() {
  const fromEnv = process.env.NEWS_FEED_API_KEY?.trim();
  if (fromEnv) return fromEnv;
  const bases = [process.cwd(), path.dirname(process.argv[1] || ""), path.join(process.cwd(), "..")];
  for (const base of bases) {
    try {
      const text = fs.readFileSync(path.join(base, "news-feed.key"), "utf8").trim();
      if (text) return text;
    } catch {
      /* key file is written only into the deploy bundle */
    }
  }
  return "";
}

function isScrapedChrome(line: string) {
  if (/หน้าแรก\s*>/.test(line) || /glitter/i.test(line)) return true;
  const hits = ["เว็บบอร์ด", "ควิซ", "สีสัน", "ละคร", "กีฬา", "ดูดวง"].filter((word) => line.includes(word));
  return hits.length >= 2;
}

function cleanCopy(value: string) {
  return value
    .replace(/หน้าแรก\s*>[^<\n]*/g, " ")
    .replace(/\bhauy-\d+\b/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function sanitizeStoryHtml(raw: string): string {
  return raw
    .replace(/<(script|style|iframe|object|embed)[\s\S]*?>[\s\S]*?<\/\1>/gi, "")
    .replace(/\son\w+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    .replace(/javascript:/gi, "")
    .replace(/<\/?(?!\/?(?:p|br|strong|b|em|i|u|h2|h3|ul|ol|li|a|blockquote)\b)[^>]*>/gi, "");
}

function displayKicker(category: string, tags: string[], fallback: string) {
  if (category && !NEWS_CATEGORY_CODE.test(category) && category !== ARTICLE_FEED_CATEGORY) {
    return category;
  }
  const tag = tags.find((item) => item && !NEWS_CATEGORY_CODE.test(item));
  return tag || fallback;
}

export function isNewsFeedStory(story: Pick<FeedStory, "category">) {
  const category = story.category || "";
  return !category || category === NEWS_FEED_CATEGORY || NEWS_CATEGORY_CODE.test(category);
}

export function isArticleFeedStory(story: Pick<FeedStory, "category">) {
  const category = story.category || "";
  if (!category) return false;
  if (ARTICLE_FEED_CATEGORY) return category === ARTICLE_FEED_CATEGORY;
  return !isNewsFeedStory(story);
}

function toStory(item: RawItem): FeedStory {
  const rawBody = item.body || "";
  const bodyHtml = HTML_BODY.test(rawBody) ? sanitizeStoryHtml(rawBody) : null;
  const plain = bodyHtml ? bodyHtml.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim() : rawBody;
  const paragraphs = plain
    .replace(/\r/g, "")
    .split(/\n+/)
    .map((line) => cleanCopy(line))
    .filter((line) => line && line !== ">" && line !== "หน้าหลัก" && !isScrapedChrome(line));
  const unique: string[] = [];
  for (const line of paragraphs) {
    if (unique.at(-1) !== line) unique.push(line);
  }
  const summary = cleanCopy(item.summary || unique[0] || item.title);
  const status = item.status?.toLowerCase() === "draft" ? "draft" : "published";
  const category = item.category?.trim() || "";
  const tags = [...new Set((item.tags || []).map((tag) => tag.trim()).filter(Boolean))];
  const articleLike = ARTICLE_FEED_CATEGORY
    ? category === ARTICLE_FEED_CATEGORY
    : Boolean(category) && category !== NEWS_FEED_CATEGORY && !NEWS_CATEGORY_CODE.test(category);
  return {
    slug: String(item.id),
    publishedAt: item.published_at,
    updatedAt: item.updated_at || item.published_at,
    category,
    kicker: displayKicker(category, tags, articleLike ? "บทความ" : "ข่าวสาร"),
    title: item.title,
    summary,
    body: unique.length > 0 ? unique : [summary],
    bodyHtml,
    images: (item.images || [])
      .filter((image): image is RawImage & { url: string } => Boolean(image.url))
      .map((image) => ({
        url: image.url,
        width: image.width,
        height: image.height,
        alt: image.alt?.trim() || item.title,
      })),
    sources: (item.sources || []).map((source) => ({
      name: source.source_name || "แหล่งข่าว",
      url: source.source_url,
    })),
    tags,
    author: item.author?.trim() || "กองบรรณาธิการ",
    seoTitle: item.seo_title?.trim() || item.title,
    metaDescription: item.meta_description?.trim() || summary,
    status,
  };
}

async function fetchPage(cursor: string | null, apiKey: string, category: string): Promise<PageEntry> {
  const cacheKey = `${category}|${cursor ?? ""}`;
  const cached = pages.get(cacheKey);
  const url = new URL("/v1/feed", FEED_BASE);
  url.searchParams.set("limit", String(PAGE_LIMIT));
  if (category) url.searchParams.set("category", category);
  if (cursor) url.searchParams.set("cursor", cursor);

  const headers: Record<string, string> = {
    Accept: "application/json",
    "X-API-Key": apiKey,
  };
  if (cached?.etag) headers["If-None-Match"] = cached.etag;

  const response = await fetch(url, {
    headers,
    cache: "no-store",
    signal: AbortSignal.timeout(FEED_TIMEOUT_MS),
  });
  if (response.status === 304 && cached) {
    return cached;
  }
  if (!response.ok) {
    throw new Error(`feed ${response.status}`);
  }

  const data = (await response.json()) as { items?: RawItem[]; next_cursor?: string | null };
  const entry: PageEntry = {
    etag: response.headers.get("etag") || "",
    items: data.items ?? [],
    nextCursor: data.next_cursor ?? null,
    checkedAt: 0,
  };
  pages.set(cacheKey, entry);
  return entry;
}

async function collectStories(category: string): Promise<FeedStory[]> {
  const apiKey = readKey();
  if (!apiKey) {
    console.error("[feed] missing NEWS_FEED_API_KEY / news-feed.key");
    return [];
  }

  const collected: FeedStory[] = [];
  let cursor: string | null = null;
  const seen = new Set<string>();

  for (let page = 0; page < MAX_PAGES; page += 1) {
    const entry = await fetchPage(cursor, apiKey, category);
    collected.push(...entry.items.map(toStory).filter((story) => story.status === "published"));
    if (!entry.nextCursor || seen.has(entry.nextCursor)) break;
    seen.add(entry.nextCursor);
    cursor = entry.nextCursor;
  }

  const uniqueStories: FeedStory[] = [];
  const titles = new Set<string>();
  for (const story of collected) {
    const key = story.title.replace(/\s+/g, "").toLowerCase();
    if (titles.has(key)) continue;
    titles.add(key);
    uniqueStories.push(story);
  }
  return uniqueStories;
}

async function loadNewsFeedStories(): Promise<FeedStory[]> {
  "use cache";
  cacheLife("minutes");
  const stories = await collectStories(NEWS_FEED_CATEGORY);
  return stories.filter(isNewsFeedStory);
}

async function loadArticleFeedStories(): Promise<FeedStory[]> {
  "use cache";
  cacheLife("minutes");
  if (ARTICLE_FEED_CATEGORY) {
    const stories = await collectStories(ARTICLE_FEED_CATEGORY);
    return stories.filter(isArticleFeedStory);
  }
  const stories = await collectStories("");
  return stories.filter(isArticleFeedStory);
}

export async function getFeedStories(): Promise<FeedStory[]> {
  try {
    return await loadNewsFeedStories();
  } catch (error) {
    console.error("[feed] news failed", error instanceof Error ? error.message : error);
    return [];
  }
}

export async function getArticleFeedStories(): Promise<FeedStory[]> {
  try {
    return await loadArticleFeedStories();
  } catch (error) {
    console.error("[feed] articles failed", error instanceof Error ? error.message : error);
    return [];
  }
}

async function loadFeedStory(id: string): Promise<FeedStory | null> {
  "use cache";
  cacheLife("minutes");

  const cached = stories.get(id);
  const apiKey = readKey();
  if (!apiKey) return cached?.story ?? null;

  const headers: Record<string, string> = {
    Accept: "application/json",
    "X-API-Key": apiKey,
  };
  if (cached?.etag) headers["If-None-Match"] = cached.etag;

  const response = await fetch(`${FEED_BASE}/v1/stories/${id}`, {
    headers,
    cache: "no-store",
    signal: AbortSignal.timeout(FEED_TIMEOUT_MS),
  });
  if (response.status === 304 && cached) {
    return cached.story;
  }
  if (response.status === 404) return null;
  if (!response.ok) {
    throw new Error(`story ${response.status}`);
  }

  const story = toStory((await response.json()) as RawItem);
  if (story.status !== "published") return null;
  stories.set(id, { etag: response.headers.get("etag") || "", story, checkedAt: 0 });
  return story;
}

export async function getFeedStory(id: string): Promise<FeedStory | null> {
  if (!/^\d+$/.test(id)) return null;
  try {
    return await loadFeedStory(id);
  } catch {
    return stories.get(id)?.story ?? null;
  }
}
