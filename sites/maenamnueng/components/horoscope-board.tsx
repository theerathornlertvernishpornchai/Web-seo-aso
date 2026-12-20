"use client";

import { useMemo, useState } from "react";
import { CopyButton } from "@/components/copy-button";
import { ShareButton } from "@/components/share-button";
import {
  bangkokWeekdayIndex,
  bangkokYmd,
  dailyQuotes,
  dayColors,
  hashText,
  reflectionTopics,
} from "@/lib/mongkol";

const topics = Object.keys(reflectionTopics) as (keyof typeof reflectionTopics)[];

export function HoroscopeBoard() {
  const [day, setDay] = useState(() => bangkokWeekdayIndex());
  const [topic, setTopic] = useState<(typeof topics)[number]>("กำลังใจ");

  const result = useMemo(() => {
    const items = reflectionTopics[topic];
    const seed = hashText(`${bangkokYmd()}${day}${topic}`);
    return {
      title: `ข้อคิดวันนี้ · ${topic}`,
      message: items[seed % items.length],
      quote: dailyQuotes[seed % dailyQuotes.length],
      dayLabel: dayColors[day]?.day ?? dayColors[0].day,
    };
  }, [day, topic]);

  const shareText = `${result.title}\n${result.message}\n${result.quote}`;

  return (
    <div className="v3-panel">
      <form
        className="grid gap-4 md:grid-cols-2"
        onSubmit={(event) => {
          event.preventDefault();
        }}
      >
        <label className="grid gap-2 text-sm">
          วันเกิด
          <select
            value={day}
            onChange={(event) => setDay(Number(event.target.value))}
            className="h-12 border border-gold/70 bg-white px-4"
          >
            {dayColors.map((item, index) => (
              <option key={item.day} value={index}>
                {item.day}
              </option>
            ))}
          </select>
        </label>
        <label className="grid gap-2 text-sm">
          หัวข้อ
          <select
            value={topic}
            onChange={(event) => setTopic(event.target.value as (typeof topics)[number])}
            className="h-12 border border-gold/70 bg-white px-4"
          >
            {topics.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>
      </form>
      <div className="v3-output mt-5">
        <p className="text-sm text-charcoal/70">วัน{result.dayLabel}</p>
        <h2 className="mt-2 text-2xl font-semibold text-burgundy">{result.title}</h2>
        <p className="mt-3 leading-8">{result.message}</p>
        <p className="mt-3 leading-8 text-charcoal/80">{result.quote}</p>
      </div>
      <p className="mt-4 text-sm leading-7 text-charcoal/70">
        ข้อคิดนี้ใช้ทบทวนตัวเอง ไม่ใช่คำทำนาย และไม่รับประกันผลลัพธ์เหนือธรรมชาติ
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <CopyButton text={shareText} />
        <ShareButton title="ข้อคิดประจำวัน" text={shareText} />
      </div>
    </div>
  );
}
