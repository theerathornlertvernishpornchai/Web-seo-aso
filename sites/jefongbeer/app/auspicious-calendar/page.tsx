import type { Metadata } from "next";
import { connection } from "next/server";
import { CalendarBoard } from "@/components/calendar-board";
import {
  calendarFaqs,
  calendarFestivals,
  calendarSources,
  daysUntilLabel,
  formatCalendarDate,
  nextHolyDay,
  wanPhraPractices,
} from "@/lib/calendar";
import { getDrawPeriods, getLatestLottery, getNextDrawPeriod } from "@/lib/lottery";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "ปฏิทินมงคล",
  description: `วันพระ วันสำคัญ และวันหวยออก สำหรับผู้อ่าน${site.name}`,
  alternates: { canonical: "/auspicious-calendar" },
};

export default async function CalendarPage() {
  await connection();
  const holy = nextHolyDay();
  const latest = await getLatestLottery();
  const nextDraw = await getNextDrawPeriod(latest?.date);
  const draws = [...(await getDrawPeriods("2026")), ...(await getDrawPeriods("2027"))];
  return (
    <main className="news-desk mu-page">
      <div className="desk-wrap">
        <p className="desk-kicker">ปฏิทินมงคล</p>
        <h1>วันพระและวันหวยออก</h1>
        <img className="mu-banner" src="/art/cards/calendar.webp" alt="ปฏิทินและแสงเทียน" width={1400} height={900} />
        {holy ? <p>วันพระถัดไปคือ {holy.display} ({holy.label}) · {daysUntilLabel(holy.daysUntil)}</p> : null}
        {nextDraw ? (
          <p>
            วันหวยออกถัดไปคือ {nextDraw.label}
            {latest ? ` · ผลล่าสุดงวด ${latest.label} รางวัลที่ 1 คือ ${latest.prizes.first}` : ""}
          </p>
        ) : (
          <p>ยังดึงวันหวยออกถัดไปจากสำนักงานสลากไม่ได้ในขณะนี้</p>
        )}
        <CalendarBoard draws={draws} />

        <section className="mu-card">
          <h2>วันสำคัญทางศาสนาในปี 2569 และ 2570</h2>
          {calendarFestivals.map((item) => (
            <article key={item.id}>
              <h3>{item.name}</h3>
              <p>
                {item.lunar} · ปี 2569 ตรงกับ {formatCalendarDate(item.dates[2569])} · ปี 2570 ตรงกับ{" "}
                {formatCalendarDate(item.dates[2570])}
              </p>
              <p>{item.summary}</p>
            </article>
          ))}
        </section>

        <section className="mu-card">
          <h2>วันพระทำอะไรได้บ้าง</h2>
          {wanPhraPractices.map((item) => (
            <article key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </section>

        <div className="faq-list">
          {calendarFaqs.map((item) => (
            <details key={item.question}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
        <p>
          แหล่งวันพระ:{" "}
          {calendarSources.map((item, index) => (
            <span key={item.href}>
              {index > 0 ? " · " : ""}
              <a href={item.href}>{item.label}</a>
            </span>
          ))}
        </p>
      </div>
    </main>
  );
}
