import Link from "next/link";
import type { Metadata } from "next";
import { AdSlot } from "@/components/ad-slot";
import { getFeedStories } from "@/lib/feed";
import { formatThaiDate } from "@/lib/format";
import { site } from "@/lib/site";
import { storyImage } from "@/lib/story-image";

type Props = { searchParams: Promise<{ page?: string }> };

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const page = Math.max(1, Number((await searchParams).page) || 1);
  const title = page > 1 ? `ข่าวสาร หน้า ${page}` : "ข่าวสาร";
  const description =
    page > 1 ? `ข่าวสารล่าสุดของ${site.name} หน้า ${page}` : `ข่าวสารล่าสุดของ${site.name}`;
  const canonical = page > 1 ? `/news?page=${page}` : "/news";
  return {
    title,
    description,
    alternates: { canonical },
    openGraph: { title, description, url: canonical },
  };
}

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
        <p>เรียงจากเรื่องล่าสุด แยกจากหน้าแนวทางเลข แต่ละเรื่องมีภาพประกอบและวันที่</p>
      </header>
      <AdSlot slot="news-inline" />
      {stories.length === 0 ? (
        <p className="empty">ยังไม่มีข่าวจากฟีด</p>
      ) : (
        <ul className="story-stack story-stack-media">
          {stories.map((item, index) => (
            <li key={item.slug}>
              <Link className="story-card-link" href={`/news/${item.slug}`}>
                <span className="story-picture">
                  <img src={storyImage(item.images, index)} alt="" width={640} height={400} loading="lazy" />
                </span>
                <span className="story-card-body">
                  <time dateTime={item.publishedAt}>{formatThaiDate(item.publishedAt)}</time>
                  <h2>{item.title}</h2>
                  <p>{item.summary}</p>
                </span>
              </Link>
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
