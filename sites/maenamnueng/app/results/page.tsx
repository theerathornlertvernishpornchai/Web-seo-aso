import { AdSlot, Container } from "@/components/ui";
import { DrawResult } from "@/components/draw-result";
import { Breadcrumbs, PageIntro } from "@/components/editorial";
import { checkTicket, getLatestLottery, getLotteryByDate } from "@/lib/lottery";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "ผลสลากกินแบ่งรัฐบาล",
  description: "ตรวจเลขกับผลประกาศจริงของสำนักงานสลากกินแบ่งรัฐบาล งวดล่าสุดและงวดที่ระบุวันที่",
  path: "/results",
});

type Props = { searchParams: Promise<{ n?: string; d?: string; m?: string; y?: string }> };

export default async function ResultsPage({ searchParams }: Props) {
  const query = await searchParams;
  const ticket = (query.n ?? "").replace(/\D/g, "").slice(0, 6);
  const draw =
    query.d && query.m && query.y
      ? await getLotteryByDate(query.d, query.m, query.y)
      : await getLatestLottery();
  const hits = draw && ticket ? checkTicket(ticket, draw) : [];
  const checked = Boolean(ticket);

  return (
    <Container className="pb-12 sm:pb-16">
      <Breadcrumbs items={[{ href: "/", label: "หน้าแรก" }, { label: "ผลสลาก" }]} />
      <div className="mt-8">
        <PageIntro
          eyebrow="ประกาศทางการ"
          title="ตรวจผลสลากกินแบ่งรัฐบาล"
          lede="ตัวเลขในหน้านี้ดึงจาก API เปิดของสำนักงานสลากกินแบ่งรัฐบาล ไม่ใช่ชุดตัวอย่าง"
        />
      </div>
      <form action="/results" className="mt-8 grid gap-3 border border-gold/50 bg-ivory p-5 sm:grid-cols-[1fr_5rem_5rem_6rem_auto] sm:items-end">
        <label className="grid gap-1 text-sm">
          เลขสลาก 2, 3 หรือ 6 หลัก
          <input name="n" defaultValue={ticket} inputMode="numeric" maxLength={6} className="border border-gold/60 bg-white px-3 py-2 text-lg tracking-[0.2em]" />
        </label>
        <label className="grid gap-1 text-sm">
          วัน
          <input name="d" defaultValue={query.d ?? ""} inputMode="numeric" placeholder="17" className="border border-gold/60 bg-white px-3 py-2" />
        </label>
        <label className="grid gap-1 text-sm">
          เดือน
          <input name="m" defaultValue={query.m ?? ""} inputMode="numeric" placeholder="12" className="border border-gold/60 bg-white px-3 py-2" />
        </label>
        <label className="grid gap-1 text-sm">
          ปี ค.ศ. หรือ พ.ศ.
          <input name="y" defaultValue={query.y ?? ""} inputMode="numeric" placeholder="2569" className="border border-gold/60 bg-white px-3 py-2" />
        </label>
        <button className="btn-gold" type="submit">
          ตรวจ
        </button>
      </form>
      {checked ? (
        <p className="mt-4 text-lg">
          {hits.length > 0 ? `เลข ${ticket} ตรง ${hits.map((hit) => hit.prize).join(" และ ")}` : `เลข ${ticket} ไม่ตรงรางวัลในช่องที่หน้านี้เทียบ`}
        </p>
      ) : null}
      {draw ? (
        <section className="mt-8">
          <h2 className="text-2xl font-semibold text-burgundy">งวด {draw.label}</h2>
          <p className="mt-2 text-sm">
            <a href={draw.pdfUrl || site.gloUrl} className="text-ruby underline underline-offset-4" rel="noopener noreferrer" target="_blank">
              ไฟล์ประกาศของสำนักงานสลากกินแบ่งรัฐบาล
            </a>
          </p>
          <div className="mt-4">
            <DrawResult prizes={draw.prizes} />
          </div>
        </section>
      ) : (
        <p className="mt-8">ไม่พบผลประกาศของวันที่ที่ระบุ หรือยังดึงข้อมูลจากสำนักงานสลากไม่ได้</p>
      )}
      <div className="my-8">
        <AdSlot slot="results-inline" size="inline" />
      </div>
    </Container>
  );
}
