import { articles } from "@/lib/content";
import { getArticleFeedStories } from "@/lib/feed";
import { getSiteNewsStories } from "@/lib/lottery-news";
import { absoluteUrl, site } from "@/lib/site";

function escapeXml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

export async function GET() {
  const stories = (await getSiteNewsStories()).slice(0, 30);
  const feedArticles = await getArticleFeedStories();
  const items = [
    ...stories.map((item) => ({
      title: item.title,
      href: `/news/${item.slug}`,
      date: item.publishedAt,
      summary: item.summary,
    })),
    ...feedArticles.map((item) => ({
      title: item.title,
      href: `/articles/${item.slug}`,
      date: item.publishedAt,
      summary: item.summary,
    })),
    ...articles.map((item) => ({
      title: item.title,
      href: `/articles/${item.slug}`,
      date: item.publishedAt,
      summary: item.summary,
    })),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${escapeXml(site.name)}</title>
    <link>${escapeXml(site.url)}</link>
    <description>${escapeXml(site.description)}</description>
    <language>th</language>
    ${items
      .map(
        (item) => `<item>
      <title>${escapeXml(item.title)}</title>
      <link>${escapeXml(absoluteUrl(item.href))}</link>
      <guid>${escapeXml(absoluteUrl(item.href))}</guid>
      <pubDate>${escapeXml(new Date(item.date).toUTCString())}</pubDate>
      <description>${escapeXml(item.summary)}</description>
    </item>`,
      )
      .join("\n")}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=300",
    },
  });
}
