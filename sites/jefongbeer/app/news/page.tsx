import Link from "next/link";
import type { Metadata } from "next";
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
    <main className="news-panel">
      <div className="news-panel-inner">
        <p className="nav-links">
          <Link href="/">← หน้าแรก</Link>
        </p>
        <div className="section-head">
          <p className="kicker">ข่าวสาร</p>
          <h1>ข่าวทั้งหมด</h1>
        </div>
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
      </div>
    </main>
  );
}
