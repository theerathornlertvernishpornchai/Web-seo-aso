"use client";

import { useMemo, useState } from "react";
import { ListSearch } from "@/components/list-search";
import { SpeakButton } from "@/components/speak-button";
import { reflectionLibrary } from "@/lib/mongkol";

export function ReflectionBoard() {
  const [query, setQuery] = useState("");
  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return reflectionLibrary;
    return reflectionLibrary.filter((item) =>
      `${item.topic} ${item.title} ${item.text}`.toLowerCase().includes(needle),
    );
  }, [query]);

  return (
    <section className="mt-10">
      <h2 className="text-2xl font-semibold text-burgundy">คลังข้อคิด {reflectionLibrary.length} รายการ</h2>
      <div className="mt-5">
        <ListSearch
          id="reflection-search"
          label="ค้นหาข้อคิด"
          placeholder="เช่น งาน การเงิน หรือกำลังใจ"
          value={query}
          onChange={setQuery}
          resultCount={visible.length}
          totalCount={reflectionLibrary.length}
        />
      </div>
      {visible.length === 0 ? (
        <p className="mt-8 leading-8 text-charcoal/75">ไม่พบข้อคิดตามคำค้นนี้</p>
      ) : (
        <ul className="mt-5 grid gap-4 md:grid-cols-2">
          {visible.map((item) => (
            <li key={item.id} id={item.id} className="v3-card">
              <p className="text-xs font-semibold text-gold">{item.topic}</p>
              <h3 className="mt-2 text-xl font-semibold text-burgundy">{item.title}</h3>
              <p className="mt-3 leading-8 text-charcoal/80">{item.text}</p>
              <div className="mt-4">
                <SpeakButton text={`${item.title}\n${item.text}`} label={item.title} />
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
