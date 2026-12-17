import Link from "next/link";
import type { Metadata } from "next";
import { AdSlot } from "@/components/ad-slot";
import { getFeedStories } from "@/lib/feed";
import { formatThaiDate } from "@/lib/format";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `ข่าวสาร | ${site.name}`,
  description: `ข่าวสารล่าสุดของ${site.name}`,
};

export default async function NewsPage() {
  const stories = await getFeedStories().catch(() => []);

  return (
    <main className="shell page">
      <header className="page-head">
        <p className="kicker">ข่าวสาร</p>
        <h1>ข่าวทั้งหมด</h1>
        <p>รายการจากฟีด News Intake ของเจ๊นุ๊กบารมีมหาเฮง เรียงจากเรื่องล่าสุด</p>
      </header>
      <AdSlot slot="news-inline" />
      {stories.length === 0 ? (
          <p className="empty">ยังไม่มีข่าวจากฟีด</p>
        ) : (
          <ul className="news-list">
            {stories.map((item) => (
              <li key={item.slug}>
                <time dateTime={item.publishedAt}>{formatThaiDate(item.publishedAt)}</time>
                <div>
                  <p className="meta">{item.kicker}</p>
                  <Link href={`/news/${item.slug}`}>{item.title}</Link>
                  <p className="summary">{item.summary}</p>
                </div>
              </li>
            ))}
          </ul>
        )}
    </main>
  );
}
