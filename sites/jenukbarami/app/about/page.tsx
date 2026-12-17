import type { Metadata } from "next";
import { AdSlot } from "@/components/ad-slot";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "ประวัติ",
  description: "เรื่องที่สำนักข่าวบันทึกไว้เกี่ยวกับเจ๊นุ๊กบารมีมหาเฮง ตั้งแต่ปี 2565 จนถึงพิธีที่บ้านดุง",
  alternates: { canonical: "/about" },
};

const clippings = [
  {
    when: "กุมภาพันธ์ 2565",
    outlet: "สยามรัฐ",
    title: "ถูกจัดเป็นน้องใหม่ที่เพิ่งมีชื่อ",
    text: "สยามรัฐวันที่ 16 กุมภาพันธ์ 2565 เปิดวาร์ปเจ้าแม่ใบ้หวย 3 คน และจัดเจ๊นุ๊กบารมีมหาเฮงเป็นคนที่เพิ่งมาแรง หลังมีข่าวว่าให้เลขสามตัวตรงมาแล้ว 3 งวดติด",
    href: "https://siamrath.co.th/variety/cbbc065d-caba-438c-aa68-323d68471d64",
  },
  {
    when: "เมษายน 2565",
    outlet: "คมชัดลึก",
    title: "โพสต์หลังงวด 16 เมษายน",
    text: "คมชัดลึกอ้างโพสต์ในเฟซบุ๊ก เจ๊นุ๊ก บารมีมหาเฮง 999 หลังงวด 16 เมษายน 2565 ว่าเลขท้ายสองตัว 19 ตรง และเขียนว่าพอได้ค่าปลาทู",
    href: "https://www.komchadluek.net/hot-social/511659",
  },
  {
    when: "กันยายน 2565",
    outlet: "เดอะไทยเกอร์",
    title: "เหมาสลาก 534 ใบ",
    text: "วันที่ 8 กันยายน 2565 เดอะไทยเกอร์รายงานว่าเจ๊นุ๊กโพสต์เรื่องซื้อสลาก 534 ใบจากผู้ขายที่ตาบอดทั้งคู่",
    href: "https://thethaiger.com/th/news/653181/",
  },
  {
    when: "พฤศจิกายน 2565",
    outlet: "เดอะไทยเกอร์",
    title: "กฐินที่เชียงราย",
    text: "สำนักข่าวเดียวกันบันทึกการไปทอดกฐินที่วัดพระธาตุแม่ย่าม่อน จังหวัดเชียงราย ช่วงวันที่ 8 พฤศจิกายน 2565 แล้วไลฟ์ผ่านเพจ 999",
    href: "https://thethaiger.com/th/news/708611/",
  },
  {
    when: "กุมภาพันธ์ 2566",
    outlet: "Kapook",
    title: "บวงสรวงที่บ้านดุง",
    text: "Kapook รายงานพิธีรำบวงสรวงปู่ศรีสุทโธ-ย่าศรีปทุมมานาคราช วันที่ 4 กุมภาพันธ์ 2566 ที่อำเภอบ้านดุง จังหวัดอุดรธานี มีไลฟ์ผ่านเพจเดียวกัน และเลขธูปที่ข่าวบันทึกคือ 859",
    href: "https://lottery.kapook.com/view/265342",
  },
];

export default function AboutPage() {
  return (
    <main className="shell page dossier">
      <header className="page-head">
        <p className="kicker">กิ่งข่าวที่ตรวจได้</p>
        <h1>{site.name}</h1>
        <p>
          เมขลาซึ่งเก็บข่าวถึงงวด 16 ตุลาคม 2569 บอกตรง ๆ ว่าข้อมูลส่วนตัวในสื่อหลักมีน้อย ข่าวแรกที่มีเลขในคลังคืองวด 2 พฤษภาคม 2565
          หน้านี้จึงไม่ใส่ชื่อจริงหรือวันเกิด และเรียงเฉพาะเหตุการณ์ที่สำนักข่าวเขียนถึง
        </p>
      </header>
      <div className="dossier-layout">
        <figure className="dossier-portrait">
          <img src={site.portrait} alt={site.portraitAlt} width={640} height={800} />
          <figcaption>เพจที่ข่าวอ้างซ้ำคือ เจ๊นุ๊ก บารมีมหาเฮง 999</figcaption>
        </figure>
        <ol className="clippings">
          {clippings.map((item) => (
            <li key={item.title}>
              <p>
                <time>{item.when}</time>
                <span>{item.outlet}</span>
              </p>
              <h2>{item.title}</h2>
              <p>{item.text}</p>
              <a href={item.href} rel="noopener noreferrer">
                เปิดข่าวต้นทาง
              </a>
            </li>
          ))}
        </ol>
      </div>
      <p className="press-note">
        เมขลานับ 78 งวดได้เลขตรงรางวัล 5 เลข ต่ำกว่าที่การสุ่มจำนวนเท่ากันคาดไว้ จึงยังสรุปไม่ได้ว่าแม่นกว่าการเลือกเลขแบบสุ่ม
      </p>
      <AdSlot slot="about-inline" />
    </main>
  );
}
