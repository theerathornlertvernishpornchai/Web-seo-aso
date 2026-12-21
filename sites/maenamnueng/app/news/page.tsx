import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { AdSlot, Container } from "@/components/ui";
import { Breadcrumbs, PageIntro } from "@/components/editorial";
import { NewsSkeleton } from "@/components/fetch-loading";
import { NewsCard } from "@/components/news-card";
import { NewsFeedButton } from "@/components/news-feed-button";
import { SearchIcon } from "@/components/icons";
import { visibleKicker } from "@/lib/format";
import { getSiteNewsStories } from "@/lib/lottery-news";
import { getUpcomingLotteryNewsTarget } from "@/lib/lottery-news-feed";
import { pageMetadata } from "@/lib/seo";

type Props = { searchParams: Promise<{ page?: string; category?: string; q?: string }> };

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const query = await searchParams;
  const page = Math.max(1, Number(query.page) || 1);
  const category = query.category ? decodeURIComponent(query.category) : "";
  const q = query.q?.trim() ?? "";
  const params = new URLSearchParams();
  if (category) params.set("category", category);
  if (q) params.set("q", q);
  if (page > 1) params.set("page", String(page));
  const path = params.toString() ? `/news?${params}` : "/news";
  const title = category
    ? page > 1
      ? `ข่าวหมวด${category} หน้า ${page}`
      : `ข่าวหมวด${category}`
    : page > 1
      ? `ข่าวสารและความเคลื่อนไหว หน้า ${page}`
      : "ข่าวสารและความเคลื่อนไหว";

  return pageMetadata({
    title,
    description:
      "รวมข่าวแนวทางหวยแม่น้ำหนึ่งรายงวดตั้งแต่ต้นปี 2569 จากแหล่งข่าวที่ตรวจสอบได้ พร้อมข่าวกองบรรณาธิการ",
    path,
  });
}

export default function NewsPage({ searchParams }: Props) {
  return (
    <Suspense fallback={<NewsSkeleton />}>
      <NewsBody searchParams={searchParams} />
    </Suspense>
  );
}

async function NewsBody({ searchParams }: Props) {
  const query = await searchParams;
  const page = Math.max(1, Number(query.page) || 1);
  const pageSize = 10;
  const all = await getSiteNewsStories();
  const categories = [...new Set(all.map((item) => visibleKicker(item.kicker) || "ข่าวสาร"))];
  const category = query.category ? decodeURIComponent(query.category) : "";
  const q = query.q?.trim() ?? "";
  const needle = q.toLowerCase();
  const filtered = all.filter((item) => {
    const matchCategory = !category || (visibleKicker(item.kicker) || "ข่าวสาร") === category;
    const haystack = `${item.title} ${item.summary} ${item.kicker} ${item.body.join(" ")}`.toLowerCase();
    const matchQuery = !needle || haystack.includes(needle);
    return matchCategory && matchQuery;
  });
  const start = (page - 1) * pageSize;
  const visible = filtered.slice(start, start + pageSize);
  const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const upcoming = await getUpcomingLotteryNewsTarget();
  const pageHref = (nextPage: number) => {
    const params = new URLSearchParams();
    if (category) params.set("category", category);
    if (q) params.set("q", q);
    if (nextPage > 1) params.set("page", String(nextPage));
    const text = params.toString();
    return text ? `/news?${text}` : "/news";
  };

  return (
    <Container className="pb-12 sm:pb-16">
      <Breadcrumbs items={[{ href: "/", label: "หน้าแรก" }, { label: "ข่าวสาร" }]} />
      <div className="mt-8">
        <PageIntro
          eyebrow="ข่าวสาร"
          title="ข่าวสารและความเคลื่อนไหว"
          lede="คลังข่าวแนวทางหวยแม่น้ำหนึ่งจัดงวดละ 1 ข่าว ตั้งแต่ต้นปี 2569 และมีหมวดหวย AI ที่สรุปเลขจากแนวทางปี 2569 ของงวดถัดไป"
        />
      </div>
      {upcoming ? (
        <div className="mt-6">
          <NewsFeedButton nextLabel={upcoming.label} />
        </div>
      ) : null}
      <form action="/news" className="list-search mt-6">
        {category ? <input type="hidden" name="category" value={category} /> : null}
        <label className="list-search-label" htmlFor="news-search">
          ค้นหาข่าว
        </label>
        <div className="list-search-row">
          <input
            id="news-search"
            name="q"
            type="search"
            defaultValue={q}
            placeholder="เช่น งวด 17 ธันวาคม หรือ Kapook"
            className="list-search-input"
          />
          <button type="submit" className="list-search-btn">
            <SearchIcon />
            ค้นหา
          </button>
        </div>
        <p className="list-search-count">
          {q ? `พบ ${filtered.length} ข่าวจากคำค้น “${q}”` : `แสดงข่าวทั้งหมด ${filtered.length} รายการ`}
        </p>
      </form>
      <nav className="news-category-nav mt-6" aria-label="หมวดข่าว">
        <Link href={q ? `/news?q=${encodeURIComponent(q)}` : "/news"} className={!category ? "is-active" : undefined}>
          ทั้งหมด
        </Link>
        {categories.map((item) => {
          const params = new URLSearchParams();
          params.set("category", item);
          if (q) params.set("q", q);
          return (
            <Link
              key={item}
              href={`/news?${params}`}
              className={category === item ? "is-active" : undefined}
            >
              {item}
            </Link>
          );
        })}
      </nav>
      {visible.length === 0 ? (
        <p className="mt-10">{q ? "ไม่พบข่าวตามคำค้นนี้" : "ไม่มีข่าวในหมวดนี้"}</p>
      ) : (
        <ul className="news-grid mt-8">
          {visible.map((item) => (
            <li key={item.slug}>
              <NewsCard
                href={`/news/${item.slug}`}
                title={item.title}
                summary={item.summary}
                kicker={item.kicker}
                publishedAt={item.publishedAt}
                image={
                  item.images[0]
                    ? {
                        src: item.images[0].url,
                        alt: item.images[0].alt || item.title,
                        width: item.images[0].width,
                        height: item.images[0].height,
                      }
                    : undefined
                }
              />
            </li>
          ))}
        </ul>
      )}
      {pages > 1 ? (
        <nav className="mt-6 flex gap-4 text-sm" aria-label="หน้าข่าว">
          {page > 1 ? <Link href={pageHref(page - 1)}>หน้าก่อน</Link> : null}
          <span>
            หน้า {page} จาก {pages}
          </span>
          {page < pages ? <Link href={pageHref(page + 1)}>หน้าถัดไป</Link> : null}
        </nav>
      ) : null}
      <div className="mt-8">
        <AdSlot slot="news-inline" size="inline" />
      </div>
    </Container>
  );
}
