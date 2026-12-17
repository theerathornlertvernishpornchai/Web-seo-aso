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
    <main className="shell page">
      <header className="page-head">
        <p className="kicker">ประกาศทางการ</p>
        <h1>ตรวจผลสลาก</h1>
        <p>กรอกเลข 2, 3 หรือ 6 หลัก แล้วเทียบกับผลที่สำนักงานสลากกินแบ่งรัฐบาลเปิดผ่าน API ถ้าไม่ใส่วันที่ ระบบใช้งวดล่าสุด</p>
      </header>
      <form action="/results" className="check-form">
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
      {ticket ? (
        <p className="check-answer">{hits.length ? `ตรง${hits.map((hit) => ` ${hit.prize}`).join(" และ")}` : "ไม่ตรงรางวัลในช่องที่หน้านี้เทียบ"}</p>
      ) : null}
      {draw ? (
        <section className="leaf-board">
          <h2>งวด {draw.label}</h2>
          <p className="leaf-first">{draw.prizes.first}</p>
          <ul>
            <li>ข้างเคียงรางวัลที่ 1 {draw.prizes.adjacent.join(" · ")}</li>
            <li>หน้า 3 ตัว {draw.prizes.front3.join(" · ")}</li>
            <li>ท้าย 3 ตัว {draw.prizes.back3.join(" · ")}</li>
            <li>ท้าย 2 ตัว {draw.prizes.back2}</li>
          </ul>
          <a href={draw.pdfUrl || site.gloUrl} rel="noopener noreferrer">
            เปิดไฟล์ประกาศ
          </a>
        </section>
      ) : (
        <p className="empty">ไม่พบผลประกาศของวันที่นี้</p>
      )}
    </main>
  );
}
