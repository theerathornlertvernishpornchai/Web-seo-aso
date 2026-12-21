import { articles, type Story } from "@/lib/content";
import {
  gloGuideCover,
  gloGuideDescription,
  gloGuidePath,
  gloGuidePublishedAt,
  gloGuideTitle,
} from "@/lib/government-lottery-guide";
import { dreams } from "@/lib/dreams";
import { getSiteNewsStories } from "@/lib/lottery-news";
import { getArticleFeedStories, type FeedStory } from "@/lib/feed";

export type TaggedItem = {
  href: string;
  title: string;
  summary: string;
  kind: string;
  category: string;
  tags: string[];
  publishedAt: string;
  image?: { src: string; alt: string; width?: number; height?: number };
};

export type TagRecord = {
  name: string;
  slug: string;
  count: number;
  indexable: boolean;
  href: string;
};

const localNewsTags: Record<string, string[]> = {
  "original-illustrations-only": ["แม่น้ำหนึ่ง", "ข่าวหวยล่าสุด"],
  "december-draw-calendar": ["หวยรัฐบาล", "ผลหวย", "ข่าวหวยล่าสุด"],
  "next-draw-2-january-2570": ["หวยออกวันไหน", "ปฏิทินหวย", "หวยรัฐบาล", "ข่าวหวยล่าสุด"],
  "new-year-lottery-countdown-2570": [
    "หวยปีใหม่ 2570",
    "หวย 2 มกราคม 2570",
    "หวยงวดถัดไป",
    "แม่น้ำหนึ่งล่าสุด",
    "หวยออกวันไหน",
    "หวยรัฐบาล",
    "ตรวจหวย",
    "สลากกินแบ่งรัฐบาล",
  ],
  "how-sources-are-kept": ["แนวทางหวย", "เลขเด็ดวันนี้", "แม่น้ำหนึ่ง"],
  "reading-past-draws": ["ผลหวย", "ตรวจหวย", "หวยรัฐบาล"],
  "archive-opens": ["ข่าวหวยล่าสุด", "แม่น้ำหนึ่ง"],
};

const localArticleTags: Record<string, string[]> = {
  "start-the-day-with-good-intent": ["ดวงวันนี้"],
  "merit-in-proportion": ["ความเชื่อ"],
  "enjoy-daily-colors": ["สีมงคล", "เลขมงคล"],
  "visit-temples-respectfully": ["พิกัดสายมู"],
  "check-news-before-sharing": ["ข่าวหวยล่าสุด"],
  "use-belief-with-discernment": ["ความเชื่อ", "ทำนายฝัน"],
  "morning-temple-without-rush": ["ทำบุญ", "ไลฟ์สไตล์"],
  "quiet-corner-at-home": ["ไลฟ์สไตล์"],
  "offerings-within-means": ["ทำบุญ"],
  "weekday-temple-visit": ["พิกัดสายมู"],
  "care-for-elders-at-home": ["ไลฟ์สไตล์"],
  "rest-on-days-off": ["ไลฟ์สไตล์"],
  "read-holy-day-before-plans": ["วันพระ"],
  "dress-respectfully-for-temple": ["พิกัดสายมู"],
  "photograph-temples-mindfully": ["พิกัดสายมู"],
  "share-food-after-merit": ["ทำบุญ"],
  "tidy-home-as-fresh-start": ["ไลฟ์สไตล์"],
  "short-chant-before-sleep": ["บทสวดมนต์"],
  "plan-stupa-pilgrimage": ["พิกัดสายมู"],
  "choose-wallpaper-for-room": ["วอลเปเปอร์มงคล"],
  "lucky-colors-without-overspending": ["สีมงคล"],
  "calm-after-bad-news": ["ดวงวันนี้"],
  "talk-belief-with-family": ["ความเชื่อ"],
  "clean-up-after-merit-event": ["ทำบุญ"],
  "read-place-history-before-visit": ["พิกัดสายมู"],
  "keep-phone-down-at-temple": ["พิกัดสายมู"],
  "government-lottery-guide": ["หวยรัฐบาล", "ตรวจหวย", "ผลหวย"],
};

export const popularTagLinks = [
  { name: "เลขเด็ดวันนี้", href: "/guides" },
  { name: "หวยวันนี้", href: "/results" },
  { name: "แม่น้ำหนึ่ง", href: "/about" },
  { name: "แนวทางหวย", href: "/guides" },
  { name: "หวยรัฐบาล", href: "/results" },
  { name: "ผลหวย", href: "/results" },
  { name: "ตรวจหวย", href: "/results" },
  { name: "สถิติหวย", href: "/lottery-stats" },
  { name: "เลขมงคล", href: "/auspicious-colors" },
  { name: "ทำนายฝัน", href: "/dreams" },
  { name: "พญานาค", href: "/sacred-symbols" },
  { name: "ท้าวเวสสุวรรณ", href: "/sacred-symbols" },
  { name: "สีมงคล", href: "/auspicious-colors" },
  { name: "ดวงวันนี้", href: "/horoscope" },
  { name: "วอลเปเปอร์มงคล", href: "/wallpapers" },
  { name: "พิกัดสายมู", href: "/sacred-places" },
  { name: "ข่าวหวยล่าสุด", href: "/news" },
] as const;

