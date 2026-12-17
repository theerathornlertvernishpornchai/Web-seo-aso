import type { Metadata } from "next";
import { checkTicket, getLatestLottery, getLotteryByDate } from "@/lib/lottery";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "ตรวจผลสลาก",
  description: "ตรวจเลขกับผลประกาศจริงของสำนักงานสลากกินแบ่งรัฐบาล",
  alternates: { canonical: "/results" },
};

type Props = { searchParams: Promise<{ n?: string; d?: string; m?: string; y?: string }> };

export default async function ResultsPage({ searchParams }: Props) {
  const query = await searchParams;
  const ticket = (query.n ?? "").replace(/\D/g, "").slice(0, 6);
  const draw = query.d && query.m && query.y ? await getLotteryByDate(query.d, query.m, query.y) : await getLatestLottery();
  const hits = draw && ticket ? checkTicket(ticket, draw) : [];

  return (
    <main className="result-stage">
      <div className="shell result-wrap">
        <p className="kicker">ประกาศทางการ</p>
        <h1>ตรวจผลสลาก</h1>
        <p className="result-lede">ใส่เลขแล้วเทียบกับงวดที่สำนักงานสลากกินแบ่งรัฐบาลประกาศ เว้นวันที่ว่างไว้เพื่อใช้งวดล่าสุด</p>
        <form action="/results" className="foam-form">
          <label>
            เลขสลาก
            <input name="n" defaultValue={ticket} inputMode="numeric" maxLength={6} />
          </label>
          <label>
            วัน
            <input name="d" defaultValue={query.d ?? ""} inputMode="numeric" placeholder="17" />
          </label>
          <label>
            เดือน
            <input name="m" defaultValue={query.m ?? ""} inputMode="numeric" placeholder="12" />
          </label>
          <label>
            ปี ค.ศ.
            <input name="y" defaultValue={query.y ?? ""} inputMode="numeric" placeholder="2026" />
          </label>
          <button type="submit">ตรวจ</button>
        </form>
        {ticket ? <p className="foam-answer">{hits.length ? hits.map((hit) => hit.prize).join(" · ") : "ไม่ตรงรางวัลในช่องที่หน้านี้เทียบ"}</p> : null}
        {draw ? (
          <section className="foam-result">
            <h2>งวด {draw.label}</h2>
            <p className="foam-first">{draw.prizes.first}</p>
            <div>
              <span>ข้างเคียง {draw.prizes.adjacent.join(" ")}</span>
              <span>หน้า 3 ตัว {draw.prizes.front3.join(" ")}</span>
              <span>ท้าย 3 ตัว {draw.prizes.back3.join(" ")}</span>
              <span>ท้าย 2 ตัว {draw.prizes.back2}</span>
            </div>
            <a href={draw.pdfUrl || site.gloUrl} rel="noopener noreferrer">
              ไฟล์ประกาศ
            </a>
          </section>
        ) : (
          <p>ไม่พบผลประกาศของวันที่นี้</p>
        )}
      </div>
    </main>
  );
}
