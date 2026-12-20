import { getNewsItem } from "@/lib/content";
import { getFeedStory } from "@/lib/feed";
import { getLotteryNewsItem } from "@/lib/lottery-news";
import { getNewsViews, incrementNewsViews } from "@/lib/news-views";
import { getSeoNewsArticle } from "@/lib/seo-news";

async function storyExists(slug: string) {
  if (getSeoNewsArticle(slug) || getLotteryNewsItem(slug) || getNewsItem(slug)) return true;
  return Boolean(await getFeedStory(slug));
}

function readSlug(value: unknown) {
  return typeof value === "string" && /^[a-z0-9-]{2,80}$/i.test(value) ? value : "";
}

export async function GET(request: Request) {
  const slug = readSlug(new URL(request.url).searchParams.get("slug"));
  if (!slug || !(await storyExists(slug))) return Response.json({ views: 0 }, { status: 404 });
  return Response.json({ views: getNewsViews(slug) });
}

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as { slug?: unknown } | null;
  const slug = readSlug(body?.slug);
  if (!slug || !(await storyExists(slug))) return Response.json({ views: 0 }, { status: 404 });
  return Response.json({ views: await incrementNewsViews(slug) });
}
