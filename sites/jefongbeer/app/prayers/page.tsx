import type { Metadata } from "next";
import { prayers } from "@/lib/tool-catalog";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "บทสวดมนต์",
  description: `บทสวดและความหมายสำหรับผู้อ่าน${site.name}`,
  alternates: { canonical: "/prayers" },
};

export default function PrayersPage() {
  return (
    <main className="news-desk mu-page">
      <div className="desk-wrap">
        <p className="desk-kicker">บทสวดมนต์</p>
        <h1>บทสวดและความหมาย</h1>
        <img className="mu-banner" src="/art/cards/prayers.webp" alt="ภาพประกอบบทสวด" width={1400} height={900} />
        <div className="prayer-list">
          {prayers.map((item) => (
            <article className="mu-card" key={item.id}>
              <h2>{item.title}</h2>
              <p>{item.meaning}</p>
              <p style={{ whiteSpace: "pre-wrap" }}>{item.text}</p>
              <p>แหล่งที่มา {item.sourceLabel}</p>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
