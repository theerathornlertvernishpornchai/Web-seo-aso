import { notFound } from "next/navigation";
import { AdSlot, Container } from "@/components/ui";
import { Breadcrumbs, JsonLd } from "@/components/editorial";
import { articles, getArticle } from "@/lib/content";
import { formatThaiDate } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl, site } from "@/lib/site";

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  return pageMetadata({
    title: article.title,
    description: article.summary,
    path: `/articles/${article.slug}`,
    type: "article",
    publishedTime: article.publishedAt,
  });
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  return (
    <Container className="pb-12 sm:pb-16">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: article.title,
          description: article.summary,
          datePublished: article.publishedAt,
          dateModified: article.updatedAt,
          inLanguage: "th",
          author: { "@type": "Person", name: site.name },
          mainEntityOfPage: absoluteUrl(`/articles/${article.slug}`),
          image: absoluteUrl(site.portrait),
        }}
      />
      <Breadcrumbs
        items={[
          { href: "/", label: "หน้าแรก" },
          { href: "/articles", label: "บทความ" },
          { label: article.kicker },
        ]}
      />
      <article className="mx-auto mt-8 max-w-3xl">
        <p className="text-xs tracking-[0.2em] text-gold uppercase">{article.kicker}</p>
        <h1 className="mt-3 text-4xl leading-tight font-semibold text-burgundy">{article.title}</h1>
        <p className="mt-4 text-sm text-charcoal/60">เผยแพร่ {formatThaiDate(article.publishedAt)}</p>
        <p className="mt-6 text-lg leading-8">{article.summary}</p>
        <div className="my-8">
          <AdSlot slot="article-inline" size="inline" />
        </div>
        <div className="space-y-5 leading-8">
          {article.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </article>
    </Container>
  );
}
