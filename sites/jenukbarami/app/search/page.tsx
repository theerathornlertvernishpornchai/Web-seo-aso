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
    <main className="shell page">
      <header className="page-head">
        <p className="kicker">ค้นหา</p>
        <h1>ค้นข่าวและแนวทาง</h1>
      </header>
      <form action="/search" className="check-form">
        <label>
          คำค้น
          <input name="q" defaultValue={query} />
        </label>
        <button type="submit">ค้นหา</button>
      </form>
      {query ? (
        <>
          <ul className="story-stack">
            {newsHits.map((item) => (
              <li key={item.slug}>
                <Link className="story-card-link" href={`/news/${item.slug}`}>
                  <h2>{item.title}</h2>
                  <p>{item.summary}</p>
                </Link>
              </li>
            ))}
          </ul>
          <ul className="story-stack">
            {guideHits.map((item) => (
              <li key={item.draw}>
                <h2>
                  <Link href="/guides">{item.draw}</Link>
                </h2>
                <p>{item.note}</p>
              </li>
            ))}
          </ul>
          {newsHits.length + guideHits.length === 0 ? <p className="empty">ไม่พบรายการที่ตรงกับคำค้น</p> : null}
        </>
      ) : (
        <p>พิมพ์คำค้นเพื่อดูข่าวและแนวทางเลข</p>
      )}
    </main>
  );
}
