import Link from "next/link";
import type { Metadata } from "next";
import { AdSlot } from "@/components/ad-slot";
import { getFeedStories } from "@/lib/feed";
import { formatThaiDate } from "@/lib/format";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "ข่าวสาร",
  description: `ข่าวสารล่าสุดของ${site.name}`,
  alternates: { canonical: "/news" },
};

export default async function NewsPage() {
  const stories = await getFeedStories();

  return (
    <main className="shell page">
      <header className="page-head">
        <p className="kicker">ข่าวสาร</p>
        <h1>ข่าวทั้งหมด</h1>
        <p>เรียงจากเรื่องล่าสุด แยกจากหน้าแนวทางเลข</p>
      </header>
      <AdSlot slot="news-inline" />
      {stories.length === 0 ? (
        <p className="empty">ยังไม่มีข่าวจากฟีด</p>
      ) : (
        <ul className="story-stack">
          {stories.map((item) => (
            <li key={item.slug}>
              <time dateTime={item.publishedAt}>{formatThaiDate(item.publishedAt)}</time>
              <h2>
                <Link href={`/news/${item.slug}`}>{item.title}</Link>
              </h2>
              <p>{item.summary}</p>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
