"use client";

import { useEffect, useState, type FormEvent } from "react";

type Period = { date: string; label: string };
type TicketResult = { number: string; won: boolean; rewards: string[] };

const currentCivilYear = new Date().getFullYear();
const years = Array.from({ length: currentCivilYear - 2017 + 1 }, (_, index) => String(currentCivilYear - index));

export function RewardSearch() {
  const [year, setYear] = useState(String(currentCivilYear));
  const [periods, setPeriods] = useState<Period[]>([]);
  const [date, setDate] = useState("");
  const [numbers, setNumbers] = useState(["", "", "", "", "", ""]);
  const [results, setResults] = useState<TicketResult[] | null>(null);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  useEffect(() => {
    let ignore = false;
    setError("");
    fetch(`/api/lottery-periods?year=${year}`)
      .then((response) => response.json())
      .then((data: { periods?: Period[] }) => {
        if (ignore) return;
        const next = data.periods ?? [];
        setPeriods(next);
        setDate(next[0]?.date ?? "");
        setResults(null);
      })
      .catch(() => {
        if (!ignore) setError("ยังดึงรายการงวดของปีนี้ไม่ได้");
      });
    return () => {
      ignore = true;
    };
  }, [year]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const tickets = numbers.map((value) => value.replace(/\D/g, "")).filter((value) => value.length === 6);
    if (!date || tickets.length === 0) {
      setError("เลือกงวด แล้วกรอกเลขสลาก 6 หลักอย่างน้อย 1 ใบ");
      setResults(null);
      return;
    }
    setPending(true);
    setError("");
    try {
      const response = await fetch("/api/lottery-check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ periodDate: date, numbers: tickets }),
      });
      const data = (await response.json()) as { results?: TicketResult[]; error?: string };
      if (!response.ok || !data.results) {
        setResults(null);
        setError(data.error || "ตรวจผลไม่สำเร็จ");
        return;
      }
      setResults(data.results);
    } catch {
      setResults(null);
      setError("ตรวจผลไม่สำเร็จ");
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="border border-gold/60 bg-white p-5 sm:p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1 text-sm">
          ปี
          <select
            value={year}
            onChange={(event) => setYear(event.target.value)}
            className="border border-gold/70 bg-ivory px-3 py-2 text-base"
          >
            {years.map((value) => (
              <option key={value} value={value}>
                {Number(value) + 543}
              </option>
            ))}
          </select>
        </label>
        <label className="grid gap-1 text-sm">
          งวดประจำวันที่
          <select
            value={date}
            onChange={(event) => setDate(event.target.value)}
            className="border border-gold/70 bg-ivory px-3 py-2 text-base"
          >
            {periods.length === 0 ? <option value="">ไม่มีงวดในปีนี้</option> : null}
            {periods.map((period) => (
              <option key={period.date} value={period.date}>
                {period.label}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {numbers.map((value, index) => (
          <label key={index} className="grid gap-1 text-sm">
            เลขสลาก {index + 1}
            <input
              value={value}
              inputMode="numeric"
              maxLength={6}
              placeholder="กรอกเลขสลาก 6 หลัก"
              onChange={(event) => {
                const next = [...numbers];
                next[index] = event.target.value.replace(/\D/g, "").slice(0, 6);
                setNumbers(next);
              }}
              className="border border-gold/70 bg-ivory px-3 py-2 text-lg tracking-[0.25em]"
            />
          </label>
        ))}
      </div>
      <button type="submit" className="btn-gold mt-5" disabled={pending}>
        {pending ? "กำลังตรวจ" : "ตรวจผลรางวัล"}
      </button>
      {error ? <p className="mt-4 text-sm text-ruby">{error}</p> : null}
      {results ? (
        <ul className="mt-5 divide-y divide-gold/40 border-y border-gold/40">
          {results.map((item) => (
            <li key={item.number} className={item.won ? "win-row" : "py-3"}>
              {item.won ? <span className="win-badge">✓ ถูกรางวัล</span> : null}
              <p className="text-lg tracking-[0.2em]">{item.number}</p>
              <p className="text-sm">{item.won ? item.rewards.join(" · ") : "ไม่ถูกรางวัลในงวดนี้"}</p>
            </li>
          ))}
        </ul>
      ) : null}
    </form>
  );
}
