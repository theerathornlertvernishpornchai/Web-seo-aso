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
    answer: "ไม่รับแทง ไม่ขายสลาก และไม่รับชำระเงิน",
  },
  {
    question: "ผลรางวัลมาจากไหน",
    answer: "ดึงจาก API เปิดของสำนักงานสลากกินแบ่งรัฐบาล ถ้าดึงไม่สำเร็จจะไม่ใส่เลขแทน",
  },
  {
    question: "แนวทางเลขเป็นการการันตีหรือไม่",
    answer: "ไม่เป็นการการันตี เป็นบันทึกสิ่งที่เผยแพร่แล้ว พร้อมแหล่งและวันที่",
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
