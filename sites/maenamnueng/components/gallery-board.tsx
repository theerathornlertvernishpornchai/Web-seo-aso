"use client";

import Image from "next/image";
import { useCallback, useEffect, useId, useMemo, useRef, useState, type RefObject } from "react";
import {
  approvedGalleryImages,
  galleryCategories,
  galleryCategoryLabel,
  type GalleryCategoryId,
  type GalleryImage,
} from "@/lib/gallery";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
  GridIcon,
  ImageIcon,
  MapIcon,
  PersonIcon,
  SparkleIcon,
} from "@/components/icons";
import { ListSearch } from "@/components/list-search";
import styles from "@/app/gallery/gallery.module.css";

function galleryFilterIcon(id: GalleryCategoryId | "all") {
  switch (id) {
    case "all":
      return <GridIcon />;
    case "illustrations":
      return <ImageIcon />;
    case "portraits":
      return <PersonIcon />;
    case "ai":
      return <SparkleIcon />;
    case "places":
      return <MapIcon />;
  }
}

export function GalleryBoard() {
  const images = approvedGalleryImages();
  const [category, setCategory] = useState<GalleryCategoryId | "all">("all");
  const [query, setQuery] = useState("");
  const [activeId, setActiveId] = useState<string | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return images.filter((item) => {
      const matchCategory = category === "all" || item.category === category;
      const haystack = `${item.caption} ${item.alt} ${item.credit} ${galleryCategoryLabel(item.category)}`.toLowerCase();
      return matchCategory && (!needle || haystack.includes(needle));
    });
  }, [category, images, query]);
  const activeIndex = visible.findIndex((item) => item.id === activeId);
  const active = activeIndex >= 0 ? visible[activeIndex] : null;

  const step = useCallback(
    (direction: number) => {
      if (visible.length === 0 || activeIndex < 0) return;
      const next = (activeIndex + direction + visible.length) % visible.length;
      setActiveId(visible[next].id);
    },
    [activeIndex, visible],
  );

  useEffect(() => {
    if (!active) return;
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveId(null);
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, step]);

  return (
    <>
      <div className="mt-6">
        <ListSearch
          id="gallery-search"
          label="ค้นหาคลังภาพ"
          placeholder="เช่น แม่น้ำหนึ่ง วัด หรือภาพประกอบ"
          value={query}
          onChange={setQuery}
          resultCount={visible.length}
          totalCount={images.length}
        />
      </div>
      <div className={styles.filters} role="tablist" aria-label="หมวดหมู่ภาพ">
        {galleryCategories.map((item) => {
          const selected = category === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={selected}
              className={selected ? styles.filterActive : styles.filter}
              onClick={() => {
                setCategory(item.id);
                setActiveId(null);
              }}
            >
              {galleryFilterIcon(item.id)}
              {item.label}
            </button>
          );
        })}
      </div>

      <p className={styles.note}>
        คลังภาพแสดงเฉพาะไฟล์ที่สถานะสิทธิ์เป็น APPROVED
        ภาพข่าวหรือภาพถ่ายที่ยังไม่ได้รับสิทธิ์จะไม่ถูกนำขึ้นหน้านี้
      </p>

      {visible.length === 0 ? (
        <p className={styles.empty}>
          หมวด{category === "all" ? "นี้" : galleryCategoryLabel(category)} ยังไม่มีภาพที่ได้รับสิทธิ์เผยแพร่
        </p>
      ) : (
        <ul className={styles.grid}>
          {visible.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                className={
                  item.category === "portraits" || item.category === "ai"
                    ? `${styles.card} ${styles.cardPortrait}`
                    : styles.card
                }
                onClick={() => setActiveId(item.id)}
              >
                <Image
                  src={item.webpSrc}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  sizes="(min-width: 1024px) 340px, (min-width: 640px) 46vw, 100vw"
                />
                <span className={styles.cardBody}>
                  <strong>{item.caption}</strong>
                  <span>
                    {galleryCategoryLabel(item.category)} · เครดิต {item.credit}
                  </span>
                  <span className={styles.cardOpen}>
                    <ImageIcon />
                    ดูภาพ
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}

      {active ? (
        <Lightbox
          image={active}
          titleId={titleId}
          closeRef={closeRef}
          onClose={() => setActiveId(null)}
          onPrev={() => step(-1)}
          onNext={() => step(1)}
        />
      ) : null}
    </>
  );
}

function Lightbox({
  image,
  titleId,
  closeRef,
  onClose,
  onPrev,
  onNext,
}: {
  image: GalleryImage;
  titleId: string;
  closeRef: RefObject<HTMLButtonElement | null>;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  return (
    <div className={styles.lightbox} onClick={onClose}>
      <div
        className={styles.dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(event) => event.stopPropagation()}
      >
        <Image
          src={image.webpSrc}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes="(min-width: 920px) 920px, 100vw"
        />
        <div className={styles.dialogBody}>
          <h2 id={titleId}>{image.caption}</h2>
          <p>{image.alt}</p>
          <p>
            หมวด {galleryCategoryLabel(image.category)} · เครดิต {image.credit} · แหล่งที่มา {image.sourceLabel}
            {image.sourceUrl ? (
              <>
                {" "}
                <a href={image.sourceUrl} rel="noopener noreferrer">
                  เปิดแหล่งต้นทาง
                </a>
              </>
            ) : null}
          </p>
          <div className={styles.toolbar}>
            <button type="button" onClick={onPrev}>
              <ChevronLeftIcon />
              ภาพก่อนหน้า
            </button>
            <button type="button" onClick={onNext}>
              <ChevronRightIcon />
              ภาพถัดไป
            </button>
            <button ref={closeRef} type="button" onClick={onClose}>
              <CloseIcon />
              ปิด
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
