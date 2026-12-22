import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "คำถามที่พบบ่อย",
  description: "คำตอบเรื่องผลสลาก แนวทางเลข ข่าว และโฆษณาบนเว็บเจ๊นุ๊กบารมีมหาเฮง",
  alternates: { canonical: "/faq" },
};

const faqs = [
  {
    question: "เว็บนี้รับแทงหรือขายสลากหรือไม่",
    answer: "ไม่รับแทง ไม่ขายสลาก และไม่รับชำระเงิน เว็บนี้เก็บข่าว บันทึกใบเขียว และหน้าตรวจผลสลาก",
  },
  {
    question: "ผลรางวัลมาจากไหน",
    answer: "ดึงจาก API เปิดของสำนักงานสลากกินแบ่งรัฐบาล ถ้าดึงไม่สำเร็จจะไม่ใส่เลขแทน",
  },
  {
    question: "ตรวจงวดย้อนหลังได้หรือไม่",
    answer: "ได้ โดยใส่งวดที่หน้าตรวจผล หรือเปิดรายการงวดที่หน้าผลย้อนหลัง แล้วเทียบเลขกับประกาศของงวดนั้น",
  },
  {
    question: "แนวทางเลขเป็นการการันตีหรือไม่",
    answer: "ไม่เป็นการการันตี เป็นบันทึกสิ่งที่เผยแพร่แล้ว พร้อมแหล่งและวันที่",
  },
  {
    question: "ใบเขียวในหน้าแนวทางคืออะไร",
    answer: "เป็นชื่อที่ข่าวใช้เรียกใบบันทึกแนวทางของเจ๊นุ๊ก หน้าแนวทางเก็บเฉพาะชุดที่มีงวด วันที่ และลิงก์แหล่ง",
  },
  {
    question: "ข่าวบนเว็บมาจากไหน",
    answer: "รายการข่าวมาจากระบบข่าว แต่ละเรื่องมีวันที่และภาพประกอบ ถ้าฟีดยังไม่มีภาพ หน้าเว็บจะใช้ภาพประกอบของเว็บแทน",
  },
  {
    question: "หน้าประวัติใส่ชื่อจริงหรือวันเกิดหรือไม่",
    answer: "ไม่ใส่ เพราะสื่อหลักมีข้อมูลส่วนตัวน้อย หน้าประวัติเล่าเฉพาะเรื่องที่สำนักข่าวลิงก์ได้",
  },
  {
    question: "โฆษณาเกี่ยวกับการเลือกข่าวหรือไม่",
    answer: "ไม่เกี่ยวกับ ช่องโฆษณามีป้ายกำกับและแยกจากข่าวกับผลรางวัล",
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
    <main className="shell page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <header className="page-head">
        <p className="kicker">{site.name}</p>
        <h1>คำถามที่พบบ่อย</h1>
        <p>คำตอบสั้นเรื่องข่าว แนวทางใบเขียว และการตรวจผลจากประกาศทางการ</p>
      </header>
      {faqs.map((item) => (
        <details key={item.question} className="leaf-board" open>
          <summary>{item.question}</summary>
          <p>{item.answer}</p>
        </details>
      ))}
    </main>
  );
}
