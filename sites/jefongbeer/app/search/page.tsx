import type { Metadata } from "next";
import Link from "next/link";
import { getFeedStories } from "@/lib/feed";
import { guides } from "@/lib/site";

export const metadata: Metadata = {
  title: "ค้นหา",
  robots: { index: false, follow: true },
  alternates: { canonical: "/search" },
};

type Props = { searchParams: Promise<{ q?: string }> };

export default async function SearchPage({ searchParams }: Props) {
  const query = ((await searchParams).q ?? "").trim();
  const needle = query.toLowerCase();
  const stories = query ? await getFeedStories() : [];
  const newsHits = stories.filter((item) => `${item.title} ${item.summary}`.toLowerCase().includes(needle));
  const guideHits = query
    ? guides.filter((item) => `${item.draw} ${item.note} ${item.source}`.toLowerCase().includes(needle))
    : [];

  return (
    <main className="result-stage">
      <div className="shell result-wrap">
        <p className="kicker">ค้นหา</p>
        <h1>ค้นข่าวและแนวทาง</h1>
        <form action="/search" className="foam-form">
          <label>
            คำค้น
            <input name="q" defaultValue={query} />
          </label>
          <button type="submit">ค้นหา</button>
        </form>
        {query ? (
          <>
            {newsHits.map((item) => (
              <p key={item.slug}>
                <Link href={`/news/${item.slug}`}>{item.title}</Link>
              </p>
            ))}
            {guideHits.map((item) => (
              <p key={item.draw}>
                <Link href="/guides">{item.draw}</Link>
              </p>
            ))}
            {newsHits.length + guideHits.length === 0 ? <p>ไม่พบรายการที่ตรงกับคำค้น</p> : null}
          </>
        ) : (
          <p>พิมพ์คำค้นเพื่อดูข่าวและแนวทางเลข</p>
        )}
      </div>
    </main>
  );
}
