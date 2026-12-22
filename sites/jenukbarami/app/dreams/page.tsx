import type { Metadata } from "next";
import Link from "next/link";
import { dreamNotice, dreams } from "@/lib/dreams";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "ทำนายฝัน",
  description: `ความหมายฝันตามความเชื่อสำหรับผู้อ่าน${site.name}`,
  alternates: { canonical: "/dreams" },
};

export default function DreamsPage() {
  return (
    <main className="news-desk mu-page">
      <div className="desk-wrap">
        <p className="desk-kicker">ทำนายฝัน</p>
        <h1>ความหมายฝันตามความเชื่อ</h1>
        <img className="mu-banner" src="/art/cards/dreams.webp" alt="ภาพประกอบความฝัน" width={1400} height={900} />
        <p>{dreamNotice}</p>
        <div className="dream-list">
          {dreams.map((item) => (
            <Link className="mu-card" href={`/dreams/${item.slug}`} key={item.slug} style={{ display: "block", textDecoration: "none" }}>
              <h2>{item.title}</h2>
              <p>{item.summary}</p>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
