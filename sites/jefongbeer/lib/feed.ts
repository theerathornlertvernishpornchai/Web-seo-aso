import fs from "node:fs";
import path from "node:path";
import { connection } from "next/server";

const FEED_BASE = (process.env.NEWS_FEED_BASE_URL || "https://bluedragon-th.xyz").replace(/\/$/, "");
const FEED_CATEGORY = process.env.NEWS_FEED_CATEGORY?.trim() || "";
const PAGE_LIMIT = 20;
const REVALIDATE_MS = 60_000;
const MAX_PAGES = 50;
const FEED_TIMEOUT_MS = 8_000;

type RawImage = { url?: string; width?: number; height?: number };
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
};

export type FeedImage = { url: string; width?: number; height?: number };
export type FeedSource = { name: string; url?: string };

export type FeedStory = {
  slug: string;
  publishedAt: string;
  updatedAt: string;
  kicker: string;
  title: string;
  summary: string;
  body: string[];
  images: FeedImage[];
  sources: FeedSource[];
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
let listCache: { stories: FeedStory[]; checkedAt: number } | null = null;

function readKey() {
  const fromEnv = process.env.NEWS_FEED_API_KEY_JEFONGBEER?.trim();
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

function toStory(item: RawItem): FeedStory {
  const paragraphs = (item.body || "")
    .replace(/\r/g, "")
    .split(/\n+/)
    .map((line) => cleanCopy(line))
    .filter((line) => line && line !== ">" && line !== "หน้าหลัก" && !isScrapedChrome(line));
  const unique: string[] = [];
  for (const line of paragraphs) {
    if (unique.at(-1) !== line) unique.push(line);
  }
  const summary = cleanCopy(item.summary || unique[0] || item.title);
  return {
    slug: String(item.id),
    publishedAt: item.published_at,
    updatedAt: item.updated_at || item.published_at,
    kicker: item.category || "ข่าวสาร",
    title: item.title,
    summary,
    body: unique.length > 0 ? unique : [summary],
    images: (item.images || [])
      .filter((image): image is RawImage & { url: string } => Boolean(image.url))
      .map((image) => ({ url: image.url, width: image.width, height: image.height })),
    sources: (item.sources || []).map((source) => ({
      name: source.source_name || "แหล่งข่าว",
      url: source.source_url,
    })),
  };
}

async function fetchPage(cursor: string | null, apiKey: string): Promise<PageEntry> {
  const cacheKey = `${FEED_CATEGORY}|${cursor ?? ""}`;
  const cached = pages.get(cacheKey);
  const url = new URL("/v1/feed", FEED_BASE);
  url.searchParams.set("limit", String(PAGE_LIMIT));
  if (FEED_CATEGORY) url.searchParams.set("category", FEED_CATEGORY);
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
    cached.checkedAt = Date.now();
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
    checkedAt: Date.now(),
  };
  pages.set(cacheKey, entry);
  return entry;
}

export type FeedLoadStatus = "ready" | "empty" | "error";

export async function getFeedStoriesState(): Promise<{ stories: FeedStory[]; status: FeedLoadStatus }> {
  await connection();
  if (listCache && Date.now() - listCache.checkedAt < REVALIDATE_MS) {
    return { stories: listCache.stories, status: listCache.stories.length > 0 ? "ready" : "empty" };
  }

  const apiKey = readKey();
  if (!apiKey) {
    const stories = listCache?.stories ?? [];
    return { stories, status: stories.length > 0 ? "ready" : "empty" };
  }

  try {
    const collected: FeedStory[] = [];
    let cursor: string | null = null;
    const seen = new Set<string>();

    for (let page = 0; page < MAX_PAGES; page += 1) {
      const entry = await fetchPage(cursor, apiKey);
      collected.push(...entry.items.map(toStory));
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
    listCache = { stories: uniqueStories, checkedAt: Date.now() };
    return { stories: uniqueStories, status: uniqueStories.length > 0 ? "ready" : "empty" };
  } catch {
    const stories = listCache?.stories ?? [];
    if (stories.length > 0) return { stories, status: "ready" };
    return { stories: [], status: "error" };
  }
}

export async function getFeedStories(): Promise<FeedStory[]> {
  const { stories } = await getFeedStoriesState();
  return stories;
}

export async function getFeedStory(id: string): Promise<FeedStory | null> {
  await connection();
  if (!/^\d+$/.test(id)) return null;

  const cached = stories.get(id);
  if (cached && Date.now() - cached.checkedAt < REVALIDATE_MS) return cached.story;

  const apiKey = readKey();
  if (!apiKey) return cached?.story ?? null;

  const headers: Record<string, string> = {
    Accept: "application/json",
    "X-API-Key": apiKey,
  };
  if (cached?.etag) headers["If-None-Match"] = cached.etag;

  try {
    const response = await fetch(`${FEED_BASE}/v1/stories/${id}`, {
      headers,
      cache: "no-store",
      signal: AbortSignal.timeout(FEED_TIMEOUT_MS),
    });
    if (response.status === 304 && cached) {
      cached.checkedAt = Date.now();
      return cached.story;
    }
    if (response.status === 404) return null;
    if (!response.ok) return cached?.story ?? null;

    const story = toStory((await response.json()) as RawItem);
    stories.set(id, { etag: response.headers.get("etag") || "", story, checkedAt: Date.now() });
    return story;
  } catch {
    return cached?.story ?? null;
  }
}
