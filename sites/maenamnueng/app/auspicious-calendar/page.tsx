import { Suspense } from "react";
import Link from "next/link";
import { io } from "next/cache";
import { Breadcrumbs, JsonLd, PageIntro } from "@/components/editorial";
import { CalendarBoard } from "@/components/calendar-board";
import { FetchStatus } from "@/components/fetch-loading";
import { BookIcon, CalendarIcon, ColorIcon, FlowerIcon, MapIcon, TicketIcon } from "@/components/icons";
import { Container } from "@/components/ui";
import {
  calendarFaqs,
  calendarFestivals,
  calendarSources,
  daysUntilLabel,
  formatCalendarDate,
  holyDaysInYear,
  nextHolyDay,
  upcomingMarkedDays,
  wanPhraPractices,
} from "@/lib/calendar";
import { getDrawPeriods, getLatestLottery, getNextDrawPeriod } from "@/lib/lottery";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

export const metadata = pageMetadata({
  title: "ปฏิทินมงคล วันพระ และวันหวยออก",
  description:
    "ดูวันพระ วันสำคัญทางศาสนา วันหวยออก และผลสลากรายเดือน ปี 2569 และ 2570 พร้อมแหล่งอ้างอิง",
  path: "/auspicious-calendar",
});

async function NextNotes() {
  await io();
  const holy = nextHolyDay();
  const latest = await getLatestLottery();
  const nextDraw = await getNextDrawPeriod(latest?.date);
  return (
    <div className="mt-8 grid gap-4 md:grid-cols-2">
      {holy ? (
        <p className="v3-callout leading-7">
          วันพระถัดไปคือ {holy.display} ({holy.label}) · {daysUntilLabel(holy.daysUntil)}
        </p>
      ) : null}
      {nextDraw ? (
        <p className="v3-callout leading-7">
          วันหวยออกถัดไปคือ {nextDraw.label}
          {latest ? ` · ผลล่าสุด ${latest.label} รางวัลที่ 1 คือ ${latest.prizes.first}` : ""}
        </p>
      ) : (
        <p className="v3-callout leading-7">ยังดึงวันหวยออกถัดไปจากสำนักงานสลากไม่ได้ในขณะนี้</p>
      )}
    </div>
  );
}

async function CalendarSection() {
  await io();
  const draws = [
    ...(await getDrawPeriods("2025")),
    ...(await getDrawPeriods("2026")),
    ...(await getDrawPeriods("2027")),
  ];
  return <CalendarBoard draws={draws} />;
}

async function UpcomingHolyList() {
  await io();
  const items = upcomingMarkedDays(undefined, 8);
  if (items.length === 0) return null;
  return (
    <ul className="calendar-holy-list">
      {items.map((item) => (
        <li key={item.date}>
          <strong>{item.display}</strong>
          <span>
            {item.label} · {daysUntilLabel(item.daysUntil)}
          </span>
        </li>
      ))}
    </ul>
  );
}

