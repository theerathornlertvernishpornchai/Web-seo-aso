"use client";

import { useState } from "react";
import { TicketIcon } from "@/components/icons";

type Period = { date: string; label: string };
type MonthOption = { value: string; label: string };

export function ResultsSearch({
  years,
  year,
  periods,
  date,
  ticket,
}: {
  years: string[];
  year: string;
  periods: Period[];
  date: string;
  ticket: string;
}) {
  const [listYear, setListYear] = useState(year);
  const [list, setList] = useState(periods);
  const [drawDate, setDrawDate] = useState(date);
  const [loading, setLoading] = useState(false);

  async function onYear(nextYear: string) {
    setListYear(nextYear);
    setLoading(true);
    try {
      const response = await fetch(`/api/lottery-periods?year=${nextYear}`);
      const data = (await response.json()) as { periods?: Period[] };
      const next = data.periods ?? [];
      setList(next);
      setDrawDate(next[0]?.date ?? "");
    } catch {
      setList([]);
      setDrawDate("");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form action="/results" className="lotto-check">
      <input name="n" defaultValue={ticket} inputMode="numeric" maxLength={6} placeholder="กรอกเลขสลาก" aria-label="เลขสลาก" />
      <select name="year" value={listYear} aria-label="ปี" onChange={(event) => onYear(event.target.value)}>
        {years.map((value) => (
          <option key={value} value={value}>
            {Number(value) + 543}
          </option>
        ))}
      </select>
      <select name="date" value={drawDate} aria-label="งวดประจำวันที่" onChange={(event) => setDrawDate(event.target.value)}>
        {list.length === 0 ? <option value="">ยังไม่มีรายการงวด</option> : null}
        {list.map((period) => (
          <option key={period.date} value={period.date}>
            {period.label}
          </option>
        ))}
      </select>
      <button type="submit" disabled={loading}>
        <TicketIcon />
        {loading ? "กำลังโหลดงวด" : "ตรวจผลรางวัล"}
      </button>
    </form>
  );
}

export function MonthFilter({ year, month, months }: { year: string; month: string; months: MonthOption[] }) {
  return (
    <form action="/results" className="lotto-filter">
      <h2>ตรวจหวยย้อนหลัง</h2>
      <input type="hidden" name="year" value={year} />
      <select name="month" aria-label="เลือกเดือน" defaultValue={month} onChange={(event) => event.currentTarget.form?.requestSubmit()}>
        <option value="">งวดล่าสุด</option>
        {months.map((item) => (
          <option key={item.value} value={item.value}>
            {item.label}
          </option>
        ))}
      </select>
    </form>
  );
}