export function normalizeTag(value: string) {
  return value.replace(/^#/, "").replace(/\s+/g, " ").trim();
}

export function tagSlug(value: string) {
  return normalizeTag(value).replace(/\s+/g, "-");
}

export function tagPath(value: string) {
  return `/tag/${encodeURIComponent(tagSlug(value))}`;
}

function uniqueTags(tags: string[]) {
  const seen = new Set<string>();
  const result: string[] = [];
  for (const tag of tags.map(normalizeTag).filter(Boolean)) {
    const key = tag.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    result.push(tag);
  }
  return result;
}

function deriveFeedTags(story: FeedStory) {
  const tags = [...story.tags, story.kicker, "ข่าวหวยล่าสุด"];
  const text = `${story.title} ${story.summary}`;
  if (text.includes("แม่น้ำหนึ่ง")) tags.push("แม่น้ำหนึ่ง");
  if (/หวย|สลาก|ผลรางวัล/.test(text)) tags.push("หวยรัฐบาล", "ผลหวย");
  if (/แนวทาง|เลขเด็ด/.test(text)) tags.push("แนวทางหวย");
  return uniqueTags(tags);
}

function storyItem(item: Story, href: string, kind: string, fallbackTags: string[]): TaggedItem {
  return {
    href,
    title: item.title,
    summary: item.summary,
    kind,
    category: item.kicker,
    tags: uniqueTags([...(item.tags ?? []), ...fallbackTags, item.kicker]),
    publishedAt: item.publishedAt,
  };
}

export async function getTaggedItems(): Promise<TaggedItem[]> {
  const newsItems = (await getSiteNewsStories()).map((item) => {
    if ("images" in item) {
      const story = item as FeedStory;
      return {
        href: `/news/${story.slug}`,
        title: story.title,
        summary: story.summary,
        kind: "ข่าวสาร",
        category: story.kicker,
        tags: deriveFeedTags(story),
        publishedAt: story.publishedAt,
        image: story.images[0]
          ? {
              src: story.images[0].url,
              alt: story.images[0].alt || story.title,
              width: story.images[0].width,
              height: story.images[0].height,
            }
          : undefined,
      } satisfies TaggedItem;
    }
    const story = item as Story;
    return storyItem(story, `/news/${story.slug}`, "ข่าวสาร", localNewsTags[story.slug] ?? ["ข่าวหวยล่าสุด"]);
  });

  return [
    ...newsItems,
    {
      href: gloGuidePath,
      title: gloGuideTitle,
      summary: gloGuideDescription,
      kind: "บทความ",
      category: "ความรู้สลาก",
      tags: uniqueTags(localArticleTags["government-lottery-guide"] ?? ["หวยรัฐบาล"]),
      publishedAt: gloGuidePublishedAt,
      image: {
        src: gloGuideCover.src,
        alt: gloGuideCover.alt,
        width: gloGuideCover.width,
        height: gloGuideCover.height,
      },
    },
    ...articles.map((item) => ({
      ...storyItem(item, `/articles/${item.slug}`, "บทความ", localArticleTags[item.slug] ?? [item.kicker]),
      image: item.figures?.[0]
        ? {
            src: item.figures[0].src,
            alt: item.figures[0].alt,
            width: item.figures[0].width,
            height: item.figures[0].height,
          }
        : undefined,
    })),
    ...(await getArticleFeedStories()).map((item) => ({
      href: `/articles/${item.slug}`,
      title: item.title,
      summary: item.summary,
      kind: "บทความ",
      category: item.kicker,
      tags: uniqueTags([...item.tags, item.kicker]),
      publishedAt: item.publishedAt,
      image: item.images[0]
        ? {
            src: item.images[0].url,
            alt: item.images[0].alt || item.title,
            width: item.images[0].width,
            height: item.images[0].height,
          }
        : undefined,
    })),
    ...dreams.map((item) => ({
      href: `/dreams/${item.slug}`,
      title: item.title,
      summary: item.summary,
      kind: "ทำนายฝัน",
      category: "ทำนายฝัน",
      tags: uniqueTags(item.tags),
      publishedAt: "2026-12-20",
      image: item.image,
    })),
  ];
}

export async function getTagRecords(): Promise<TagRecord[]> {
  const items = await getTaggedItems();
  const counts = new Map<string, { name: string; count: number }>();
  for (const item of items) {
    for (const tag of item.tags) {
      const slug = tagSlug(tag);
      const current = counts.get(slug);
      counts.set(slug, { name: current?.name ?? tag, count: (current?.count ?? 0) + 1 });
    }
  }
  return [...counts.entries()]
    .map(([slug, value]) => ({
      name: value.name,
      slug,
      count: value.count,
      indexable: value.count >= 2,
      href: `/tag/${encodeURIComponent(slug)}`,
    }))
    .sort((left, right) => right.count - left.count || left.name.localeCompare(right.name, "th"));
}

export async function getItemsForTag(slug: string) {
  const decoded = decodeURIComponent(slug);
  const items = await getTaggedItems();
  return items.filter((item) => item.tags.some((tag) => tagSlug(tag) === decoded));
}

export async function getRelatedItems(currentHref: string, category: string, tags: string[], limit = 3) {
  const items = await getTaggedItems();
  const tagSet = new Set(tags.map(tagSlug));
  return items
    .filter((item) => item.href !== currentHref)
    .map((item) => ({
      item,
      score:
        (item.category === category ? 2 : 0) + item.tags.filter((tag) => tagSet.has(tagSlug(tag))).length,
    }))
    .filter((entry) => entry.score > 0)
    .sort((left, right) => right.score - left.score)
    .slice(0, limit)
    .map((entry) => entry.item);
}

export function tagsForLocalStory(slug: string, kind: "news" | "article") {
  return uniqueTags(kind === "news" ? (localNewsTags[slug] ?? []) : (localArticleTags[slug] ?? []));
}
