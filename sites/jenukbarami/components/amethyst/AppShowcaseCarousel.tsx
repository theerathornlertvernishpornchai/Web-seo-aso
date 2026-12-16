"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useState } from "react";
import { amethystConfig } from "@/lib/amethyst-config";
import { GoldOrnamentDivider } from "./MagicOrnaments";

const SCREENSHOTS = amethystConfig.assets.screenshots;

export function AppShowcaseCarousel() {
  const [index, setIndex] = useState(0);
  const prefersReduced = useReducedMotion();

  const total = SCREENSHOTS.length;
  const prevIdx = (index - 1 + total) % total;
  const nextIdx = (index + 1) % total;

  const goPrev = useCallback(() => setIndex((i) => (i - 1 + total) % total), [total]);
  const goNext = useCallback(() => setIndex((i) => (i + 1) % total), [total]);

  const current = SCREENSHOTS[index];

  return (
    <section
      id="showcase"
      className="relative overflow-hidden py-20 sm:py-28"
      aria-labelledby="showcase-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <GoldOrnamentDivider label="IN-APP GALLERY" />
          <h2
            id="showcase-heading"
            className="af-font-display mt-4 text-3xl font-bold text-[#F5F0FF] sm:text-5xl"
          >
            สัมผัสหน้าจอจริงของแอป{" "}
            <span className="af-gold-text">เจ๊นุ๊กบารมี</span>
          </h2>
          <p className="mt-4 text-base text-[#ADA0C5] sm:text-lg">
            ภาพหน้าจอจริงทั้ง {total} หน้าจากตัวแอปพลิเคชัน เลื่อนดูประสบการณ์ใช้งานจริงในทุกฟังก์ชัน
          </p>
        </div>

        {/* 3-Phone Depth Perspective Stage */}
        <div
          className="relative mt-14 flex items-center justify-center gap-4 sm:gap-8"
          role="region"
          aria-roledescription="carousel"
          aria-label="แกลเลอรีภาพหน้าจอแอปเจ๊นุ๊กบารมี"
        >
          {/* Left Flanking Phone (Desktop/Tablet) */}
          <button
            type="button"
            onClick={goPrev}
            aria-label={`ดูภาพก่อนหน้า: ${SCREENSHOTS[prevIdx].title}`}
            className="hidden w-[180px] shrink-0 -rotate-6 scale-90 opacity-45 transition duration-300 hover:opacity-75 md:block lg:w-[215px]"
          >
            <div className="af-phone-frame">
              <div className="af-phone-screen aspect-[1170/2532]">
                <Image
                  src={SCREENSHOTS[prevIdx].src}
                  alt={SCREENSHOTS[prevIdx].title}
                  width={1170}
                  height={2532}
                  sizes="215px"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </button>

          {/* Center Hero Phone */}
          <div className="relative z-10 flex flex-col items-center">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-6 rounded-full bg-[#A855F7]/25 blur-[75px]"
            />

            <div className="relative w-[245px] sm:w-[280px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={prefersReduced ? false : { opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={prefersReduced ? undefined : { opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3 }}
                  className="af-phone-frame"
                >
                  <div className="af-phone-screen aspect-[1170/2532]">
                    <Image
                      src={current.src}
                      alt={current.title}
                      width={1170}
                      height={2532}
                      sizes="(max-width: 640px) 245px, 280px"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Right Flanking Phone (Desktop/Tablet) */}
          <button
            type="button"
            onClick={goNext}
            aria-label={`ดูภาพถัดไป: ${SCREENSHOTS[nextIdx].title}`}
            className="hidden w-[180px] shrink-0 rotate-6 scale-90 opacity-45 transition duration-300 hover:opacity-75 md:block lg:w-[215px]"
          >
            <div className="af-phone-frame">
              <div className="af-phone-screen aspect-[1170/2532]">
                <Image
                  src={SCREENSHOTS[nextIdx].src}
                  alt={SCREENSHOTS[nextIdx].title}
                  width={1170}
                  height={2532}
                  sizes="215px"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </button>
        </div>

        {/* Active Caption + Controls */}
        <div className="mx-auto mt-10 max-w-xl text-center">
          <p className="af-font-accent text-xs tracking-[0.24em] text-[#E8C77B] uppercase">
            SCREEN {current.id} / {String(total).padStart(2, "0")}
          </p>
          <h3 className="af-font-display mt-1.5 text-2xl font-bold text-[#F5F0FF] sm:text-3xl">
            {current.title}
          </h3>
          <p className="mt-2 text-sm text-[#ADA0C5] sm:text-base">{current.caption}</p>

          <div className="mt-6 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={goPrev}
              aria-label="ภาพหน้าจอก่อนหน้า"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E8C77B]/40 bg-[#291844] text-[#F5F0FF] transition hover:border-[#E8C77B] hover:bg-[#331F54]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div className="flex flex-wrap items-center justify-center gap-1.5" role="tablist">
              {SCREENSHOTS.map((shot, idx) => (
                <button
                  key={shot.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === index}
                  aria-label={`ภาพที่ ${idx + 1}: ${shot.title}`}
                  onClick={() => setIndex(idx)}
                  className={`h-2.5 rounded-full transition-all ${
                    idx === index
                      ? "w-7 bg-[#E8C77B] shadow-[0_0_10px_rgba(232,199,123,0.75)]"
                      : "w-2.5 bg-[#A855F7]/35 hover:bg-[#D8B4FE]/70"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={goNext}
              aria-label="ภาพหน้าจอถัดไป"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E8C77B]/40 bg-[#291844] text-[#F5F0FF] transition hover:border-[#E8C77B] hover:bg-[#331F54]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
