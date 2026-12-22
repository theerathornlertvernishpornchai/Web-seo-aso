import type { Metadata } from "next";
import Link from "next/link";
import { AdSlot } from "@/components/ad-slot";
import { getRecentDraws } from "@/lib/lottery";

export const metadata: Metadata = {
  title: "ผลย้อนหลัง",
  description: "ผลสลากกินแบ่งรัฐบาลย้อนหลังจากประกาศของสำนักงานสลากกินแบ่งรัฐบาล",
  alternates: { canonical: "/archive" },
};

export default async function ArchivePage() {
  const draws = await getRecentDraws();

  return (
    <main className="shell page">
      <header className="page-head">
        <p className="kicker">ประกาศทางการ</p>
        <h1>ผลย้อนหลัง</h1>
        <p>แต่ละแถวคือผลที่ API ของสำนักงานสลากกินแบ่งรัฐบาลส่งกลับมา</p>
      </header>
      <AdSlot slot="archive-draw" size="inline" />
      {draws.length === 0 ? (
        <p className="empty">ยังดึงผลย้อนหลังไม่ได้</p>
      ) : (
        <ul className="story-stack">
          {draws.map((draw) => (
            <li key={draw.date}>
              <time dateTime={draw.date}>{draw.label}</time>
              <h2>
                <Link href={`/results?d=${draw.date.slice(8)}&m=${draw.date.slice(5, 7)}&y=${draw.date.slice(0, 4)}`}>
                  รางวัลที่ 1 {draw.prizes.first}
                </Link>
              </h2>
              <p>
                ท้าย 2 ตัว {draw.prizes.back2} · หน้า 3 ตัว {draw.prizes.front3.join(" ")} · ท้าย 3 ตัว {draw.prizes.back3.join(" ")}
              </p>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
