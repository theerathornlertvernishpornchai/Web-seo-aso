"use client";

import Link from "next/link";

export default function NewsDetailError({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="fbv2-news-main">
      <div className="fbv2-state" role="alert">
        <h1>ยังโหลดข่าวนี้ไม่ได้</h1>
        <p>ขณะนี้ยังเปิดรายละเอียดข่าวไม่ได้ เพราะแหล่งข่าวตอบไม่สำเร็จชั่วคราว ไม่ได้หมายความว่าข่าวนี้ถูกลบแล้ว</p>
        <p>
          <button type="button" className="fbv2-btn fbv2-btn-primary" onClick={() => reset()}>
            ลองอีกครั้ง
          </button>
        </p>
        <p>
          <Link href="/news">กลับไปหน้าข่าวทั้งหมด</Link>
        </p>
      </div>
    </main>
  );
}
