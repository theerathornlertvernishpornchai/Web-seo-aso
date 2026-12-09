import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "นโยบายการเผยแพร่",
  description: "วิธีแยกข่าว แนวทางเลข โฆษณา และผลรางวัลทางการบนเว็บเจ๊นุ๊กบารมีมหาเฮง",
  alternates: { canonical: "/policy" },
};

export default function PolicyPage() {
  return (
    <main className="shell page">
      <header className="page-head">
      <p className="kicker">การเผยแพร่</p>
      <h1>นโยบายการเผยแพร่</h1>
      </header>
      <p>ข่าวบนเว็บนี้ดึงจาก News Intake ตามสิทธิ์ของคีย์เจ๊นุ๊ก เมื่อคีย์พร้อม รายการจะมาจากฟีดโดยไม่ต้องแก้หน้า</p>
      <p>แนวทางเลขเป็นบันทึกสิ่งที่เผยแพร่แล้ว พร้อมแหล่ง วันที่ และงวด ไม่การันตีผลรางวัล และไม่เปิดรับแทงหรือขายสลาก</p>
      <p>
        ช่องที่มีป้ายพื้นที่โฆษณาแยกจากเนื้อหา ผลรางวัลที่ใช้ยืนยันตัวเลขคือประกาศของ{" "}
        <a href={site.gloUrl}>สำนักงานสลากกินแบ่งรัฐบาล</a>
      </p>
    </main>
  );
}
