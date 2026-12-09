import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "ประวัติ",
  description: "เรื่องสาธารณะของเจ๊นุ๊กบารมีมหาเฮงที่สำนักข่าวบันทึกไว้ ตั้งแต่เพจ 999 จนถึงพิธีและกิจกรรมที่มีภาพเผยแพร่",
  alternates: { canonical: "/about" },
};

const timeline = [
  {
    when: "เมษายน 2565",
    title: "สำนักข่าวเริ่มเรียกชื่อนี้ในฐานะผู้ให้แนวทางเลข",
    text: "คมชัดลึกพาดหัวถึงเจ๊นุ๊กบารมีมหาเฮงหลังงวด 16 เมษายน 2565 และอ้างโพสต์ในเฟซบุ๊ก เจ๊นุ๊ก บารมีมหาเฮง 999",
    href: "https://www.komchadluek.net/hot-social/511659",
  },
  {
    when: "กันยายน 2565",
    title: "ซื้อสลาก 534 ใบจากผู้ขายที่ตาบอด",
    text: "เดอะไทยเกอร์รายงานวันที่ 8 กันยายน 2565 ว่าเจ๊นุ๊กโพสต์ว่าเหมาสลาก 534 ใบจากผู้ขายที่ตาบอดทั้งคู่ เพื่อเป็นกำลังใจ",
    href: "https://thethaiger.com/th/news/653181/",
  },
  {
    when: "พฤศจิกายน 2565",
    title: "ทอดกฐินที่เชียงราย แล้วไลฟ์เลขความฝัน",
    text: "สำนักข่าวเดียวกันบันทึกว่าช่วงวันที่ 8 พฤศจิกายน 2565 เจ๊นุ๊กไปทอดกฐินที่วัดพระธาตุแม่ย่าม่อน จังหวัดเชียงราย และต่อมาไลฟ์ผ่านเพจ 999",
    href: "https://thethaiger.com/th/news/708611/",
  },
  {
    when: "กุมภาพันธ์ 2566",
    title: "บวงสรวงที่อำเภอบ้านดุง จังหวัดอุดรธานี",
    text: "Kapook รายงานว่าวันที่ 4 กุมภาพันธ์ 2566 มีพิธีรำบวงสรวงปู่ศรีสุทโธ-ย่าศรีปทุมมานาคราช ที่อำเภอบ้านดุง และมีการไลฟ์ผ่านเพจเดียวกัน",
    href: "https://lottery.kapook.com/view/265342",
  },
];

export default function AboutPage() {
  return (
    <main className="shell page">
      <header className="page-head">
      <p className="kicker">ประวัติสาธารณะ</p>
      <h1>{site.name}</h1>
      <p>
        สื่อกระแสหลักไม่ได้เผยแพร่ชื่อจริง วันเกิด หรือภูมิลำเนาของเจ๊นุ๊กไว้เป็นข้อมูลยืนยัน
        สิ่งที่ตรวจได้คือบทบาทผู้ให้แนวทางเลข และกิจกรรมที่สำนักข่าวเขียนถึงพร้อมภาพจากเพจเฟซบุ๊ก เจ๊นุ๊ก บารมีมหาเฮง 999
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
