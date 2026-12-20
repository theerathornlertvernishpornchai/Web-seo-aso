"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "@/components/icons";
import { wallpapers } from "@/lib/wallpapers";

export function WallpaperSlider() {
  const scrollerRef = useRef<HTMLUListElement>(null);
  const [paused, setPaused] = useState(false);

  function scrollByCard(direction: -1 | 1) {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const card = scroller.querySelector("li");
    const amount = (card?.getBoundingClientRect().width ?? 240) + 16;
    scroller.scrollBy({ left: direction * amount, behavior: "smooth" });
  }

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const timer = window.setInterval(() => {
      if (paused || document.hidden) return;
      const atEnd = scroller.scrollLeft + scroller.clientWidth >= scroller.scrollWidth - 8;
      if (atEnd) {
        scroller.scrollTo({ left: 0, behavior: "smooth" });
        return;
      }
      const card = scroller.querySelector("li");
      const amount = (card?.getBoundingClientRect().width ?? 240) + 16;
      scroller.scrollBy({ left: amount, behavior: "smooth" });
    }, 3800);

    return () => window.clearInterval(timer);
  }, [paused]);

  return (
    <div
      className="wp-home-slider"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setPaused(false);
        }
      }}
    >
      <div className="wp-home-slider-bar">
        <p className="wp-home-slider-hint">เลื่อนดูภาพอื่นได้ หรือกดลูกศร</p>
        <div className="wp-home-slider-nav">
          <button type="button" className="wp-home-slider-btn" onClick={() => scrollByCard(-1)} aria-label="ภาพก่อนหน้า">
            <ChevronLeftIcon />
          </button>
          <button type="button" className="wp-home-slider-btn" onClick={() => scrollByCard(1)} aria-label="ภาพถัดไป">
            <ChevronRightIcon />
          </button>
        </div>
      </div>
      <ul
        ref={scrollerRef}
        className="wp-home-slider-track"
        tabIndex={0}
        aria-label="วอลเปเปอร์และภาพมงคล"
        onPointerDown={() => setPaused(true)}
      >
        {wallpapers.map((item) => (
          <li key={item.slug} className="wp-home-slide">
            <Link href={`/wallpapers/${item.slug}`} className="wp-home-slide-link">
              <Image
                src={item.previewSrc}
                alt={item.alt}
                width={item.previewWidth}
                height={item.previewHeight}
                sizes="(min-width: 1024px) 220px, (min-width: 768px) 28vw, 62vw"
                className="wp-home-slide-img"
                loading="lazy"
              />
              <span className="wp-home-slide-body">
                <span className="wp-home-slide-cat">{item.category}</span>
                <span className="wp-home-slide-title">{item.title}</span>
                <span className="wp-home-slide-action">ดูและดาวน์โหลด</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
