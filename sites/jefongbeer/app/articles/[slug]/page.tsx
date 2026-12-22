import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdSlot } from "@/components/ad-slot";
import { getSiteArticle, siteArticles } from "@/lib/stories";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return siteArticles.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getSiteArticle(slug);
  if (!article) return { title: "ไม่พบบทความ" };
  return { title: article.title, description: article.summary, alternates: { canonical: `/articles/${article.slug}` } };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getSiteArticle(slug);
  if (!article) notFound();
  return (
    <main className="news-desk mu-page">
      <div className="desk-wrap">
        <p className="desk-kicker">{article.kicker}</p>
        <h1>{article.title}</h1>
        {article.image ? <img className="story-hero" src={article.image.src} alt={article.image.alt} width={1400} height={900} /> : null}
        {article.body.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <AdSlot slot="article-inline" size="inline" />
        <p>
          <Link href="/articles">กลับไปเรื่องราวทั้งหมด</Link>
        </p>
      </div>
    </main>
  );
}
