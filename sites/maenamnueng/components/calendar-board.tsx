"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { FetchStatus } from "@/components/fetch-loading";
import { CalendarIcon, ChevronLeftIcon, ChevronRightIcon, TicketIcon } from "@/components/icons";
import {
  holyDayShortLabel,
  holyDays,
  holyDaysInMonth,
  monthHasHolyData,
} from "@/lib/calendar";
import { bangkokDateParts } from "@/lib/mongkol";
import { drawIdFromIsoDate } from "@/lib/draws";

export type CalendarDrawPeriod = { date: string; label: string };

const months = [
  "มกราคม",
  "กุมภาพันธ์",
  "มีนาคม",
  "เมษายน",
  "พฤษภาคม",
  "มิถุนายน",
  "กรกฎาคม",
  "สิงหาคม",
  "กันยายน",
  "ตุลาคม",
  "พฤศจิกายน",
  "ธันวาคม",
];

type DrawSummary = {
  date: string;
  label: string;
  first: string;
  front3: [string, string] | string[];
  back3: [string, string] | string[];
  back2: string;
};

function ymd(year: number, month: number, day: number) {
  return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function MonthDrawResults({
  dates,
  todayKey,
}: {
  dates: CalendarDrawPeriod[];
  todayKey: string;
}) {
  const [results, setResults] = useState<Record<string, DrawSummary | null>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    Promise.all(
      dates.map(async (period) => {
        if (period.date > todayKey) return [period.date, null] as const;
        try {
          const response = await fetch(`/api/lottery-summary?date=${period.date}`, {
            signal: controller.signal,
          });
          const data = (await response.json()) as { draw?: DrawSummary | null };
          return [period.date, data.draw ?? null] as const;
        } catch {
          return [period.date, null] as const;
        }
      }),
    ).then((entries) => {
      if (controller.signal.aborted) return;
      setResults(Object.fromEntries(entries));
      setLoading(false);
    });
    return () => controller.abort();
  }, [dates, todayKey]);

  return (
    <div className="mt-4">
      {loading ? <FetchStatus label="กำลังดึงผลหวยของเดือนนี้จากสำนักงานสลากกินแบ่งรัฐบาล" /> : null}
      <ul className="calendar-draw-list">
        {dates.map((period) => {
          const result = results[period.date];
          const upcoming = period.date > todayKey;
          return (
            <li key={period.date} className="calendar-draw-card">
              <p className="calendar-draw-kicker">
                <TicketIcon />
                วันหวยออก
              </p>
              <h3>{period.label}</h3>
              {upcoming ? (
                <p>ยังไม่ถึงวันประกาศผล</p>
              ) : loading && result === undefined ? (
                <p>กำลังดึงผลรางวัล</p>
              ) : result ? (
                <dl>
                  <div>
                    <dt>รางวัลที่ 1</dt>
                    <dd>{result.first}</dd>
                  </div>
                  <div>
                    <dt>เลขท้าย 2 ตัว</dt>
                    <dd>{result.back2}</dd>
                  </div>
                  <div>
                    <dt>เลขท้าย 3 ตัว</dt>
                    <dd>{result.back3.join("  ")}</dd>
                  </div>
                </dl>
              ) : (
                <p>ยังไม่มีผลประกาศของงวดนี้ในระบบ</p>
              )}
              <div className="calendar-draw-links">
                <Link href={`/archive/${drawIdFromIsoDate(period.date)}`}>ดูผลเต็ม</Link>
                <Link href={`/results?date=${period.date}`}>ตรวจหวยงวดนี้</Link>
                <Link href={`/news/${drawIdFromIsoDate(period.date)}`}>ข่าวแนวทางงวดนี้</Link>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function CalendarBoard({ draws }: { draws: CalendarDrawPeriod[] }) {
  const today = bangkokDateParts();
  const todayKey = ymd(today.year, today.month - 1, today.day);
  const [year, setYear] = useState(today.year);
  const [month, setMonth] = useState(today.month - 1);
  const drawMap = useMemo(() => new Map(draws.map((item) => [item.date, item])), [draws]);

  const cells = useMemo(() => {
    const first = new Date(Date.UTC(year, month, 1)).getUTCDay();
    const total = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
    return { first, total };
  }, [month, year]);

  function move(delta: number) {
    const next = new Date(Date.UTC(year, month + delta, 1));
    setYear(next.getUTCFullYear());
    setMonth(next.getUTCMonth());
  }

  const known = monthHasHolyData(year, month);
  const monthHolyDays = holyDaysInMonth(year, month);
  const monthPrefix = `${year}-${String(month + 1).padStart(2, "0")}-`;
  const monthDraws = useMemo(
    () => draws.filter((item) => item.date.startsWith(monthPrefix)),
    [draws, monthPrefix],
  );

  return (
    <div className="v3-panel">
      <div className="v3-calendar-top">
        <button type="button" className="btn-ghost" onClick={() => move(-1)} aria-label="เดือนก่อน">
          <ChevronLeftIcon />
        </button>
        <h2 className="text-xl font-semibold text-burgundy">
          {months[month]} {year + 543}
        </h2>
        <button type="button" className="btn-ghost" onClick={() => move(1)} aria-label="เดือนถัดไป">
          <ChevronRightIcon />
        </button>
      </div>
      <div className="calendar-legend" aria-hidden="true">
        <span className="is-holy">วันพระ</span>
        <span className="is-draw">วันหวยออก</span>
        <span className="is-today">วันนี้</span>
      </div>
      <div className="v3-calendar" aria-label="ปฏิทินรายเดือน">
        {["อา", "จ", "อ", "พ", "พฤ", "ศ", "ส"].map((label) => (
          <div key={label} className="v3-weekday">
            {label}
          </div>
        ))}
        {Array.from({ length: cells.first }).map((_, index) => (
          <div key={`empty-${index}`} />
        ))}
        {Array.from({ length: cells.total }).map((_, index) => {
          const day = index + 1;
          const key = ymd(year, month, day);
          const holy = holyDays[key];
          const draw = drawMap.get(key);
          return (
            <div
              key={key}
              className={`v3-daycell${holy ? " is-holy" : ""}${draw ? " is-draw" : ""}${key === todayKey ? " is-today" : ""}`}
            >
              {day}
              {holy ? <small>{holyDayShortLabel(holy)}</small> : null}
              {draw ? <small>หวยออก</small> : null}
            </div>
          );
        })}
      </div>
      <p className="mt-4 leading-7 text-charcoal/75" aria-live="polite">
        {known
          ? "วันพระของเดือนนี้อ้างอิงปฏิทินที่ระบุด้านล่าง ส่วนวันหวยออกยึดรายการงวดของสำนักงานสลากกินแบ่งรัฐบาล"
          : "เดือนนี้ยังไม่ได้บันทึกข้อมูลวันพระในคลังนี้ โปรดตรวจสอบจากแหล่งปฏิทินด้านล่าง ไม่ได้หมายความว่าเดือนนี้ไม่มีวันพระ"}
      </p>
      <button
        type="button"
        className="btn-ghost mt-4"
        onClick={() => {
          setYear(today.year);
          setMonth(today.month - 1);
        }}
      >
        <CalendarIcon />
        กลับเดือนนี้
      </button>

      <section className="mt-8">
        <h3 className="text-lg font-semibold text-burgundy">วันพระและวันสำคัญของเดือนนี้</h3>
        {monthHolyDays.length > 0 ? (
          <ul className="calendar-holy-list">
            {monthHolyDays.map((item) => (
              <li key={item.date}>
                <strong>{item.display}</strong>
                <span>{item.label}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-3 leading-7 text-charcoal/75">ยังไม่มีรายการวันพระของเดือนนี้ในคลัง</p>
        )}
      </section>

      <section className="mt-8">
        <h3 className="text-lg font-semibold text-burgundy">วันหวยออกและผลรางวัลของเดือนนี้</h3>
        {monthDraws.length === 0 ? (
          <p className="mt-4 leading-7 text-charcoal/75">เดือนนี้ยังไม่มีวันออกสลากในรายการของสำนักงานสลาก</p>
        ) : (
          <MonthDrawResults key={`${year}-${month}`} dates={monthDraws} todayKey={todayKey} />
        )}
      </section>
    </div>
  );
}
