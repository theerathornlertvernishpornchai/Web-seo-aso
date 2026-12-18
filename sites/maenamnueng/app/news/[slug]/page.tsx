import Link from "next/link";
import { notFound } from "next/navigation";
import { AdSlot, Container } from "@/components/ui";
import { Breadcrumbs, JsonLd } from "@/components/editorial";
import { getDraw, getNewsItem, news } from "@/lib/content";
import { getFeedStories, getFeedStory } from "@/lib/feed";
import { formatThaiDate, visibleKicker } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl, site } from "@/lib/site";

export function generateStaticParams() {
  return news.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = (await getFeedStory(slug)) ?? getNewsItem(slug);
  if (!item) return {};
  return pageMetadata({
    title: item.title,
    description: item.summary,
    path: `/news/${item.slug}`,
    type: "article",
    publishedTime: item.publishedAt,
  });
}

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = (await getFeedStory(slug)) ?? getNewsItem(slug);
  if (!item) notFound();
  const draw = "drawId" in item && item.drawId ? getDraw(item.drawId) : undefined;
  const images = "images" in item ? item.images : [];
  const sources = "sources" in item ? item.sources : [];
  const related = (await getFeedStories()).filter((story) => story.slug !== item.slug).slice(0, 3);

  return (
    <Container className="pb-12 sm:pb-16">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "NewsArticle",
          headline: item.title,
          description: item.summary,
          datePublished: item.publishedAt,
          dateModified: item.updatedAt,
          inLanguage: "th",
          mainEntityOfPage: absoluteUrl(`/news/${item.slug}`),
          author: { "@type": "Person", name: site.name },
          publisher: { "@type": "Organization", name: site.name },
          image: images[0]?.url ?? absoluteUrl(site.portrait),
        }}
      />
      <Breadcrumbs
        items={[
          { href: "/", label: "หน้าแรก" },
          { href: "/news", label: "ข่าวสาร" },
          { label: visibleKicker(item.kicker) || "ข่าว" },
        ]}
      />
      <article className="mx-auto mt-8 max-w-3xl">
        {visibleKicker(item.kicker) ? (
          <p className="text-xs tracking-[0.2em] text-gold uppercase">{visibleKicker(item.kicker)}</p>
        ) : null}
        <h1 className="mt-3 text-4xl leading-tight font-semibold text-burgundy">{item.title}</h1>
        <p className="mt-4 text-sm text-charcoal/60">
          เผยแพร่ {formatThaiDate(item.publishedAt)}
          {item.updatedAt !== item.publishedAt
            ? ` · แก้ไข ${formatThaiDate(item.updatedAt)}`
            : null}
        </p>
        <p className="mt-6 text-lg leading-8 text-charcoal/80">{item.summary}</p>
        <div className="my-8">
          <AdSlot slot="news-article" size="inline" />
        </div>
        {images.length > 0 ? (
          <div className="mt-6 space-y-4">
            {images.map((image) => (
              <img
                key={image.url}
                src={image.url}
                alt={item.title}
                width={image.width}
                height={image.height}
                className="w-full"
              />
            ))}
          </div>
        ) : null}
        <div className="mt-6 space-y-5 text-base leading-8">
          {item.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        {sources.length > 0 ? (
          <ul className="mt-8 space-y-2 border-t border-gold pt-4 text-sm">
            {sources.map((source) => (
              <li key={`${source.name}-${source.url ?? ""}`}>
                {source.url ? (
                  <a href={source.url} className="text-ruby underline underline-offset-4" rel="noreferrer">
                    {source.name}
                  </a>
                ) : (
                  source.name
                )}
              </li>
            ))}
          </ul>
        ) : null}
        {draw ? (
          <p className="mt-8 border-t border-gold pt-4 text-sm">
            งวดที่เกี่ยวข้อง{" "}
            <Link href={`/archive/${draw.id}`} className="text-ruby underline underline-offset-4">
              {draw.label}
            </Link>
          </p>
        ) : null}
        {related.length > 0 ? (
          <section className="mt-10 border-t border-gold pt-4">
            <h2 className="text-lg font-semibold text-burgundy">ข่าวที่เกี่ยวข้อง</h2>
            <ul className="mt-3 space-y-2">
              {related.map((story) => (
                <li key={story.slug}>
                  <Link href={`/news/${story.slug}`} className="text-ruby underline underline-offset-4">
                    {story.title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </article>
    </Container>
  );
}
