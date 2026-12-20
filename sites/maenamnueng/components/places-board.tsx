"use client";

import { useMemo, useState } from "react";
import { BookmarkButton } from "@/components/bookmark-button";
import { ExternalIcon, MapIcon } from "@/components/icons";
import { PlacePhotoFigure } from "@/components/place-photo";
import { sacredPlaces } from "@/lib/mongkol";
import { photosForPlace } from "@/lib/place-photos";

export function PlacesBoard() {
  const [query, setQuery] = useState("");
  const [province, setProvince] = useState("all");
  const [category, setCategory] = useState("all");

  const provinces = useMemo(() => [...new Set(sacredPlaces.map((item) => item.province))], []);
  const categories = useMemo(() => [...new Set(sacredPlaces.map((item) => item.category))], []);

  const visible = sacredPlaces.filter((item) => {
    const haystack = `${item.name} ${item.province} ${item.category} ${item.summary}`.toLowerCase();
    const matchQuery = !query.trim() || haystack.includes(query.trim().toLowerCase());
    const matchProvince = province === "all" || item.province === province;
    const matchCategory = category === "all" || item.category === category;
    return matchQuery && matchProvince && matchCategory;
  });

  return (
    <div>
      <div className="v3-panel grid gap-4 md:grid-cols-3">
        <label className="grid gap-2 text-sm">
          ค้นหาชื่อสถานที่
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="h-12 border border-gold/70 bg-white px-4"
            placeholder="เช่น คำชะโนด"
          />
        </label>
        <label className="grid gap-2 text-sm">
          จังหวัด
          <select
            value={province}
            onChange={(event) => setProvince(event.target.value)}
            className="h-12 border border-gold/70 bg-white px-4"
          >
            <option value="all">ทุกจังหวัด</option>
            {provinces.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>
        <label className="grid gap-2 text-sm">
          หมวดหมู่
          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            className="h-12 border border-gold/70 bg-white px-4"
          >
            <option value="all">ทุกหมวด</option>
            {categories.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>
      </div>
      {visible.length === 0 ? (
        <p className="mt-6 leading-8 text-charcoal/75">ไม่พบสถานที่ตามเงื่อนไขนี้ ลองเปลี่ยนคำค้นหรือตัวกรอง</p>
      ) : (
        <ul className="mt-6 grid gap-5 md:grid-cols-2">
          {visible.map((item) => {
            const photos = photosForPlace(item.slug);
            const cover = photos.find((photo) => photo.role === "cover");
            const gallery = photos.filter((photo) => photo.role === "gallery");
            return (
            <li key={item.slug} id={item.slug} className="v3-card overflow-hidden p-0">
              {cover ? (
                <PlacePhotoFigure
                  photo={cover}
                  sizes="(min-width: 768px) 520px, 100vw"
                  priority={item.slug === "wat-saman-rattanaram"}
                />
              ) : null}
              <div className="p-5">
              <p className="text-xs font-semibold text-gold">
                {item.province} · {item.category}
              </p>
              <h2 className="mt-2 text-2xl font-semibold text-burgundy">{item.name}</h2>
              <p className="mt-3 leading-8 text-charcoal/80">{item.summary}</p>
              <p className="mt-2 text-sm text-charcoal/70">ที่ตั้ง: {item.location}</p>
              <p className="mt-2 text-sm leading-7 text-charcoal/70">{item.note}</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a href={item.mapUrl} className="btn-gold" target="_blank" rel="noopener noreferrer">
                  <MapIcon />
                  เปิดแผนที่
                </a>
                <a href={item.sourceUrl} className="btn-ghost" target="_blank" rel="noopener noreferrer">
                  <ExternalIcon />
                  {item.sourceLabel}
                </a>
                <BookmarkButton id={`place:${item.slug}`} />
              </div>
              {gallery.length > 0 ? (
                <ul className="place-gallery mt-5">
                  {gallery.map((photo) => (
                    <li key={photo.id}>
                      <PlacePhotoFigure photo={photo} sizes="(min-width: 768px) 240px, 46vw" />
                    </li>
                  ))}
                </ul>
              ) : null}
              </div>
            </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
