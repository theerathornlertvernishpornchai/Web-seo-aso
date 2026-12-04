import Link from "next/link";
import { notFound } from "next/navigation";
import { AdSlot, Container } from "@/components/ui";
import { Breadcrumbs, JsonLd } from "@/components/editorial";
import { getDraw, getNewsItem, news } from "@/lib/content";
import { formatThaiDate } from "@/lib/format";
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
  const item = getNewsItem(slug);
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
  const item = getNewsItem(slug);
  if (!item) notFound();
  const draw = item.drawId ? getDraw(item.drawId) : undefined;

  return (
    <Container className="py-10 sm:py-14">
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
          image: absoluteUrl(site.portrait),
        }}
      />
      <Breadcrumbs
        items={[
          { href: "/", label: "หน้าแรก" },
          { href: "/news", label: "ข่าวสาร" },
          { label: item.kicker },
        ]}
      />
      <article className="mx-auto mt-8 max-w-3xl">
        <p className="text-xs tracking-[0.2em] text-gold uppercase">{item.kicker}</p>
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
        <div className="space-y-5 text-base leading-8">
          {item.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        {draw ? (
          <p className="mt-8 border-t border-gold pt-4 text-sm">
            งวดที่เกี่ยวข้อง{" "}
            <Link href={`/archive/${draw.id}`} className="text-ruby underline underline-offset-4">
              {draw.label}
            </Link>
          </p>
        ) : null}
      </article>
    </Container>
  );
}
