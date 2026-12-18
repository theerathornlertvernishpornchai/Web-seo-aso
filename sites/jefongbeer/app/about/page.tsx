import type { Metadata } from "next";
import { AdSlot } from "@/components/ad-slot";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "ประวัติ",
  description: "เรื่องสาธารณะของเจ๊ฟองเบียร์จากโพสต์จัง ไทยรัฐ คมชัดลึก สยามรัฐ และเมขลา",
  alternates: { canonical: "/about" },
};

const chapters = [
  {
    kicker: "จุดที่ชื่อนี้ดัง",
    title: "งวด 16 กันยายน 2564",
    text: "สยามรัฐวันที่ 16 กุมภาพันธ์ 2565 ย้อนว่างวด 16 กันยายน 2564 รางวัลที่ 1 คือ 070935 และเลขที่เจ๊ฟองเบียร์ให้ตรงสามตัวท้าย โพสต์จังวันที่ 17 กันยายน 2564 ระบุเลข 35 กับ 935 และไลฟ์วันที่ 8 กันยายน 2564 บนเพจเจ๊ฟองเบียร์ 888",
    href: "https://news.postjung.com/1342090",
    source: "โพสต์จัง และสยามรัฐ",
  },
  {
    kicker: "เพจปลอมมาพร้อมชื่อที่ดัง",
    title: "คมชัดลึกเตือนวันที่ 1 ตุลาคม 2564",
    text: "มีเพจหน้าตาคล้ายกันสองเพจ ข่าวบอกให้ดูเพจที่มีผู้ติดตามราวเจ็ดแสนในตอนนั้น ถ้าเข้าผิดเพจจะได้เลขคนละชุด",
    href: "https://www.komchadluek.net/kom-lifestyle/485078",
    source: "คมชัดลึก",
  },
  {
    kicker: "แผงสลากพูดถึงชื่อนี้",
    title: "ชัยนาท พฤศจิกายน 2564",
    text: "เมขลาอ้างข่าวไทยรัฐวันที่ 16 พฤศจิกายน 2564 ว่าแผงสลากในตัวเมืองชัยนาทขายเลขของเจ๊ฟองเบียร์หมด เพราะงวดก่อนมีคนถูกจากเลขชุดนั้น",
    href: "https://mekkhala.com/บทความ/profile-jae-fong-beer",
    source: "เมขลา อ้างไทยรัฐ",
  },
  {
    kicker: "ไลฟ์ตอนออกรางวัล",
    title: "เลขท้ายสองตัว 92",
    text: "ไทยรัฐวันที่ 17 มกราคม 2565 รายงานว่าเลขท้ายสองตัวออก 92 ตรงกับเลขที่แนะไว้ เจ๊ฟองเบียร์ไลฟ์ระหว่างออกรางวัลและโชว์สลากที่ซื้อไว้หลายใบ",
    href: "https://www.thairath.co.th/lottery/news/2289974",
    source: "ไทยรัฐ",
  },
];

export default function AboutPage() {
  return (
    <main className="bio">
      <header className="bio-open">
        <div className="shell">
          <p className="kicker">จากข่าว ไม่ใช่คำบอกเล่า</p>
          <h1>{site.name}</h1>
          <p>
            เจ๊ฟองเบียร์ 888 เป็นที่รู้จักจากการให้แนวทางเลขทางเฟซบุ๊ก โดยเฉพาะช่วงปี 2564
            ชื่อจริง วันเกิด การศึกษา และรายละเอียดชีวิตส่วนตัวยังไม่มีแหล่งที่ยืนยันได้เพียงพอ หน้านี้จึงไม่เขียนสิ่งนั้นเป็นข้อเท็จจริง
            เมขลานับข่าวถึงงวด 16 ตุลาคม 2569 ได้ 116 งวด และย้ำว่าจำนวนเลขที่ตรงยังอยู่ในช่วงที่โชคทำได้
          </p>
        </div>
      </header>
      <section className="bio-band bio-band-ice">
        <div className="shell bio-chapter">
          <p>ก่อนชื่อนี้ดัง</p>
          <h2>บทความวันที่ 15 มกราคม 2565</h2>
          <p>
            บทความที่เผยแพร่ในวันนั้นกล่าวถึงเธอในฐานะเน็ตไอดอลสาวประเภทสองและแม่ค้าออนไลน์ ก่อนจะให้แนวทางเลขอย่างจริงจัง
            หน้านี้ยกตามถ้อยคำของบทความนั้น และไม่ได้ใช้เป็นหลักฐานชื่อจริง
          </p>
        </div>
      </section>
      <section className="bio-band bio-band-navy">
        <div className="shell bio-chapter">
          <p>ธุรกิจที่ถูกกล่าวถึง</p>
          <h2>บริษัท เจ๊ฟองเบียร์ 888 จำกัด</h2>
          <p>
            บทความปี 2565 ระบุว่ามีการจัดตั้งบริษัทในชื่อนี้ เพื่อผลิตและขายสินค้าอุปโภคบริโภคทางออนไลน์ และระบุทุนจดทะเบียนกว่า 2 ล้านบาท
            เธอยังเคยจัดงานไหว้ครูและพิธีบวงสรวงประจำปีที่มีศิลปินมาร่วม
          </p>
        </div>
      </section>
      <section className="bio-band bio-band-ice">
        <div className="shell bio-chapter">
          <p>พฤษภาคม 2566</p>
          <h2>โพสต์ขอโทษผู้ติดตาม</h2>
          <p>
            มีรายงานว่าเธอโพสต์ขอโทษหลังแนวทางไม่เป็นไปตามที่หลายคนคาด และเขียนว่ากดดันกับผลนั้น
            ผู้ติดตามจำนวนมากเข้ามาให้กำลังใจในคอมเมนต์
          </p>
        </div>
      </section>
      {chapters.map((item, index) => (
        <section key={item.title} className={index % 2 === 0 ? "bio-band bio-band-ice" : "bio-band bio-band-navy"}>
          <div className="shell bio-chapter">
            <p>{item.kicker}</p>
            <h2>{item.title}</h2>
            <p>{item.text}</p>
            <a href={item.href} rel="noopener noreferrer">
              {item.source}
            </a>
          </div>
        </section>
      ))}
      <div className="shell page">
        <AdSlot slot="about-inline" />
      </div>
    </main>
  );
}
