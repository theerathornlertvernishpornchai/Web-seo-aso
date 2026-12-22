import type { Metadata } from "next";
import { AdSlot } from "@/components/ad-slot";
import { guides, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "แนวทางเลขที่เผยแพร่",
  description: "ชุดตัวเลขของเจ๊นุ๊กบารมีมหาเฮงที่สำนักข่าวบันทึกไว้ พร้อมงวด วันที่ และแหล่งอ้างอิง",
  alternates: { canonical: "/guides" },
};

export default function GuidesPage() {
  return (
    <main className="shell page">
      <header className="page-head page-head-media">
        <div>
          <p className="kicker">แนวทางเลข</p>
          <h1>แนวทางที่เผยแพร่แล้ว</h1>
          <p>
            หน้านี้เก็บสิ่งที่มีรายงานว่าเจ๊นุ๊กบารมีมหาเฮงเผยแพร่สู่สาธารณะ ไม่ใช่ผลรางวัลและไม่ใช่คำแนะนำให้ซื้อสลาก
          </p>
        </div>
        <img src={site.portrait} alt={site.portraitAlt} width={300} height={300} />
      </header>
      <AdSlot slot="guides-top" />
      <div className="rail page-rail">
        {guides.map((item) => (
          <article key={item.draw} className="guide-card">
            <p className="meta">{item.published}</p>
            <h2>{item.draw}</h2>
            <p>{item.note}</p>
            <ul>
              {item.chips.map((chip) => (
                <li key={chip}>{chip}</li>
              ))}
            </ul>
            <p>
              <a href={item.href} rel="noopener noreferrer">
                {item.source}
              </a>
            </p>
          </article>
        ))}
      </div>
    </main>
  );
}
