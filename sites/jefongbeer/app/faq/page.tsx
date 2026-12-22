import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "คำถามที่พบบ่อย",
  description: "คำตอบเรื่องผลสลาก แนวทางเลข ข่าว และโฆษณาบนเว็บเจ๊ฟองเบียร์",
  alternates: { canonical: "/faq" },
};

const faqs = [
  {
    question: "เว็บนี้รับแทงหรือขายสลากหรือไม่",
    answer: "ไม่รับแทง ไม่ขายสลาก และไม่รับชำระเงิน เว็บนี้เป็นคลังข่าว บันทึกแนวทาง และหน้าตรวจผลสลาก",
  },
  {
    question: "ผลรางวัลมาจากไหน",
    answer: "ดึงจาก API เปิดของสำนักงานสลากกินแบ่งรัฐบาล ถ้าดึงไม่สำเร็จจะไม่ใส่เลขแทน และไม่ใช้ผลของงวดอื่นมาแทนวันที่ที่เลือก",
  },
  {
    question: "ตรวจเลขย้อนหลังได้หรือไม่",
    answer: "ได้ที่หน้าตรวจผล โดยเลือกวัน เดือน และปีของงวด หรือเปิดรายการงวดที่หน้าผลย้อนหลัง แล้วเทียบเลขสลาก 6 หลักกับประกาศของงวดนั้น",
  },
  {
    question: "แนวทางเลขเป็นการการันตีหรือไม่",
    answer: "ไม่เป็นการการันตี เป็นบันทึกที่สื่อบันทึกไว้ พร้อมแหล่งและวันที่ เลขที่ไม่ตรงผลยังคงแสดงตามที่สื่อรายงาน",
  },
  {
    question: "ข่าวบนเว็บมาจากไหน",
    answer: "รายการข่าวมาจากระบบข่าวของเว็บนี้ แต่ละเรื่องมีวันที่ แหล่งที่มา และภาพประกอบ ถ้าฟีดยังไม่มีภาพ หน้าเว็บจะใช้ภาพประกอบของเว็บแทน",
  },
  {
    question: "ทำไมหน้าประวัติไม่ลิงก์เพจโซเชียล",
    answer: "เพราะเคยมีเพจที่ใช้ชื่อคล้ายกัน หน้าประวัติจึงเล่าเฉพาะเรื่องที่สำนักข่าวบันทึกไว้ พร้อมลิงก์แหล่งข่าว",
  },
  {
    question: "โฆษณาเกี่ยวกับการเลือกข่าวหรือไม่",
    answer: "ไม่เกี่ยวกับ พื้นที่โฆษณาแยกจากข่าว แนวทางเลข และผลประกาศ",
  },
  {
    question: "ภาพบนเว็บมาจากไหน",
    answer: "ภาพบุคคลใช้ภาพจริงในคลังเว็บ ข่าวใช้ภาพจากระบบข่าวเมื่อมีไฟล์ WebP ส่วนภาพประกอบอื่นเป็นภาพในคลังของเว็บนี้",
  },
];

export default function FaqPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <main className="result-stage">
      <div className="shell result-wrap">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
        <p className="kicker">{site.name}</p>
        <h1>คำถามที่พบบ่อย</h1>
        {faqs.map((item) => (
          <section key={item.question} className="foam-result">
            <h2>{item.question}</h2>
            <p>{item.answer}</p>
          </section>
        ))}
      </div>
    </main>
  );
}
