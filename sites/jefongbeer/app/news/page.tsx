import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { AdSlot } from "@/components/ad-slot";
import { EmptyState, ErrorState, NewsCard } from "@/components/v2";
import { getAds, pickBanner } from "@/lib/ads";
import { getFeedStoriesState } from "@/lib/feed";
import { serializeJsonLd } from "@/lib/json-ld";
import { site } from "@/lib/site";

type Props = { searchParams: Promise<{ page?: string | string[] }> };

function parsePage(value: string | string[] | undefined) {
  if (value === undefined) return 1;
  if (typeof value !== "string" || !/^[1-9]\d{0,5}$/.test(value)) return null;
  return Number(value);
}

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const page = parsePage((await searchParams).page) ?? 1;
  const title = page > 1 ? `ข่าวสาร หน้า ${page}` : "ข่าวสาร";
  const description =
    page > 1
      ? `ข่าวสารล่าสุดของ${site.name} หน้า ${page} เรียงจากเรื่องล่าสุด`
      : `ข่าวสารล่าสุดของ${site.name} เรียงจากเรื่องล่าสุด แยกจากหน้าแนวทางเลข`;
  const canonical = page > 1 ? `/news?page=${page}` : "/news";

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title: `${title} | ${site.name}`,
      description,
      url: canonical,
      type: "website",
      images: [{ url: site.portrait, alt: site.portraitAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${site.name}`,
      description,
      images: [site.portrait],
    },
  };
}

export default async function NewsPage({ searchParams }: Props) {
  const rawPage = (await searchParams).page;
  const page = parsePage(rawPage);
  if (page === null || rawPage === "1") permanentRedirect("/news");

  const pageSize = 10;
  const feed = await getFeedStoriesState();
  const pages = Math.ceil(feed.stories.length / pageSize);
  if (feed.status !== "error" && page > Math.max(1, pages)) notFound();
  const stories = feed.stories.slice((page - 1) * pageSize, page * pageSize);
  const { banners } = await getAds();
  const hasAd = Boolean(pickBanner(banners, "news-inline")?.image_url);
  const canonicalPath = page > 1 ? `/news?page=${page}` : "/news";
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: page > 1 ? `ข่าวสาร หน้า ${page}` : "ข่าวทั้งหมด",
    url: new URL(canonicalPath, site.url).toString(),
    isPartOf: { "@type": "WebSite", name: site.name, url: site.url },
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "หน้าแรก", item: site.url },
        { "@type": "ListItem", position: 2, name: "ข่าวสาร", item: new URL("/news", site.url).toString() },
      ],
    },
  };

  return (
    <main className="fbv2-news-main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />
      <header className="fbv2-news-head">
        <p className="fbv2-kicker">ข่าวสาร</p>
        <h1>ข่าวทั้งหมด</h1>
        <p>เรียงจากเรื่องล่าสุด พร้อมวันที่และแหล่งที่มา แยกจากหน้าแนวทางเลข</p>
      </header>
      {hasAd ? <AdSlot slot="news-inline" /> : null}
      {feed.status === "error" ? (
        <ErrorState
          title="ยังโหลดรายการข่าวไม่ได้"
          description="ขณะนี้ยังแสดงรายการข่าวไม่ได้ ลองเปิดหน้านี้อีกครั้งในภายหลัง"
          action={<Link href="/">กลับหน้าแรก</Link>}
        />
      ) : stories.length === 0 ? (
        <EmptyState
          title="ยังไม่มีข่าวจากฟีด"
          description="เมื่อมีข่าวที่เผยแพร่แล้ว รายการจะปรากฏที่นี่พร้อมวันที่และแหล่งที่มา"
          action={<Link href="/">กลับหน้าแรก</Link>}
        />
      ) : (
        <>
        <h2 className="fbv2-news-list-heading">รายการข่าวล่าสุด</h2>
        <ul className="fbv2-news-grid">
          {stories.map((item) => (
            <li key={item.slug}>
              <NewsCard
                href={`/news/${item.slug}`}
                title={item.title}
                summary={item.summary}
                publishedAt={item.publishedAt}
                kicker={item.kicker}
                imageUrl={item.images[0]?.url}
                imageAlt=""
                imageWidth={item.images[0]?.width}
                imageHeight={item.images[0]?.height}
                source={item.sources[0]?.name}
              />
            </li>
          ))}
        </ul>
        </>
      )}
      {feed.status === "ready" && pages > 1 ? (
        <nav className="fbv2-news-pager" aria-label="หน้าข่าว">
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
