import Link from "next/link";
import { Suspense } from "react";
import { Breadcrumbs, JsonLd, PageIntro } from "@/components/editorial";
import { FetchStatus } from "@/components/fetch-loading";
import { AdSlot, Container } from "@/components/ui";
import { archivePathForDraw } from "@/lib/lottery";
import { getLotteryStats, type NumberStat } from "@/lib/lottery-stats";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl, site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "สถิติหวยจากผลย้อนหลัง",
  description:
    "สรุปเลขท้าย 2 ตัว เลข 3 ตัว และเลขท้ายรางวัลที่ 1 จากผลประกาศย้อนหลังของสำนักงานสลากกินแบ่งรัฐบาล เพื่อดูความถี่ที่เคยออก ไม่ใช่การทำนายงวดถัดไป",
  path: "/lottery-stats",
});

const faqs = [
  {
    question: "สถิติหวยหน้านี้ทำนายงวดถัดไปได้หรือไม่",
    answer: "ไม่ได้ สถิติบอกเพียงว่าเลขใดเคยออกในช่วงที่นับ สลากแต่ละงวดเป็นอิสระต่อกัน และไม่รับประกันผลรางวัล",
  },
  {
    question: "ตัวเลขนับจากแหล่งใด",
    answer: "นับจากผลประกาศของสำนักงานสลากกินแบ่งรัฐบาลเท่านั้น หากดึงผลไม่สำเร็จ หน้านี้จะไม่ใส่เลขแทน",
  },
  {
    question: "ทำไมบางงวดเลขซ้ำจึงยังไม่ทำให้โอกาสสูงขึ้น",
    answer: "การที่เลขเคยออกบ่อยในช่วงสั้น ๆ ไม่ได้เปลี่ยนโอกาสของงวดถัดไป ใช้ดูย้อนหลังประกอบได้ แต่ไม่ควรใช้เป็นเหตุผลในการซื้อสลาก",
  },
];

function StatGrid({ items }: { items: NumberStat[] }) {
  return (
    <ul className="stats-grid mt-6">
      {items.map((item) => (
        <li key={item.number} className="stats-card">
          <span className="stats-number">{item.number}</span>
          <span>ออก {item.count} ครั้ง</span>
        </li>
      ))}
    </ul>
  );
}

export default function LotteryStatsPage() {
  return (
    <Container className="pb-12 sm:pb-16">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          url: absoluteUrl("/lottery-stats"),
          mainEntity: faqs.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: { "@type": "Answer", text: item.answer },
          })),
        }}
      />
      <Breadcrumbs items={[{ href: "/", label: "หน้าแรก" }, { label: "สถิติหวย" }]} />
      <div className="mt-8">
        <PageIntro
          eyebrow="สถิติหวย"
          title="ความถี่เลขจากผลย้อนหลัง"
          lede={`นับจากผลประกาศของ${site.gloName} เท่านั้น สถิติย้อนหลังไม่ทำนายงวดถัดไป และไม่ใช่แนวทางเลข`}
        />
      </div>
      <Suspense fallback={<FetchStatus label="กำลังดึงผลย้อนหลังจากสำนักงานสลากกินแบ่งรัฐบาล" />}>
        <LotteryStatsBody />
      </Suspense>
    </Container>
  );
}

async function LotteryStatsBody() {
  const { draws, back2, threeDigit, firstLastTwo, digits } = await getLotteryStats(24);

  if (draws.length === 0) {
    return <p className="mt-8">ยังดึงผลย้อนหลังจากสำนักงานสลากกินแบ่งรัฐบาลไม่ได้</p>;
  }

  return (
    <>
      <p className="mt-6 text-sm text-charcoal/70">ใช้ข้อมูลงวดล่าสุด {draws.length} งวด จากประกาศทางการ</p>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold text-burgundy">เลขท้าย 2 ตัวที่ออกบ่อย</h2>
        <p className="mt-2 leading-7 text-charcoal/75">นับเฉพาะเลขท้าย 2 ตัวของแต่ละงวด ในช่วงที่ดึงมาได้</p>
        <StatGrid items={back2.slice(0, 12)} />
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold text-burgundy">เลข 3 ตัวหน้าและท้าย</h2>
        <p className="mt-2 leading-7 text-charcoal/75">รวมเลขหน้า 3 ตัวและเลขท้าย 3 ตัวของแต่ละงวด</p>
        <StatGrid items={threeDigit.slice(0, 12)} />
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold text-burgundy">เลขท้ายรางวัลที่ 1</h2>
        <p className="mt-2 leading-7 text-charcoal/75">ตัดสองหลักท้ายของรางวัลที่ 1 เพื่อดูว่าเคยซ้ำหรือไม่</p>
        <StatGrid items={firstLastTwo.slice(0, 12)} />
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold text-burgundy">หลัก 0 ถึง 9 ที่พบบ่อย</h2>
        <p className="mt-2 leading-7 text-charcoal/75">นับจากเลขท้าย 2 ตัวและเลขท้ายรางวัลที่ 1</p>
        <StatGrid items={digits} />
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold text-burgundy">ผลรายงวดที่ใช้คำนวณ</h2>
        <ol className="mt-4 space-y-2 text-sm leading-7">
          {draws.map((draw) => (
            <li key={draw.date}>
              <Link href={archivePathForDraw(draw.date)} className="text-ruby underline underline-offset-4">
                งวด {draw.label}
              </Link>
              {` · รางวัลที่ 1 ${draw.prizes.first} · เลขท้าย 2 ตัว ${draw.prizes.back2}`}
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold text-burgundy">คำถามเกี่ยวกับสถิติหวย</h2>
        <div className="mt-4 divide-y divide-gold/40 border-y border-gold/40">
          {faqs.map((item) => (
            <details key={item.question} className="py-5">
              <summary className="cursor-pointer text-lg font-medium text-burgundy">{item.question}</summary>
              <p className="mt-3 max-w-3xl leading-8 text-charcoal/80">{item.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <div className="mt-8">
        <AdSlot slot="lottery-stats-inline" size="inline" />
      </div>
      <p className="mt-8 flex flex-wrap gap-4">
        <Link href="/results" className="text-ruby underline underline-offset-4">
          ตรวจผลสลากจากประกาศทางการ
        </Link>
        <Link href="/auspicious-calendar" className="text-ruby underline underline-offset-4">
          ดูวันหวยออกในปฏิทิน
        </Link>
        <Link href="/news?category=%E0%B8%AB%E0%B8%A7%E0%B8%A2%20AI" className="text-ruby underline underline-offset-4">
          อ่านข่าวหวย AI จากแนวทางปี 2569
        </Link>
      </p>
    </>
  );
}
