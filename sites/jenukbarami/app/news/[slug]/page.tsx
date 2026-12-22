import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getFeedStory } from "@/lib/feed";
import { formatThaiDate } from "@/lib/format";
import { AdSlot } from "@/components/ad-slot";
import { BackIcon } from "@/components/icons";
import { site } from "@/lib/site";
import { storyImage } from "@/lib/story-image";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = await getFeedStory(slug);
  if (!item) return { title: site.name, robots: { index: false, follow: true } };
  const canonical = `/news/${item.slug}`;
  const image = item.images[0];
  const picture = storyImage(item.images);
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
      images: [{ url: image?.url ?? picture, alt: item.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: item.title,
      description: item.summary,
      images: [image?.url ?? picture],
    },
  };
}

export default async function NewsDetailPage({ params }: Props) {
  const { slug } = await params;
  const item = await getFeedStory(slug);
  if (!item) notFound();
  const image = item.images[0];
  const picture = storyImage(item.images);
  const pageUrl = new URL(`/news/${item.slug}`, site.url).toString();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: item.title,
    description: item.summary,
    datePublished: item.publishedAt,
    dateModified: item.updatedAt,
    mainEntityOfPage: pageUrl,
    inLanguage: "th",
    image: image ? [image.url] : undefined,
    publisher: { "@type": "Organization", name: site.name, url: site.url },
  };

  return (
    <main className="band band-paper page">
      <article className="shell article">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <p className="nav-links">
          <Link href="/news"><BackIcon /> ข่าวทั้งหมด</Link>
        </p>
        <p className="meta">
          <time dateTime={item.publishedAt}>{formatThaiDate(item.publishedAt)}</time>
        </p>
        <h1>{item.title}</h1>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={picture}
          alt={item.title}
          className="article-image"
          width={image?.width ?? 1280}
          height={image?.height ?? 800}
        />
        <div className="article-body">
          {item.body.map((paragraph) => (
            <p key={paragraph.slice(0, 48)}>{paragraph}</p>
          ))}
        </div>
        <AdSlot slot="news-article" size="inline" />
        {item.sources.length > 0 ? (
          <footer className="sources">
            <p className="meta">แหล่งที่มา</p>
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
      </article>
    </main>
  );
}
