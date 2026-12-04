import Link from "next/link";
import { Container } from "@/components/ui";
import { Breadcrumbs, PageIntro, SampleNotice } from "@/components/editorial";
import { draws, getGuidesForDraw, sampleNotice } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "ข้อมูลย้อนหลังแยกตามงวด",
  description:
    "คลังย้อนหลังของแม่น้ำหนึ่งแยกตามงวดสลากกินแบ่งรัฐบาล รวมผลรางวัล แนวทางเลข และข่าวของแต่ละงวด",
  path: "/archive",
});

export default function ArchivePage() {
  const years = [...new Set(draws.map((draw) => draw.id.slice(0, 4)))];

  return (
    <Container className="py-10 sm:py-14">
      <Breadcrumbs items={[{ href: "/", label: "หน้าแรก" }, { label: "ย้อนหลัง" }]} />
      <div className="mt-8">
        <PageIntro
          eyebrow="ย้อนหลัง"
          title="ข้อมูลย้อนหลังแยกตามงวด"
          lede="หนึ่งการ์ดคืองวดหนึ่งงวด เปิดแล้วจะเห็นผลรางวัลถ้าประกาศแล้ว และแนวทางเลขที่เผยแพร่ไว้ก่อนวันออกรางวัล"
        />
      </div>
      <div className="mt-8">
        <SampleNotice text={sampleNotice} />
      </div>
      {years.map((year) => (
        <section key={year} className="mt-10">
          <h2 className="text-sm tracking-[0.2em] text-gold uppercase">พ.ศ. {year}</h2>
          <ul className="mt-4 divide-y divide-gold/40 border-y border-gold/40">
            {draws
              .filter((draw) => draw.id.startsWith(year))
              .map((draw) => {
                const guideCount = getGuidesForDraw(draw.id).length;
                return (
                  <li key={draw.id}>
                    <Link
                      href={`/archive/${draw.id}`}
                      className="grid gap-2 py-5 sm:grid-cols-[1fr_auto] sm:items-center"
                    >
                      <span>
                        <span className="block text-xl font-medium text-burgundy">{draw.label}</span>
                        <span className="mt-1 block text-sm text-charcoal/65">
                          {draw.status === "announced" ? "มีผลในคลัง" : "รอประกาศผล"} · แนวทางเลข{" "}
                          {guideCount} รายการ
                        </span>
                      </span>
                      <span className="text-sm text-ruby">เปิดงวด</span>
                    </Link>
                  </li>
                );
              })}
          </ul>
        </section>
      ))}
    </Container>
  );
}
