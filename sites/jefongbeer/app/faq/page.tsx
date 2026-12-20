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
    answer: "ไม่รับแทง ไม่ขายสลาก และไม่รับชำระเงิน",
  },
  {
    question: "ผลรางวัลมาจากไหน",
    answer: "ดึงจาก API เปิดของสำนักงานสลากกินแบ่งรัฐบาล ถ้าดึงไม่สำเร็จจะไม่ใส่เลขแทน",
  },
  {
    question: "แนวทางเลขเป็นการการันตีหรือไม่",
    answer: "ไม่เป็นการการันตี เป็นบันทึกที่สื่อบันทึกไว้ พร้อมแหล่งและวันที่",
  },
  {
    question: "โฆษณาเกี่ยวกับการเลือกข่าวหรือไม่",
    answer: "ไม่เกี่ยวกับ พื้นที่โฆษณาแยกจากข่าว แนวทางเลข และผลประกาศ",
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
