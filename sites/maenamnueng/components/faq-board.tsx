"use client";

import { useMemo, useState } from "react";
import { ListSearch } from "@/components/list-search";
import { SpeakButton } from "@/components/speak-button";
import { faqs } from "@/lib/content";

export function FaqBoard() {
  const [query, setQuery] = useState("");
  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return faqs;
    return faqs.filter((item) => `${item.question} ${item.answer}`.toLowerCase().includes(needle));
  }, [query]);

  return (
    <div>
      <ListSearch
        id="faq-search"
        label="ค้นหาคำถาม"
        placeholder="เช่น ผลสลาก วันพระ หรือดาวน์โหลด"
        value={query}
        onChange={setQuery}
        resultCount={visible.length}
        totalCount={faqs.length}
      />
      {visible.length === 0 ? (
        <p className="mt-8 leading-8 text-charcoal/75">ไม่พบคำถามตามคำค้นนี้</p>
      ) : (
        <div className="mt-10 divide-y divide-gold/40 border-y border-gold/40">
          {visible.map((item) => (
            <details key={item.question} className="group py-5">
              <summary className="cursor-pointer text-lg font-medium text-burgundy">{item.question}</summary>
              <p className="mt-3 max-w-3xl leading-8 text-charcoal/80">{item.answer}</p>
              <div className="mt-4">
                <SpeakButton text={`${item.question}\n${item.answer}`} label={item.question} />
              </div>
            </details>
          ))}
        </div>
      )}
    </div>
  );
}
