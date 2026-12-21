import Link from "next/link";
import { Container } from "@/components/ui";
import { Breadcrumbs, PageIntro } from "@/components/editorial";
import { articles, publishedGuides } from "@/lib/content";
import { getArticleFeedStories } from "@/lib/feed";
import { gloGuidePath, gloGuideTitle } from "@/lib/government-lottery-guide";
import { dreams } from "@/lib/dreams";
import { getSiteNewsStories } from "@/lib/lottery-news";
import { archivePathForDraw, getRecentDraws } from "@/lib/lottery";
import { pageMetadata } from "@/lib/seo";
import { allNav } from "@/lib/site";
import { wallpapers } from "@/lib/wallpapers";

export const metadata = pageMetadata({
  title: "แผนผังเว็บ",
  description: "แผนผังหน้าเว็บแม่น้ำหนึ่ง รวมเครื่องมือมงคล ข่าว แนวทางเลข ผลสลาก บทความ และหน้านโยบาย",
  path: "/site-map",
});

export default async function SiteMapPage() {
  const stories = await getSiteNewsStories();
  const feedArticles = await getArticleFeedStories();
  const draws = await getRecentDraws(12);
  const guides = publishedGuides();

  return (
    <Container className="pb-12 sm:pb-16">
      <Breadcrumbs items={[{ href: "/", label: "หน้าแรก" }, { label: "แผนผังเว็บ" }]} />
      <div className="mt-8">
        <PageIntro
          eyebrow="แผนผังเว็บ"
          title="หน้าทั้งหมดในคลัง"
          lede="ใช้หน้านี้ไล่โครงสร้างเว็บ เครื่องมือมงคล ข่าว งวดย้อนหลัง และหน้านโยบายได้จากที่เดียว"
        />
      </div>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold text-burgundy">หน้าหลัก</h2>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {allNav.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="text-ruby underline underline-offset-4">
                {item.label}
              </Link>
            </li>
          ))}
          <li>
            <Link href="/search" className="text-ruby underline underline-offset-4">
              ค้นหา
            </Link>
          </li>
          <li>
            <Link href="/dreams" className="text-ruby underline underline-offset-4">
              ทำนายฝัน
            </Link>
          </li>
          <li>
            <Link href="/lottery-stats" className="text-ruby underline underline-offset-4">
              สถิติหวย
            </Link>
          </li>
          <li>
            <Link href="/contact" className="text-ruby underline underline-offset-4">
              ติดต่อ
            </Link>
          </li>
          <li>
            <Link href="/policy" className="text-ruby underline underline-offset-4">
              นโยบาย
            </Link>
          </li>
          <li>
            <Link href="/terms" className="text-ruby underline underline-offset-4">
              ข้อกำหนด
            </Link>
          </li>
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold text-burgundy">ข่าวสาร</h2>
        <ul className="mt-4 grid gap-2">
          {stories.slice(0, 20).map((item) => (
            <li key={item.slug}>
              <Link href={`/news/${item.slug}`} className="hover:text-ruby">
                {item.title}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold text-burgundy">แนวทางเลข</h2>
        {guides.length === 0 ? (
          <p className="mt-4 text-charcoal/75">ยังไม่มีรายการที่ขึ้นคลังได้</p>
        ) : (
          <ul className="mt-4 grid gap-2">
            {guides.map((item) => (
              <li key={item.slug}>
                <Link href={`/guides/${item.slug}`} className="hover:text-ruby">
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold text-burgundy">งวดย้อนหลังล่าสุด</h2>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {draws.map((draw) => (
            <li key={draw.date}>
              <Link href={archivePathForDraw(draw.date)} className="hover:text-ruby">
                งวด {draw.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold text-burgundy">ทำนายฝัน</h2>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {dreams.map((item) => (
            <li key={item.slug}>
              <Link href={`/dreams/${item.slug}`} className="hover:text-ruby">
                {item.title}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold text-burgundy">วอลเปเปอร์</h2>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {wallpapers.map((item) => (
            <li key={item.slug}>
              <Link href={`/wallpapers/${item.slug}`} className="hover:text-ruby">
                {item.title}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold text-burgundy">บทความ</h2>
        <ul className="mt-4 grid gap-2">
          <li>
            <Link href={gloGuidePath} className="hover:text-ruby">
              {gloGuideTitle}
            </Link>
          </li>
          {feedArticles.map((item) => (
            <li key={`feed-${item.slug}`}>
              <Link href={`/articles/${item.slug}`} className="hover:text-ruby">
                {item.title}
              </Link>
            </li>
          ))}
          {articles.map((item) => (
            <li key={item.slug}>
              <Link href={`/articles/${item.slug}`} className="hover:text-ruby">
                {item.title}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </Container>
  );
}
