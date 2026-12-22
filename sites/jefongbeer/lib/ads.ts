import fs from "node:fs";
import path from "node:path";
import { connection } from "next/server";

const FEED_BASE = (process.env.NEWS_FEED_BASE_URL || "https://bluedragon-th.xyz").replace(/\/$/, "");
const FEED_CATEGORY = process.env.NEWS_FEED_CATEGORY?.trim() || "";
const REVALIDATE_MS = 60_000;

export type AdBanner = {
  id: number;
  title: string;
  alt: string;
  slot: string;
  media_type?: "image" | "video";
  video_url?: string | null;
  image_url: string | null;
  target_url: string;
  width: number;
  height: number;
};

type AdsPayload = { banners: AdBanner[] };

let adsCache: { data: AdsPayload; checkedAt: number } | null = null;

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

export async function getAds(): Promise<AdsPayload> {
  await connection();
  const apiKey = readKey();
  if (!apiKey) return adsCache?.data ?? { banners: [] };
  if (adsCache && Date.now() - adsCache.checkedAt < REVALIDATE_MS) return adsCache.data;
  try {
    const url = new URL("/v1/ads", FEED_BASE);
    if (FEED_CATEGORY) url.searchParams.set("category", FEED_CATEGORY);
    const res = await fetch(url, { headers: { "X-API-Key": apiKey }, cache: "no-store" });
    if (!res.ok) return adsCache?.data ?? { banners: [] };
    const json = (await res.json()) as { banners?: AdBanner[] };
    const data = { banners: Array.isArray(json.banners) ? json.banners : [] };
    adsCache = { data, checkedAt: Date.now() };
    return data;
  } catch {
    return adsCache?.data ?? { banners: [] };
  }
}

const SIZE_SLOTS: Record<"leaderboard" | "inline" | "rectangle", string[]> = {
  leaderboard: ["728x90", "1200x300", "970x250", "leaderboard"],
  inline: ["728x90", "320x100", "1200x300", "inline"],
  rectangle: ["300x250", "160x600", "rectangle", "sidebar"],
};

export function pickBanner(banners: AdBanner[], slot: string): AdBanner | null {
  return banners.find((banner) => banner.slot.toLowerCase() === slot.toLowerCase()) ?? banners[0] ?? null;
}

export function pickBannerForSlot(
  banners: AdBanner[],
  slot: string,
  size: "leaderboard" | "inline" | "rectangle",
): AdBanner | null {
  if (banners.length === 0) return null;
  const exact = banners.find((banner) => banner.slot.toLowerCase() === slot.toLowerCase());
  if (exact) return exact;
  for (const name of SIZE_SLOTS[size]) {
    const match = banners.find((banner) => banner.slot.toLowerCase() === name);
    if (match) return match;
  }
  return banners[0] ?? null;
}

export function toPlayableVideo(url: string): { kind: "iframe" | "video"; src: string } | null {
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.replace(/^www\./, "");
    if (host === "youtu.be") {
      const id = parsed.pathname.replace(/^\//, "").split("/")[0];
      if (id) return { kind: "iframe", src: `https://www.youtube.com/embed/${id}` };
    }
    if (host === "youtube.com" || host === "m.youtube.com" || host === "youtube-nocookie.com") {
      const id =
        parsed.searchParams.get("v") ||
        parsed.pathname.match(/\/embed\/([^/?#]+)/)?.[1] ||
        parsed.pathname.match(/\/shorts\/([^/?#]+)/)?.[1];
      if (id) return { kind: "iframe", src: `https://www.youtube.com/embed/${id}` };
    }
    if (host === "vimeo.com") {
      const id = parsed.pathname.split("/").filter(Boolean)[0];
      if (id && /^\d+$/.test(id)) return { kind: "iframe", src: `https://player.vimeo.com/video/${id}` };
    }
    if (/\.(mp4|webm|ogg)(\?|$)/i.test(parsed.pathname)) return { kind: "video", src: url };
    return { kind: "iframe", src: url };
  } catch {
    return null;
  }
}
