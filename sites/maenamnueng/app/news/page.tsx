import Link from "next/link";
import { AdSlot, Container } from "@/components/ui";
import { Breadcrumbs, PageIntro } from "@/components/editorial";
import { news } from "@/lib/content";
import { getFeedStories } from "@/lib/feed";
import { formatThaiDate, visibleKicker } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "ข่าวสารและความเคลื่อนไหว",
  description:
    "ข่าวสารและความเคลื่อนไหวล่าสุดของแม่น้ำหนึ่ง ปฏิทินงวดสลากกินแบ่งรัฐบาล และบันทึกของกองบรรณาธิการ",
  path: "/news",
});

export default async function NewsPage() {
  const feed = await getFeedStories();
  const [lead, ...rest] = feed.length > 0 ? feed : news;

  return (
    <Container className="pb-12 sm:pb-16">
      <Breadcrumbs items={[{ href: "/", label: "หน้าแรก" }, { label: "ข่าวสาร" }]} />
      <div className="mt-8">
        <PageIntro
          eyebrow="ข่าวสาร"
          title="ข่าวสารและความเคลื่อนไหว"
          lede="รวมความเคลื่อนไหวที่เกี่ยวกับงวด ปฏิทินประกาศผล และวิธีที่คลังข้อมูลถูกปรับปรุง แยกจากหน้าแนวทางเลขและหน้าผลรางวัล"
        />
      </div>
      <article className="mt-10 border-t border-burgundy pt-8">
        {visibleKicker(lead.kicker) ? (
          <p className="text-xs tracking-[0.18em] text-gold uppercase">{visibleKicker(lead.kicker)}</p>
        ) : null}
        <h2 className="mt-3 max-w-3xl text-3xl leading-snug font-semibold sm:text-4xl">
          <Link href={`/news/${lead.slug}`} className="hover:text-ruby">
            {lead.title}
          </Link>
        </h2>
        <p className="mt-3 text-sm text-charcoal/60">{formatThaiDate(lead.publishedAt)}</p>
        <p className="mt-4 max-w-3xl text-lg leading-8 text-charcoal/80">{lead.summary}</p>
      </article>
      <ul className="mt-10 divide-y divide-gold/40 border-y border-gold/40">
        {rest.map((item) => (
          <li key={item.slug} className="grid gap-2 py-6 sm:grid-cols-[11rem_1fr]">
            <time dateTime={item.publishedAt} className="text-sm text-charcoal/60">
              {formatThaiDate(item.publishedAt)}
            </time>
            <div>
              {visibleKicker(item.kicker) ? (
                <p className="text-xs tracking-[0.16em] text-gold uppercase">{visibleKicker(item.kicker)}</p>
              ) : null}
              <h2 className="text-xl leading-8">
                <Link href={`/news/${item.slug}`} className="hover:text-ruby">
                  {item.title}
                </Link>
              </h2>
              <p className="mt-2 text-sm leading-7 text-charcoal/75">{item.summary}</p>
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-8">
        <AdSlot slot="news-inline" size="inline" />
      </div>
    </Container>
  );
}
