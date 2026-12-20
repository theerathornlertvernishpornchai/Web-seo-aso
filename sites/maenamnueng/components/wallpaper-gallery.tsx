"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  DownloadIcon,
  FlowerIcon,
  GridIcon,
  ImageIcon,
  LeafIcon,
  ShieldIcon,
  SparkleIcon,
} from "@/components/icons";
import { wallpaperCategories, wallpapers } from "@/lib/wallpapers";

function categoryIcon(category: (typeof wallpaperCategories)[number]) {
  switch (category) {
    case "ทั้งหมด":
      return <GridIcon />;
    case "พญานาค":
      return <SparkleIcon />;
    case "สิ่งศักดิ์สิทธิ์":
      return <ShieldIcon />;
    case "ดอกไม้มงคล":
      return <FlowerIcon />;
    case "สัญลักษณ์มงคล":
      return <ImageIcon />;
    case "ธรรมชาติ":
      return <LeafIcon />;
  }
}

export function WallpaperGallery() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<(typeof wallpaperCategories)[number]>("ทั้งหมด");

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return wallpapers.filter((item) => {
      const matchCategory = category === "ทั้งหมด" || item.category === category;
      const haystack = `${item.title} ${item.category} ${item.alt} ${item.summary}`.toLowerCase();
      const matchQuery = !needle || haystack.includes(needle);
      return matchCategory && matchQuery;
    });
  }, [category, query]);

  return (
    <div>
      <div className="wp-toolbar">
        <label className="wp-search">
          <span className="sr-only">ค้นหาวอลเปเปอร์</span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="ค้นหาชื่อภาพหรือหมวดหมู่"
            type="search"
          />
        </label>
        <div className="wp-filters" role="tablist" aria-label="หมวดหมู่วอลเปเปอร์">
          {wallpaperCategories.map((item) => (
            <button
              key={item}
              type="button"
              role="tab"
              aria-selected={category === item}
              className={category === item ? "wp-filter is-active" : "wp-filter"}
              onClick={() => setCategory(item)}
            >
              {categoryIcon(item)}
              {item}
            </button>
          ))}
        </div>
      </div>

      <p className="wp-count" aria-live="polite">
        แสดง {visible.length} จาก {wallpapers.length} ภาพ
      </p>

      {visible.length === 0 ? (
        <p className="wp-empty">ไม่พบภาพตามคำค้นหรือหมวดหมู่นี้ ลองเปลี่ยนคำค้นหรือเลือกทั้งหมด</p>
      ) : (
        <ul className="wp-grid">
          {visible.map((item, index) => (
            <li key={item.slug}>
              <article className="wp-card">
                <Link href={`/wallpapers/${item.slug}`} className="wp-card-link">
                  <span className="wp-card-art">
                    <Image
                      src={item.previewSrc}
                      alt={item.alt}
                      width={item.previewWidth}
                      height={item.previewHeight}
                      sizes="(min-width: 1024px) 200px, (min-width: 768px) 30vw, 46vw"
                      className="wp-card-img"
                      loading={index < 2 ? "eager" : "lazy"}
                    />
                  </span>
                  <span className="wp-card-body">
                    <span className="wp-card-cat">{item.category}</span>
                    <span className="wp-card-title">{item.title}</span>
                  </span>
                </Link>
                <a href={item.jpgSrc} download={item.jpgFilename} className="wp-download">
                  <DownloadIcon />
                  ดาวน์โหลดฟรี
                </a>
              </article>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
