"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  formatCalendarDate,
  holyDayShortLabel,
  holyDays,
  holyDaysInMonth,
  monthHasHolyData,
} from "@/lib/calendar";
import { bangkokDateParts } from "@/lib/mongkol";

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
  back3: string[];
  back2: string;
};

function ymd(year: number, month: number, day: number) {
  return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function resultsHref(date: string) {
  const [year, month, day] = date.split("-");
  return `/results?d=${Number(day)}&m=${Number(month)}&y=${year}`;
}

function MonthDrawResults({ dates, todayKey }: { dates: CalendarDrawPeriod[]; todayKey: string }) {
  const [results, setResults] = useState<Record<string, DrawSummary | null>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    Promise.all(
      dates.map(async (period) => {
        if (period.date > todayKey) return [period.date, null] as const;
        try {
          const response = await fetch(`/api/lottery-day?date=${period.date}`, { signal: controller.signal });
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
    <div className="cal-draws">
      {loading ? <p>กำลังดึงผลหวยของเดือนนี้จากสำนักงานสลากกินแบ่งรัฐบาล</p> : null}
      {dates.map((period) => {
        const result = results[period.date];
        const upcoming = period.date > todayKey;
        return (
          <article className="mu-card" key={period.date}>
            <p className="desk-kicker">วันหวยออก</p>
            <h3>{period.label}</h3>
            {upcoming ? (
              <p>ยังไม่ถึงวันประกาศผล</p>
            ) : loading && result === undefined ? (
              <p>กำลังดึงผลรางวัล</p>
            ) : result ? (
              <p>
                รางวัลที่ 1 คือ {result.first} · เลขท้าย 2 ตัว {result.back2} · เลขท้าย 3 ตัว {result.back3.join(" ")}
              </p>
            ) : (
              <p>ยังไม่มีผลประกาศของงวดนี้ในระบบ</p>
            )}
            <p>
              <Link href={resultsHref(period.date)}>ตรวจหวยงวดนี้</Link>
              {" · "}
              <Link href="/archive">ดูคลังผลย้อนหลัง</Link>
            </p>
          </article>
        );
      })}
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
  const monthDraws = useMemo(() => draws.filter((item) => item.date.startsWith(monthPrefix)), [draws, monthPrefix]);

  return (
    <section className="cal-board">
      <div className="cal-top">
        <button type="button" onClick={() => move(-1)}>
          เดือนก่อน
        </button>
        <h2>
          {months[month]} {year + 543}
        </h2>
        <button type="button" onClick={() => move(1)}>
          เดือนถัดไป
        </button>
      </div>
      <p className="cal-legend">
        <span className="is-holy">วันพระ</span>
        <span className="is-draw">วันหวยออก</span>
        <span className="is-today">วันนี้</span>
      </p>
      <div className="cal-grid" aria-label="ปฏิทินรายเดือน">
        {["อา", "จ", "อ", "พ", "พฤ", "ศ", "ส"].map((label) => (
          <div key={label} className="cal-weekday">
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
              className={`cal-day${holy ? " is-holy" : ""}${draw ? " is-draw" : ""}${key === todayKey ? " is-today" : ""}`}
            >
              <strong>{day}</strong>
              {holy ? <small>{holyDayShortLabel(holy)}</small> : null}
              {draw ? <small>หวยออก</small> : null}
            </div>
          );
        })}
      </div>
      <p>
        {known
          ? "วันพระของเดือนนี้อ้างอิงปฏิทินที่ระบุด้านล่าง ส่วนวันหวยออกยึดรายการงวดของสำนักงานสลากกินแบ่งรัฐบาล"
          : "เดือนนี้ยังไม่ได้บันทึกข้อมูลวันพระในคลังนี้ โปรดตรวจสอบจากแหล่งปฏิทินด้านล่าง ไม่ได้หมายความว่าเดือนนี้ไม่มีวันพระ"}
      </p>
      <button
        type="button"
        className="cal-back"
        onClick={() => {
          setYear(today.year);
          setMonth(today.month - 1);
        }}
      >
        กลับเดือนนี้
      </button>

      <h2>วันพระและวันสำคัญของเดือนนี้</h2>
      {monthHolyDays.length > 0 ? (
        <ul className="cal-holy">
          {monthHolyDays.map((item) => (
            <li key={item.date}>
              <strong>{item.display}</strong>
              <span>{item.label}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p>ยังไม่มีรายการวันพระของเดือนนี้ในคลัง</p>
      )}

      <h2>วันหวยออกและผลรางวัลของเดือนนี้</h2>
      {monthDraws.length === 0 ? (
        <p>เดือนนี้ยังไม่มีวันออกสลากในรายการของสำนักงานสลาก</p>
      ) : (
        <MonthDrawResults key={`${year}-${month}`} dates={monthDraws} todayKey={todayKey} />
      )}
      <p className="cal-note">วันที่ในปฏิทินใช้ตามเวลาไทย {formatCalendarDate(todayKey)}</p>
    </section>
  );
}
