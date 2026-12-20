"use client";

import { useMemo, useState } from "react";
import { CopyButton } from "@/components/copy-button";
import { SpeakButton } from "@/components/speak-button";
import { prayers } from "@/lib/mongkol";

export function PrayerList() {
  const [query, setQuery] = useState("");
  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return prayers;
    return prayers.filter((item) =>
      `${item.title} ${item.category} ${item.meaning} ${item.text}`.toLowerCase().includes(needle),
    );
  }, [query]);

  return (
    <div>
      <label className="grid max-w-xl gap-2 text-sm">
        ค้นหาบทสวด
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          className="h-12 border border-gold/70 bg-white px-4"
          placeholder="เช่น เมตตา หรือ นะโม"
        />
      </label>
      {visible.length === 0 ? (
        <p className="mt-6 leading-8 text-charcoal/75">ไม่พบบทสวดตามคำค้นนี้</p>
      ) : (
        <ul className="mt-6 grid gap-5">
          {visible.map((item) => (
            <li key={item.id} id={item.id} className="v3-card">
              <p className="text-xs font-semibold text-gold">{item.category}</p>
              <h2 className="mt-2 text-2xl font-semibold text-burgundy">{item.title}</h2>
              <p className="mt-3 leading-8 text-charcoal/80">{item.meaning}</p>
              <pre className="v3-prayer">{item.text}</pre>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <SpeakButton text={`${item.title}\n${item.text}`} label={item.title} />
                <CopyButton text={item.text} label="คัดลอกบทนี้" iconOnly />
                {item.sourceUrl.startsWith("http") ? (
                  <a href={item.sourceUrl} className="text-sm text-ruby underline underline-offset-4" target="_blank" rel="noopener noreferrer">
                    {item.sourceLabel}
                  </a>
                ) : (
                  <span className="text-sm text-charcoal/65">{item.sourceLabel}</span>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
