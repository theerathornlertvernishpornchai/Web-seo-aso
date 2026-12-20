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

type Props = { searchParams: Promise<{ page?: string }> };

export default async function NewsPage({ searchParams }: Props) {
  const page = Math.max(1, Number((await searchParams).page) || 1);
  const pageSize = 10;
  const all = await getFeedStories();
  const stories = all.slice((page - 1) * pageSize, page * pageSize);
  const pages = Math.ceil(all.length / pageSize);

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
      {pages > 1 ? (
        <nav className="stage-links" aria-label="หน้าข่าว">
          {page > 1 ? <Link href={page === 2 ? "/news" : `/news?page=${page - 1}`}>หน้าก่อน</Link> : null}
          <span>
            หน้า {page} จาก {pages}
          </span>
          {page < pages ? <Link href={`/news?page=${page + 1}`}>หน้าถัดไป</Link> : null}
        </nav>
      ) : null}
    </main>
  );
}
