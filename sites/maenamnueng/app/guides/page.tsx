import Link from "next/link";
import { AdSlot, Container } from "@/components/ui";
import { Breadcrumbs, PageIntro, SampleNotice } from "@/components/editorial";
import { getDraw, guides, sampleNotice } from "@/lib/content";
import { formatThaiDate } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "แนวทางเลขที่เผยแพร่",
  description:
    "คลังแนวทางเลขที่แม่น้ำหนึ่งเคยเผยแพร่ แยกตามงวด พร้อมวันที่และแหล่งอ้างอิงให้ตรวจสอบได้",
  path: "/guides",
});

export default function GuidesPage() {
  return (
    <Container className="py-10 sm:py-14">
      <Breadcrumbs items={[{ href: "/", label: "หน้าแรก" }, { label: "แนวทางเลข" }]} />
      <div className="mt-8">
        <PageIntro
          eyebrow="แนวทางเลข"
          title="แนวทางเลขที่เคยเผยแพร่"
          lede="แต่ละรายการคือบันทึกเลขที่ปรากฏในแหล่งสาธารณะก่อนวันออกรางวัล มีงวด วันที่ และแหล่งกำกับ เลขเหล่านี้ไม่ใช่คำรับรองผล"
        />
      </div>
      <div className="mt-8">
        <SampleNotice text={sampleNotice} />
      </div>
      <ul className="mt-8 grid gap-5">
        {guides.map((guide) => {
          const draw = getDraw(guide.drawId);
          return (
            <li key={guide.slug} className="border border-gold/50 bg-white p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-charcoal/60">
                <span>{draw ? `งวด ${draw.label}` : guide.drawId}</span>
                <time dateTime={guide.publishedAt}>{formatThaiDate(guide.publishedAt)}</time>
              </div>
              <h2 className="mt-3 text-2xl leading-snug font-semibold text-burgundy">
                <Link href={`/guides/${guide.slug}`} className="hover:text-ruby">
                  {guide.title}
                </Link>
              </h2>
              <p className="mt-3 leading-7 text-charcoal/75">{guide.summary}</p>
              <dl className="mt-5 grid gap-4 sm:grid-cols-2">
                <div>
                  <dt className="text-xs tracking-[0.14em] text-gold uppercase">เลขท้าย 2 ตัว</dt>
                  <dd className="mt-1 text-2xl tracking-[0.16em] text-charcoal">
                    {guide.twoDigit.join("  ")}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs tracking-[0.14em] text-gold uppercase">เลข 3 ตัว</dt>
                  <dd className="mt-1 text-2xl tracking-[0.08em] text-charcoal">
                    {guide.threeDigit.join("  ")}
                  </dd>
                </div>
              </dl>
              <p className="mt-4 text-sm text-charcoal/60">
                {guide.sources.length} แหล่งอ้างอิง · {guide.sources[0]?.publisher}
              </p>
            </li>
          );
        })}
      </ul>
      <div className="mt-8">
        <AdSlot slot="guides-inline" size="inline" />
      </div>
    </Container>
  );
}
