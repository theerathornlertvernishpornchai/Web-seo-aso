import type { Metadata } from "next";
import Link from "next/link";
import { muTools } from "@/lib/brand-colors";
import { muArt } from "@/lib/mu-art";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "สายมู",
  description: `สีมงคล ปฏิทิน ฝัน บทสวด และพิกัดสายมูของ${site.name}`,
  alternates: { canonical: "/mu" },
};

export default function MuPage() {
  return (
    <main className="news-desk mu-page">
      <div className="desk-wrap">
        <p className="desk-kicker">สายมู</p>
        <h1>ชุดมงคลประจำวัน</h1>
        <p>รวมสีมงคล ปฏิทิน ทำนายฝัน บทสวด พิกัดสายมู สิ่งมงคล ข้อคิด และไพ่ประจำวัน ใช้ประกอบความเชื่อ ไม่รับประกันโชคลาภ</p>
        <div className="tool-grid">
          {muTools.map((tool) => {
            const art = muArt[tool.href as keyof typeof muArt];
            return (
              <Link href={tool.href} key={tool.href}>
                {art ? <img src={art.src} alt={art.alt} width={1400} height={900} /> : null}
                <strong>{tool.title}</strong>
                <p>{tool.text}</p>
              </Link>
            );
          })}
        </div>
        <p>
          <Link href="/articles">อ่านเรื่องราวความเชื่อ</Link>
        </p>
      </div>
    </main>
  );
}
