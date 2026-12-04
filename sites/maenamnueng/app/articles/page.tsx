import Link from "next/link";
import { Container } from "@/components/ui";
import { Breadcrumbs, PageIntro } from "@/components/editorial";
import { articles } from "@/lib/content";
import { formatThaiDate } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "บทความ",
  description:
    "บทความวิธีอ่านแนวทางเลข วิธีดูผลสลากกินแบ่งรัฐบาล และหลักการแยกข่าวกับตัวเลขของแม่น้ำหนึ่ง",
  path: "/articles",
});

export default function ArticlesPage() {
  return (
    <Container className="py-10 sm:py-14">
      <Breadcrumbs items={[{ href: "/", label: "หน้าแรก" }, { label: "บทความ" }]} />
      <div className="mt-8">
        <PageIntro
          eyebrow="บทความ"
          title="บทความที่เกี่ยวข้อง"
          lede="บทความอธิบายวิธีอ่านคลังข้อมูล ไม่ได้เพิ่มเลขใหม่ และไม่แทนที่ประกาศผลทางการ"
        />
      </div>
      <ul className="mt-10 grid gap-8">
        {articles.map((article) => (
          <li key={article.slug} className="border-t border-burgundy pt-6">
            <p className="text-xs tracking-[0.16em] text-gold uppercase">{article.kicker}</p>
            <h2 className="mt-2 text-3xl leading-snug font-semibold">
              <Link href={`/articles/${article.slug}`} className="hover:text-ruby">
                {article.title}
              </Link>
            </h2>
            <p className="mt-2 text-sm text-charcoal/60">{formatThaiDate(article.publishedAt)}</p>
            <p className="mt-3 max-w-3xl leading-8 text-charcoal/80">{article.summary}</p>
          </li>
        ))}
      </ul>
    </Container>
  );
}
