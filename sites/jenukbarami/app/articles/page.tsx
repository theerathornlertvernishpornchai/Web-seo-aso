import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { siteArticles } from "@/lib/stories";

export const metadata: Metadata = {
  title: "เรื่องราว",
  description: `เรื่องราวความเชื่อและชีวิตประจำวันสำหรับผู้อ่าน${site.name}`,
  alternates: { canonical: "/articles" },
};

export default function ArticlesPage() {
  return (
    <main className="news-desk mu-page">
      <div className="desk-wrap">
        <p className="desk-kicker">เรื่องราว</p>
        <h1>ความเชื่อและชีวิตประจำวัน</h1>
        <p>เรื่องการเริ่มต้นวัน ทำบุญ สีประจำวัน การไปวัด การดูแลคนในบ้าน และการอ่านข่าวอย่างมีสติ แต่ละเรื่องเล่าเป็นลำดับ ไม่ตัดเหลือเพียงประโยคเดียว</p>
        <div className="story-grid">
          {siteArticles.map((item) => (
            <Link className="story-card" href={`/articles/${item.slug}`} key={item.slug}>
              {item.image ? <img src={item.image.src} alt={item.image.alt} width={1400} height={900} /> : null}
              <span>
                <small>{item.kicker}</small>
                <strong>{item.title}</strong>
                <em>{item.summary}</em>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
