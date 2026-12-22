import type { Metadata } from "next";
import { HoroscopePick } from "@/components/mu-client";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "ดวงและข้อคิด",
  description: `ข้อคิดประจำวันสำหรับผู้อ่าน${site.name}`,
  alternates: { canonical: "/horoscope" },
};

export default function HoroscopePage() {
  return (
    <main className="news-desk mu-page">
      <div className="desk-wrap">
        <p className="desk-kicker">ดวงและข้อคิด</p>
        <h1>ข้อคิดประจำวัน</h1>
        <img className="mu-banner" src="/art/cards/reflection.webp" alt="ภาพประกอบข้อคิด" width={1400} height={900} />
        <p>เลือกหัวข้อแล้วอ่านคลังข้อคิด ใช้ทบทวนตัวเอง ไม่ใช่คำทำนาย</p>
        <HoroscopePick />
      </div>
    </main>
  );
}
