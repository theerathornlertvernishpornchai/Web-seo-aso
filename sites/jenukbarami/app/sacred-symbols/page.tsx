import type { Metadata } from "next";
import { sacredSymbols } from "@/lib/tool-catalog";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "สิ่งมงคล",
  description: `สารานุกรมสิ่งมงคลสำหรับผู้อ่าน${site.name}`,
  alternates: { canonical: "/sacred-symbols" },
};

export default function SymbolsPage() {
  return (
    <main className="news-desk mu-page">
      <div className="desk-wrap">
        <p className="desk-kicker">สิ่งมงคล</p>
        <h1>สารานุกรมสิ่งมงคล</h1>
        <img className="mu-banner" src="/places/kham-chanot/kham-chanot-03-naga-statue.webp" alt="รูปพญานาคที่คำชะโนด" width={1400} height={900} />
        <div className="symbol-list">
          {sacredSymbols.map((item) => (
            <article className="mu-card" key={item.slug}>
              <h2>{item.title}</h2>
              <p>{item.summary}</p>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
