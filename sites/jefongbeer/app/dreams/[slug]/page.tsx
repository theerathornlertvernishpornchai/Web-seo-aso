import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { dreamNotice, dreams, getDream } from "@/lib/dreams";
type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return dreams.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = getDream(slug);
  if (!item) return { title: "ไม่พบเรื่องฝัน", robots: { index: false, follow: true } };
  return { title: item.title, description: item.summary, alternates: { canonical: `/dreams/${item.slug}` } };
}

export default async function DreamDetailPage({ params }: Props) {
  const { slug } = await params;
  const item = getDream(slug);
  if (!item) notFound();
  return (
    <main className="news-desk mu-page">
      <div className="desk-wrap">
        <p className="desk-kicker"><Link href="/dreams">ทำนายฝัน</Link></p>
        <h1>{item.title}</h1>
        <p>{item.meaning}</p>
        {item.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        <article className="mu-card">
          <h2>แนวทางเลขตามความเชื่อ</h2>
          <p>สองตัว {item.luckyTwo.join(" · ")}</p>
          <p>สามตัว {item.luckyThree.join(" · ")}</p>
          <p>{dreamNotice}</p>
        </article>
      </div>
    </main>
  );
}
