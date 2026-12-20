"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ListSearch } from "@/components/list-search";
import { dreams } from "@/lib/dreams";

export function DreamsBoard() {
  const [query, setQuery] = useState("");
  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return dreams;
    return dreams.filter((item) =>
      `${item.title} ${item.summary} ${item.meaning} ${item.luckyTwo.join(" ")} ${item.luckyThree.join(" ")}`
        .toLowerCase()
        .includes(needle),
    );
  }, [query]);

  return (
    <div>
      <ListSearch
        id="dream-search"
        label="ค้นหาทำนายฝัน"
        placeholder="เช่น งู ผี หรือเลข 56"
        value={query}
        onChange={setQuery}
        resultCount={visible.length}
        totalCount={dreams.length}
      />
      {visible.length === 0 ? (
        <p className="mt-8 leading-8 text-charcoal/75">ไม่พบความฝันตามคำค้นนี้</p>
      ) : (
        <ul className="dream-grid mt-8">
          {visible.map((item) => (
            <li key={item.slug}>
              <Link href={`/dreams/${item.slug}`} className="dream-card">
                {item.image ? (
                  <Image
                    src={item.image.src}
                    alt={item.image.alt}
                    width={item.image.width}
                    height={item.image.height}
                    sizes="(min-width: 1024px) 240px, (min-width: 768px) 30vw, 46vw"
                    className="dream-card-img"
                    loading="lazy"
                  />
                ) : (
                  <span className="dream-card-fallback" aria-hidden="true" />
                )}
                <span className="dream-card-body">
                  <h2 className="dream-card-title">{item.title}</h2>
                  <span className="dream-card-text">{item.summary}</span>
                  <span className="dream-card-text">เลขตามความเชื่อ {item.luckyTwo.join(" ")}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
