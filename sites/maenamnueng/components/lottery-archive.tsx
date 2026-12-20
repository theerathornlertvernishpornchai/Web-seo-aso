"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronDownIcon } from "@/components/icons";

export type ArchiveRow = {
  date: string;
  label: string;
  first: string;
  front3: [string, string];
  back3: [string, string];
  back2: string;
};

const step = 5;

function pair(values: [string, string]) {
  return values
    .filter((value) => value && value !== "—")
    .sort((left, right) => Number(right) - Number(left))
    .join(" | ");
}

export function LotteryArchive({
  draws,
  pendingDates,
  year,
}: {
  draws: ArchiveRow[];
  pendingDates: string[];
  year: string;
}) {
  const [rows, setRows] = useState(draws);
  const [rest, setRest] = useState(pendingDates);
  const [loading, setLoading] = useState(false);

  async function showMore() {
    const nextDates = rest.slice(0, step);
    setLoading(true);
    try {
      const found = await Promise.all(
        nextDates.map(async (date) => {
          const response = await fetch(`/api/lottery-summary?date=${date}`);
          const data = (await response.json()) as { draw?: ArchiveRow | null };
          return data.draw ?? null;
        }),
      );
      setRows((current) => [...current, ...found.filter((row): row is ArchiveRow => Boolean(row))]);
      setRest((current) => current.slice(step));
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <div className="lotto-archive">
        {rows.map((draw) => (
          <article key={draw.date}>
            <header>
              <h3>ตรวจหวย {draw.label}</h3>
              <Link href={`/results?year=${year}&date=${draw.date}`}>รางวัลอื่น</Link>
            </header>
            <div className="lotto-split">
              <p>
                <span>รางวัลที่ 1</span>
                <strong className="is-first">{draw.first}</strong>
              </p>
              <p>
                <span>เลขหน้า 3 ตัว</span>
                <strong>{pair(draw.front3)}</strong>
              </p>
              <p>
                <span>เลขท้าย 3 ตัว</span>
                <strong>{pair(draw.back3)}</strong>
              </p>
              <p>
                <span>เลขท้าย 2 ตัว</span>
                <strong>{draw.back2}</strong>
              </p>
            </div>
          </article>
        ))}
      </div>
      {rest.length > 0 ? (
        <button type="button" className="lotto-more" onClick={showMore} disabled={loading} aria-label="ดูงวดก่อนหน้า">
          <ChevronDownIcon />
        </button>
      ) : null}
    </>
  );
}
