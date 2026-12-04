import Link from "next/link";
import { AdSlot, Container } from "@/components/ui";
import { DrawResult } from "@/components/draw-result";
import { Breadcrumbs, PageIntro, SampleNotice } from "@/components/editorial";
import { draws, latestAnnouncedDraw, sampleNotice } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "ผลสลากกินแบ่งรัฐบาล",
  description:
    "สรุปผลสลากกินแบ่งรัฐบาลรางวัลที่ 1 เลขหน้า 3 ตัว เลขท้าย 3 ตัว และเลขท้าย 2 ตัว พร้อมลิงก์ประกาศของสำนักงานสลากกินแบ่งรัฐบาล",
  path: "/results",
});

export default function ResultsPage() {
  const latest = latestAnnouncedDraw();
  const previous = draws.filter((draw) => draw.status === "announced" && draw.id !== latest?.id);

  return (
    <Container className="py-10 sm:py-14">
      <Breadcrumbs items={[{ href: "/", label: "หน้าแรก" }, { label: "ผลสลาก" }]} />
      <div className="mt-8">
        <PageIntro
          eyebrow="ผลสลาก"
          title="ผลสลากกินแบ่งรัฐบาล"
          lede="หน้านี้สรุปช่องที่คนตรวจบ่อยของแต่ละงวด รายการรางวัลฉบับเต็มยึดประกาศของสำนักงานสลากกินแบ่งรัฐบาล"
        />
      </div>
      <p className="mt-6 text-sm leading-7">
        แหล่งผลรางวัลทางการ:{" "}
        <a
          href={site.gloUrl}
          className="text-ruby underline underline-offset-4"
          rel="noopener noreferrer"
          target="_blank"
        >
          {site.gloName}
        </a>
      </p>
      <div className="mt-6">
        <SampleNotice text={sampleNotice} />
      </div>
      {latest?.prizes ? (
        <section className="mt-8">
          <h2 className="text-2xl font-semibold text-burgundy">งวดล่าสุด · {latest.label}</h2>
          <div className="mt-4">
            <DrawResult prizes={latest.prizes} />
          </div>
          <Link
            href={`/archive/${latest.id}`}
            className="mt-4 inline-block text-sm text-ruby underline underline-offset-4"
          >
            ดูแนวทางเลขของงวดนี้
          </Link>
        </section>
      ) : null}
      <div className="my-8">
        <AdSlot slot="results-inline" size="inline" />
      </div>
      <section>
        <h2 className="text-2xl font-semibold text-burgundy">งวดก่อนหน้า</h2>
        <ul className="mt-4 grid gap-4 md:grid-cols-2">
          {previous.map((draw) => (
            <li key={draw.id} className="border border-gold/50 p-5">
              <h3 className="text-lg font-medium text-burgundy">{draw.label}</h3>
              {draw.prizes ? (
                <p className="mt-3 text-sm leading-7 text-charcoal/80">
                  รางวัลที่ 1 {draw.prizes.first}
                  <br />
                  หน้า 3 ตัว {draw.prizes.front3.join(" · ")}
                  <br />
                  ท้าย 3 ตัว {draw.prizes.back3.join(" · ")}
                  <br />
                  ท้าย 2 ตัว {draw.prizes.back2}
                </p>
              ) : null}
              <Link
                href={`/archive/${draw.id}`}
                className="mt-3 inline-block text-sm text-ruby underline underline-offset-4"
              >
                เปิดหน้างวด
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </Container>
  );
}
