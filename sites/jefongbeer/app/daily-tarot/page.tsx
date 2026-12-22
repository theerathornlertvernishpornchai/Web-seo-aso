import type { Metadata } from "next";
import { connection } from "next/server";
import { TarotPick } from "@/components/mu-client";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "ไพ่ประจำวัน",
  description: `ไพ่ประจำวันเพื่อทบทวนตัวเอง สำหรับผู้อ่าน${site.name}`,
  alternates: { canonical: "/daily-tarot" },
};

export default async function TarotPage() {
  await connection();
  return (
    <main className="news-desk mu-page">
      <div className="desk-wrap">
        <p className="desk-kicker">ไพ่ประจำวัน</p>
        <h1>เปิดไพ่เพื่อข้อคิด</h1>
        <img className="mu-banner" src="/art/cards/tarot.webp" alt="ภาพประกอบไพ่ประจำวัน" width={1400} height={900} />
        <p>ไพ่ของวันนี้เลือกจากวันที่ปัจจุบัน เพื่อความบันเทิงและการทบทวนตัวเอง</p>
        <TarotPick />
      </div>
    </main>
  );
}
