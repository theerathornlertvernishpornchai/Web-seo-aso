import type { Metadata } from "next";
import Link from "next/link";
import { getRecentDraws } from "@/lib/lottery";

export const metadata: Metadata = {
  title: "ผลย้อนหลัง",
  description: "ผลสลากกินแบ่งรัฐบาลย้อนหลังจากประกาศของสำนักงานสลากกินแบ่งรัฐบาล",
  alternates: { canonical: "/archive" },
};

export default async function ArchivePage() {
  const draws = await getRecentDraws();

  return (
    <main className="result-stage">
      <div className="shell result-wrap">
        <p className="kicker">ประกาศทางการ</p>
        <h1>ผลย้อนหลัง</h1>
        <p className="result-lede">แต่ละแถวคือผลที่ API ของสำนักงานสลากกินแบ่งรัฐบาลส่งกลับมา</p>
        {draws.length === 0 ? (
          <p>ยังดึงผลย้อนหลังไม่ได้</p>
        ) : (
          <section className="foam-result">
            {draws.map((draw) => (
              <p key={draw.date}>
                <Link href={`/results?d=${draw.date.slice(8)}&m=${draw.date.slice(5, 7)}&y=${draw.date.slice(0, 4)}`}>
                  {draw.label} · รางวัลที่ 1 {draw.prizes.first}
                </Link>
                <span>
                  {" "}
                  · ท้าย 2 ตัว {draw.prizes.back2}
                </span>
              </p>
            ))}
          </section>
        )}
      </div>
    </main>
  );
}
