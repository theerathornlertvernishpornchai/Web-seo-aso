import Link from "next/link";

export default function NewsDetailNotFound() {
  return (
    <main className="fbv2-news-main">
      <div className="fbv2-state">
        <h1>ไม่พบข่าวนี้</h1>
        <p>ไม่พบรายละเอียดข่าวที่ต้องการ หรือรายการนี้ไม่มีในฟีดข่าว</p>
        <p>
          <Link href="/news">กลับไปหน้าข่าวทั้งหมด</Link>
        </p>
      </div>
    </main>
  );
}
