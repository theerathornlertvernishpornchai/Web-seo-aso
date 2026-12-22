import type { Metadata } from "next";
import { connection } from "next/server";
import { BirthColorFinder } from "@/components/birth-color-finder";
import { brandColors } from "@/lib/brand-colors";
import { colorFaqs, colorGuides, colorSources, weekdayColorGuides } from "@/lib/colors";
import { formatThaiFullDate, todayColor } from "@/lib/mongkol";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "สีมงคลประจำวัน",
  description: `สีประจำวัน สีวันเกิด สีกาลกิณี และสีที่ข่าวผูกกับ${site.name}`,
  alternates: { canonical: "/auspicious-colors" },
};

export default async function ColorsPage() {
  await connection();
  const today = todayColor();
  return (
    <main className="news-desk mu-page">
      <div className="desk-wrap">
        <p className="desk-kicker">สีมงคล</p>
        <h1>สีประจำวัน สีวันเกิด และสีของแบรนด์</h1>
        <img className="mu-banner" src="/art/cards/colors.webp" alt="ผ้าไหมหลากสี" width={1400} height={900} />
        <p>{formatThaiFullDate()} สีประจำวันคือ{today.name}</p>
        <article className="mu-card">
          <h2>{brandColors.headline}</h2>
          <p>{brandColors.note}</p>
          <div className="color-row">
            {brandColors.swatches.map((item) => (
              <article className="color-chip" key={item.name}>
                <i style={{ background: item.hex }} />
                <strong>{item.name}</strong>
                <span>{item.source}</span>
              </article>
            ))}
          </div>
        </article>
        <table className="week-table">
          <thead>
            <tr>
              <th>วัน</th>
              <th>สีประจำวัน</th>
              <th>สีเดช</th>
              <th>สีศรี</th>
              <th>สีกาลกิณี</th>
            </tr>
          </thead>
          <tbody>
            {weekdayColorGuides.map((item) => (
              <tr key={item.id}>
                <td>วัน{item.day}</td>
                <td><span className="swatch" style={{ background: item.hex }} />{item.name}</td>
                <td>{item.decha}</td>
                <td>{item.sri}</td>
                <td>{item.kalakini}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <BirthColorFinder />
        {colorGuides.map((item) => (
          <article className="mu-card" key={item.id}>
            <h2>
              สีวันเกิดวัน{item.day}
              {item.period ?? ""}
            </h2>
            <p>{item.birthUse}</p>
            <p>
              สีประจำตัว {item.name} · สีเดช {item.decha} · สีศรี {item.sri} · กาลกิณี {item.kalakini}
            </p>
          </article>
        ))}
        <div className="faq-list">
          {colorFaqs.map((item) => (
            <details key={item.question}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
        <p>
          แหล่งสีมงคล: {colorSources.map((item) => item.label).join(" · ")}
        </p>
      </div>
    </main>
  );
}