export default function AuspiciousCalendarPage() {
  const year2569 = holyDaysInYear(2026);
  const year2570 = holyDaysInYear(2027);

  return (
    <Container className="pb-12 sm:pb-16">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          url: absoluteUrl("/auspicious-calendar"),
          mainEntity: calendarFaqs.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: { "@type": "Answer", text: item.answer },
          })),
        }}
      />
      <Breadcrumbs items={[{ href: "/", label: "หน้าแรก" }, { label: "ปฏิทินมงคล" }]} />
      <div className="mt-8">
        <PageIntro
          eyebrow="ปฏิทินมงคล"
          title="วันพระ วันสำคัญ และวันหวยออก"
          lede="เลื่อนเดือนเพื่อดูวันพระ วันสำคัญทางศาสนา และวันออกสลากกินแบ่งรัฐบาล งวดที่ประกาศผลแล้วจะแสดงรางวัลที่ 1 เลขท้าย 2 ตัว และเลขท้าย 3 ตัวจากแหล่งทางการ"
        />
      </div>

      <nav className="color-jump mt-6" aria-label="หัวข้อในหน้านี้">
        <a href="#calendar-board">ปฏิทิน</a>
        <a href="#upcoming-holy">วันพระถัดไป</a>
        <a href="#festivals">วันสำคัญ</a>
        <a href="#wan-phra">วันพระคืออะไร</a>
        <a href="#year-tables">ตารางทั้งปี</a>
        <a href="#calendar-faq">คำถาม</a>
      </nav>

      <Suspense
        fallback={
          <div className="mt-8">
            <FetchStatus label="กำลังโหลดวันพระและวันหวยออกถัดไป" />
          </div>
        }
      >
        <NextNotes />
      </Suspense>

      <section id="calendar-board" className="mt-8">
        <Suspense
          fallback={
            <div className="v3-panel">
              <FetchStatus label="กำลังโหลดปฏิทินและรายการวันหวยออก" />
            </div>
          }
        >
          <CalendarSection />
        </Suspense>
      </section>

      <section id="upcoming-holy" className="mt-10">
        <h2 className="text-2xl font-semibold text-burgundy">วันพระและวันสำคัญที่ใกล้ถึง</h2>
        <p className="mt-3 max-w-3xl leading-8 text-charcoal/80">
          รายการนี้เรียงจากวันนี้ไปข้างหน้า ใช้วางแผนไปวัด ฟังธรรม หรือดูวันสำคัญในเดือนถัดไปได้
        </p>
        <div className="mt-5">
          <Suspense fallback={<FetchStatus label="กำลังโหลดวันพระที่ใกล้ถึง" />}>
            <UpcomingHolyList />
          </Suspense>
        </div>
      </section>

      <section id="festivals" className="mt-10">
        <h2 className="text-2xl font-semibold text-burgundy">วันสำคัญทางพระพุทธศาสนาและประเพณี</h2>
        <p className="mt-3 max-w-3xl leading-8 text-charcoal/80">
          วันเหล่านี้กำหนดตามจันทรคติ จึงเลื่อนไปตามปีสุริยคติ วันเข้าพรรษาเป็นวันสำคัญ แต่มิใช่วันพระ
        </p>
        <ul className="mt-5 grid gap-4 md:grid-cols-2">
          {calendarFestivals.map((item) => (
            <li key={item.id} className="v3-card">
              <h3 className="text-xl font-semibold text-burgundy">{item.name}</h3>
              <p className="mt-2 text-sm text-charcoal/70">{item.lunar}</p>
              <p className="mt-3 leading-8 text-charcoal/80">{item.summary}</p>
              <p className="mt-3 text-sm leading-7">
                2569: {formatCalendarDate(item.dates[2569])}
                <br />
                2570: {formatCalendarDate(item.dates[2570])}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section id="wan-phra" className="mt-10">
        <h2 className="text-2xl font-semibold text-burgundy">วันพระคืออะไร และควรทำอะไร</h2>
        <div className="mt-4 max-w-3xl space-y-4 leading-8 text-charcoal/80">
          <p>
            วันพระหรือวันธรรมสวนะเป็นวันที่พุทธศาสนิกชนนิยมไปวัดเพื่อฟังธรรม ทำบุญ และรักษาศีล
            ตามปฏิทินจันทรคติไทยมักมีเดือนละ 4 วัน คือ ขึ้น 8 ค่ำ ขึ้น 15 ค่ำ แรม 8 ค่ำ และแรม 14 หรือ 15 ค่ำ
          </p>
          <p>
            Thai PBS อธิบายว่าธรรมสวนะหมายถึงการฟังธรรม เพื่อนำคำสอนมายึดเหนี่ยวจิตใจและอยู่ร่วมกับผู้อื่นโดยไม่เบียดเบียน
            การปฏิบัติทำได้ตามกำลัง ไม่จำเป็นต้องใช้จ่ายมาก
          </p>
        </div>
        <ul className="mt-5 grid gap-4 md:grid-cols-2">
          {wanPhraPractices.map((item) => (
            <li key={item.title} className="v3-card">
              <h3 className="text-xl font-semibold text-burgundy">{item.title}</h3>
              <p className="mt-3 leading-8 text-charcoal/80">{item.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="year-tables" className="mt-10">
        <h2 className="text-2xl font-semibold text-burgundy">ตารางวันพระปี 2569 และ 2570</h2>
        <p className="mt-3 max-w-3xl leading-8 text-charcoal/80">
          ใช้ตารางนี้เมื่อต้องการดูทั้งปีโดยไม่ต้องเลื่อนทีละเดือน วันหวยออกให้ดูในปฏิทินด้านบน เพราะยึดประกาศงวดของสำนักงานสลาก
        </p>
        {[
          { year: 2569, items: year2569 },
          { year: 2570, items: year2570 },
        ].map((group) => (
          <div key={group.year} className="mt-6">
            <h3 className="text-xl font-semibold text-burgundy">ปี {group.year}</h3>
            <div className="color-table-wrap mt-3">
              <table className="color-table">
                <thead>
                  <tr>
                    <th>วันที่</th>
                    <th>รายการ</th>
                    <th>ขึ้นแรม</th>
                  </tr>
                </thead>
                <tbody>
                  {group.items.map((item) => (
                    <tr key={item.date}>
                      <td>{item.display}</td>
                      <td>{item.festival ?? (item.kind === "special" ? item.label : "วันพระ")}</td>
                      <td>{item.lunar}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </section>

      <section id="calendar-faq" className="mt-10">
        <h2 className="text-2xl font-semibold text-burgundy">คำถามเรื่องปฏิทิน</h2>
        <div className="mt-5 divide-y divide-gold/40 border-y border-gold/40">
          {calendarFaqs.map((item) => (
            <details key={item.question} className="group py-5">
              <summary className="cursor-pointer text-lg font-medium text-burgundy">{item.question}</summary>
              <p className="mt-3 max-w-3xl leading-8 text-charcoal/80">{item.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold text-burgundy">แหล่งอ่านเพิ่มเติม</h2>
        <ul className="mt-4 grid gap-4">
          {calendarSources.map((item) => (
            <li key={item.href} className="v3-card">
              <a href={item.href} className="text-ruby underline underline-offset-4" target="_blank" rel="noopener noreferrer">
                {item.label}
              </a>
              <p className="mt-2 leading-7 text-charcoal/75">{item.note}</p>
            </li>
          ))}
          <li className="v3-card">
            <a
              href="https://www.glo.or.th/"
              className="text-ruby underline underline-offset-4"
              target="_blank"
              rel="noopener noreferrer"
            >
              สำนักงานสลากกินแบ่งรัฐบาล
            </a>
            <p className="mt-2 leading-7 text-charcoal/75">แหล่งวันออกสลากและผลรางวัลที่ใช้ในปฏิทินนี้</p>
          </li>
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold text-burgundy">ไปต่อเรื่องใกล้กัน</h2>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link href="/results" className="btn-ghost">
            <TicketIcon />
            ตรวจผลสลาก
          </Link>
          <Link href="/prayers" className="btn-ghost">
            <FlowerIcon />
            บทสวดมนต์
          </Link>
          <Link href="/auspicious-colors" className="btn-ghost">
            <ColorIcon />
            สีมงคล
          </Link>
          <Link href="/sacred-places" className="btn-ghost">
            <MapIcon />
            พิกัดสายมู
          </Link>
          <Link href="/news" className="btn-ghost">
            <BookIcon />
            ข่าวแนวทางรายงวด
          </Link>
          <Link href="/archive" className="btn-ghost">
            <CalendarIcon />
            ผลย้อนหลัง
          </Link>
        </div>
      </section>
    </Container>
  );
}
