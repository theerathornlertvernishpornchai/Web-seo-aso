import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdSlot } from "@/components/ad-slot";
import { ArticleMedia } from "@/components/v2/article-media";
import { getFeedStoriesState, getFeedStoryLookup } from "@/lib/feed";
import { formatThaiDate } from "@/lib/format";
import { serializeJsonLd } from "@/lib/json-ld";
import { site } from "@/lib/site";
import { storyImage } from "@/lib/story-image";

type Props = { params: Promise<{ slug: string }> };

function unavailableError() {
  const error = new Error("NEWS_FEED_UNAVAILABLE");
  error.name = "NewsFeedUnavailableError";
  return error;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const lookup = await getFeedStoryLookup(slug);
  if (lookup.status !== "ok") {
    return {
      title: lookup.status === "unavailable" ? "ยังโหลดข่าวไม่ได้" : "ไม่พบข่าวนี้",
      robots: { index: false, follow: true },
    };
  }

  const item = lookup.story;
  const canonical = `/news/${item.slug}`;
  const image = item.images[0];
  return {
    title: item.title,
    description: item.summary,
    alternates: { canonical },
    openGraph: {
      title: item.title,
      description: item.summary,
      url: canonical,
      type: "article",
      publishedTime: item.publishedAt,
      modifiedTime: item.updatedAt,
      images: image ? [{ url: image.url, alt: item.title }] : undefined,
    },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      title: item.title,
      description: item.summary,
      images: image ? [image.url] : undefined,
    },
  };
}

export default async function NewsDetailPage({ params }: Props) {
  const { slug } = await params;
  const lookup = await getFeedStoryLookup(slug);
  if (lookup.status === "unavailable") throw unavailableError();
  if (lookup.status === "not_found" || lookup.status === "local_preview_without_credentials") notFound();

  const item = lookup.story;
  const feed = await getFeedStoriesState();
  const related = feed.status === "ready" ? feed.stories.filter((story) => story.slug !== item.slug).slice(0, 3) : [];
  const sourceName = item.sources[0]?.name;
  const image = item.images[0];
  const picture = storyImage(item.images);
  const pageUrl = new URL(`/news/${item.slug}`, site.url).toString();
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "NewsArticle",
        headline: item.title,
        description: item.summary,
        datePublished: item.publishedAt,
        dateModified: item.updatedAt,
        mainEntityOfPage: pageUrl,
        inLanguage: "th",
        image: image ? [image.url] : undefined,
        publisher: { "@type": "Organization", name: site.name, url: site.url },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "หน้าแรก", item: site.url },
          { "@type": "ListItem", position: 2, name: "ข่าวสาร", item: new URL("/news", site.url).toString() },
          { "@type": "ListItem", position: 3, name: item.title, item: pageUrl },
        ],
      },
    ],
  };

  return (
    <main className="fbv2-news-main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />
      <article className="fbv2-article">
        <nav className="fbv2-article-crumb" aria-label="เส้นทางหน้า">
          <Link href="/">หน้าแรก</Link>
          <span aria-hidden="true">/</span>
          <Link href="/news">ข่าวสาร</Link>
          <span className="fbv2-article-crumb-tail" aria-hidden="true">/</span>
          <span className="fbv2-article-crumb-tail fbv2-article-crumb-current" aria-current="page">
            {item.title}
          </span>
        </nav>
        <p className="fbv2-article-meta">
          <time dateTime={item.publishedAt}>{formatThaiDate(item.publishedAt)}</time>
          {sourceName ? <span>แหล่งข่าว {sourceName}</span> : null}
        </p>
        <h1>{item.title}</h1>
        {item.summary ? <p className="fbv2-article-summary">{item.summary}</p> : null}
        <ArticleMedia
          src={picture}
          alt={item.title}
          width={image?.width ?? 1280}
          height={image?.height ?? 800}
        />
        <div className="fbv2-article-body">
          {item.body.map((paragraph) => (
            <p key={paragraph.slice(0, 48)}>{paragraph}</p>
          ))}
        </div>
        <AdSlot slot="news-article" size="inline" />
        {item.sources.length > 0 ? (
          <footer className="fbv2-article-sources">
            <h2>แหล่งที่มา</h2>
            <ul>
              {item.sources.map((source) => (
                <li key={`${source.name}-${source.url ?? ""}`}>
                  {source.url ? (
                    <a href={source.url} rel="noopener noreferrer" target="_blank">
                      {source.name}
                    </a>
                  ) : (
                    source.name
                  )}
                </li>
              ))}
            </ul>
          </footer>
        ) : null}
        {related.length > 0 ? (
          <section className="fbv2-related" aria-labelledby="related-news-heading">
            <h2 id="related-news-heading">ข่าวอื่นล่าสุด</h2>
            <ul>
              {related.map((story) => (
                <li key={story.slug}>
                  <Link href={`/news/${story.slug}`}>{story.title}</Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
        <p className="fbv2-article-back">
          <Link href="/news">กลับไปหน้าข่าวทั้งหมด</Link>
        </p>
      </article>
    </main>
  );
}
