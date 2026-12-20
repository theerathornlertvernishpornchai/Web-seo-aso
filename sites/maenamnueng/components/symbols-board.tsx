"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ListSearch } from "@/components/list-search";
import { SpeakButton } from "@/components/speak-button";
import { sacredSymbols } from "@/lib/mongkol";

export function SymbolsBoard() {
  const [query, setQuery] = useState("");
  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return sacredSymbols;
    return sacredSymbols.filter((item) =>
      `${item.title} ${item.summary} ${item.linkLabel}`.toLowerCase().includes(needle),
    );
  }, [query]);

  return (
    <div>
      <ListSearch
        id="symbol-search"
        label="ค้นหาสิ่งมงคล"
        placeholder="เช่น พญานาค พระพิฆเนศ หรือดอกบัว"
        value={query}
        onChange={setQuery}
        resultCount={visible.length}
        totalCount={sacredSymbols.length}
      />
      {visible.length === 0 ? (
        <p className="mt-8 leading-8 text-charcoal/75">ไม่พบสิ่งมงคลตามคำค้นนี้</p>
      ) : (
        <ul className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((item) => (
            <li key={item.slug} id={item.slug} className="v3-card">
              <p className="text-xs font-semibold text-gold">ความเชื่อและวัฒนธรรม</p>
              <h2 className="mt-2 text-2xl font-semibold text-burgundy">{item.title}</h2>
              <p className="mt-3 leading-8 text-charcoal/80">{item.summary}</p>
              <div className="mt-4">
                <SpeakButton text={`${item.title}\n${item.summary}`} label={item.title} />
              </div>
              <Link href={item.href} className="mt-4 inline-block text-sm text-ruby underline underline-offset-4">
                {item.linkLabel}
              </Link>
              {"sourceUrl" in item && item.sourceUrl ? (
                <p className="mt-3 text-sm text-charcoal/65">
                  แหล่งอ่านเพิ่มเติม:{" "}
                  <a href={item.sourceUrl} className="text-ruby underline underline-offset-4" target="_blank" rel="noopener noreferrer">
                    {item.sourceLabel}
                  </a>
                </p>
              ) : null}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
