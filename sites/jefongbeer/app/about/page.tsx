import type { Metadata } from "next";
import { site, timeline } from "@/lib/site";

export const metadata: Metadata = {
  title: "ประวัติ",
  description: "เรื่องสาธารณะของเจ๊ฟองเบียร์ที่สำนักข่าวบันทึกไว้ ตั้งแต่เพจ 888 จนถึงไลฟ์งวดที่เลขท้ายสองตัวออก 92",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <main className="shell page">
      <header className="page-head">
        <p className="kicker">ประวัติสาธารณะ</p>
        <h1>{site.name}</h1>
        <p>
          สื่อกระแสหลักไม่ได้ยืนยันชื่อจริงหรือวันเกิด สิ่งที่ตรวจได้คือบทบาทผู้ให้แนวทางเลขผ่านเพจเฟซบุ๊ก เจ๊ฟองเบียร์ 888
          และไลฟ์สด เมขลาซึ่งเก็บข่าวถึงงวด 16 ตุลาคม 2569 นับได้ 116 งวด และย้ำว่าจำนวนเลขที่ตรงยังอยู่ในช่วงที่โชคทำได้
        </p>
      </header>
      <ol className="timeline">
        {timeline.map((item) => (
          <li key={item.when}>
            <p className="meta">{item.when}</p>
            <h2>{item.title}</h2>
            <p>{item.text}</p>
            <a href={item.href} rel="noopener noreferrer">
              อ่านแหล่งข่าว
            </a>
          </li>
        ))}
      </ol>
    </main>
  );
}
