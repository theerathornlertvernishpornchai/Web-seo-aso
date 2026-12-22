import Link from "next/link";
import { EmptyState, ErrorState, NewsCard } from "@/components/v2";
import { mentionsJeFongBeer } from "@/lib/about";
import { getFeedStoriesState } from "@/lib/feed";
import { storyImage } from "@/lib/story-image";

const MAX_RELATED = 3;

export async function AboutRelatedNews() {
  const feed = await getFeedStoriesState();

  if (feed.status === "error") {
    return (
      <ErrorState
        title="ยังโหลดข่าวที่เกี่ยวข้องไม่ได้"
        description="ขณะนี้ระบบข่าวยังไม่ตอบกลับ เนื้อหาประวัติด้านบนยังอ่านได้ตามปกติ ลองเปิดหน้านี้อีกครั้งในภายหลัง"
        action={<Link href="/news">ไปที่หน้าข่าวทั้งหมด</Link>}
      />
    );
  }

  const related = feed.stories
    .filter((story) => mentionsJeFongBeer(`${story.title} ${story.summary}`))
    .slice(0, MAX_RELATED);

  if (related.length === 0) {
    return (
      <EmptyState
        title="ยังไม่มีข่าวที่กล่าวถึงเจ๊ฟองเบียร์"
        description="เมื่อระบบข่าวมีเรื่องที่กล่าวถึงเจ๊ฟองเบียร์ รายการล่าสุดจะแสดงที่นี่พร้อมวันที่และแหล่งข่าว"
        action={<Link href="/news">ดูข่าวทั้งหมด</Link>}
      />
    );
  }

  return (
    <>
      <ul className="fbv2-about-news-grid">
        {related.map((item, index) => (
          <li key={item.slug}>
            <NewsCard
              href={`/news/${item.slug}`}
              title={item.title}
              summary={item.summary}
              publishedAt={item.publishedAt}
              kicker={item.kicker}
              imageUrl={storyImage(item.images, index)}
              imageAlt={item.title}
              imageWidth={item.images[0]?.width}
              imageHeight={item.images[0]?.height}
              source={item.sources[0]?.name}
            />
          </li>
        ))}
      </ul>
      <p className="fbv2-about-news-more">
        <Link href="/news">ดูข่าวทั้งหมด</Link>
      </p>
    </>
  );
}
