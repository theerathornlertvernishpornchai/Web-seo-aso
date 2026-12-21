"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ListSearch } from "@/components/list-search";
import { articles } from "@/lib/content";
import { formatThaiDate } from "@/lib/format";
import {
  gloGuideCover,
  gloGuideDescription,
  gloGuidePublishedAt,
  gloGuideTitle,
} from "@/lib/government-lottery-guide";

type ArticleCard = {
  slug: string;
  publishedAt: string;
  kicker: string;
  title: string;
  summary: string;
  body: string[];
  figures?: { src: string; alt: string; width: number; height: number }[];
};

const localCatalog: ArticleCard[] = [
  {
    slug: "government-lottery-guide",
    publishedAt: gloGuidePublishedAt,
    kicker: "ความรู้สลาก",
    title: gloGuideTitle,
    summary: gloGuideDescription,
    body: [gloGuideDescription, "ประเภทสลาก วิธีตรวจผลรางวัล สลาก 6 หลัก สลาก N3"],
    figures: [gloGuideCover],
  },
  ...articles,
];

export function ArticlesBoard({ extra = [] }: { extra?: ArticleCard[] }) {
  const catalog = useMemo(() => [...extra, ...localCatalog], [extra]);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("ทั้งหมด");
  const categories = useMemo(() => ["ทั้งหมด", ...new Set(catalog.map((item) => item.kicker))], [catalog]);
  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return catalog.filter((item) => {
      const matchCategory = category === "ทั้งหมด" || item.kicker === category;
      const haystack = `${item.title} ${item.kicker} ${item.summary} ${item.body.join(" ")}`.toLowerCase();
      return matchCategory && (!needle || haystack.includes(needle));
    });
  }, [catalog, category, query]);

  return (
    <div>
      <ListSearch
        id="article-search"
        label="ค้นหาบทความ"
        placeholder="เช่น สลากกินแบ่ง ทำบุญ หรือสีมงคล"
        value={query}
        onChange={setQuery}
        resultCount={visible.length}
        totalCount={catalog.length}
      />
      <div className="article-filters" role="tablist" aria-label="หมวดบทความ">
        {categories.map((item) => (
          <button
            key={item}
            type="button"
            role="tab"
            aria-selected={category === item}
            className={category === item ? "article-filter is-active" : "article-filter"}
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
      </div>
      {visible.length === 0 ? (
        <p className="mt-8 leading-8 text-charcoal/75">ไม่พบบทความตามคำค้นนี้</p>
      ) : (
        <ul className="article-grid mt-8">
          {visible.map((article) => {
            const cover = article.figures?.[0];
            return (
              <li key={article.slug}>
                <article className="article-card">
                  <Link href={`/articles/${article.slug}`} className="article-card-link">
                    <span className="article-card-media">
                      {cover ? (
                        <Image
                          src={cover.src}
                          alt={cover.alt}
                          width={cover.width}
                          height={cover.height}
                          sizes="(min-width: 1024px) 340px, (min-width: 768px) 46vw, 100vw"
                          className="article-card-img"
                          loading="lazy"
                        />
                      ) : (
                        <span className="article-card-fallback" aria-hidden="true" />
                      )}
                      <span className="article-card-badge">{article.kicker}</span>
                    </span>
                    <span className="article-card-body">
                      <h2 className="article-card-title">{article.title}</h2>
                      <span className="article-card-summary">{article.summary}</span>
                      <time dateTime={article.publishedAt}>{formatThaiDate(article.publishedAt)}</time>
                      <span className="article-card-more">อ่านบทความ</span>
                    </span>
                  </Link>
                </article>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
