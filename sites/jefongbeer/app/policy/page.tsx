import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "นโยบายการเผยแพร่",
  description: "วิธีแยกข่าว แนวทางเลข และผลรางวัลทางการบนเว็บเจ๊ฟองเบียร์",
  alternates: { canonical: "/policy" },
};

export default function PolicyPage() {
  return (
    <main className="shell page">
      <header className="page-head">
        <p className="kicker">การเผยแพร่</p>
        <h1>นโยบายการเผยแพร่</h1>
      </header>
      <div className="prose">
        <p>ข่าวบนเว็บนี้ดึงจาก News Intake ตามสิทธิ์ของคีย์เจ๊ฟองเบียร์ เมื่อคีย์พร้อม รายการจะมาจากฟีดโดยไม่ต้องแก้หน้า</p>
        <p>แนวทางเลขเป็นบันทึกสิ่งที่สำนักข่าวเขียนถึง พร้อมแหล่ง วันที่ และงวด ไม่การันตีผลรางวัล และไม่เปิดรับแทงหรือขายสลาก</p>
        <p>เว็บไม่ขายข้อมูลส่วนตัวของผู้ชม และไม่ขอเลขบัตรหรือรหัสผ่าน</p>
        <p>
          ผลรางวัลที่ใช้ยืนยันตัวเลขคือประกาศของ <a href={site.gloUrl}>สำนักงานสลากกินแบ่งรัฐบาล</a>
        </p>
      </div>
    </main>
  );
}
