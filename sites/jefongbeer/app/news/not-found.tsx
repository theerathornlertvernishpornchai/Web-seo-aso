import Link from "next/link";

export default function NewsNotFound() {
  return (
    <main className="fbv2-news-main">
      <div className="fbv2-state">
        <h1>ไม่พบหน้าข่าวนี้</h1>
        <p>หน้ารายการข่าวที่ต้องการไม่มีอยู่ กลับไปที่หน้าข่าวล่าสุด</p>
        <p>
          <Link href="/news">กลับไปหน้าข่าวทั้งหมด</Link>
        </p>
      </div>
    </main>
  );
}
