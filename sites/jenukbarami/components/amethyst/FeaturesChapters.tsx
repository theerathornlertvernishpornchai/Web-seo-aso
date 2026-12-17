"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Check, Sparkles } from "lucide-react";
import { APP_FEATURE_CHAPTERS } from "@/lib/amethyst-config";
import { GoldOrnamentDivider } from "./MagicOrnaments";

export function FeaturesChapters() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="features"
      className="relative py-20 sm:py-28"
      aria-labelledby="features-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <GoldOrnamentDivider label="CORE CAPABILITIES" />
          <h2
            id="features-heading"
            className="af-font-display mt-4 text-3xl font-bold text-[#F5F0FF] sm:text-5xl"
          >
            ครบทุกฟังก์ชันตรวจสลาก ในดีไซน์ระดับ{" "}
            <span className="af-gold-text">Amethyst Fortune</span>
          </h2>
          <p className="mt-4 text-base text-[#ADA0C5] sm:text-lg">
            ทุกความสามารถด้านล่างอ้างอิงจากฟังก์ชันที่ทำงานได้จริงภายในแอปพลิเคชันเจ๊นุ๊กบารมี
            พร้อมภาพหน้าจอจริงจากตัวแอป
          </p>
        </div>

        {/* Alternating Split-Screen Story Chapters (Not a repetitive card grid) */}
        <div className="mt-16 space-y-20 lg:space-y-28">
          {APP_FEATURE_CHAPTERS.map((chapter, index) => {
            const isReversed = index % 2 === 1;

            return (
              <motion.article
                key={chapter.id}
                initial={prefersReduced ? false : { opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14"
              >
                {/* Visual Stage */}
                <div
                  className={`relative flex items-center justify-center lg:col-span-5 ${
                    isReversed ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  {/* Ambient Glow Backdrop */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute h-64 w-64 rounded-full bg-[#8B5CF6]/25 blur-[80px]"
                  />

                  {/* Optional Accent Artwork behind Phone */}
                  {chapter.accentArtwork && (
                    <div className="pointer-events-none absolute -right-2 -bottom-6 z-20 hidden h-28 w-28 overflow-hidden rounded-2xl border border-[#E8C77B]/50 bg-[#1C1035] shadow-[0_14px_34px_rgba(5,2,14,0.8)] sm:block">
                      <Image
                        src={chapter.accentArtwork}
                        alt=""
                        width={112}
                        height={112}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  )}

                  <div className="relative z-10 w-[235px] sm:w-[265px]">
                    <div className="af-phone-frame">
                      <div className="af-phone-screen aspect-[1170/2532]">
                        <Image
                          src={chapter.screenshot}
                          alt={chapter.screenshotAlt}
                          width={1170}
                          height={2532}
                          sizes="(max-width: 640px) 235px, 265px"
                          className="h-full w-full object-cover"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Narrative Column */}
                <div
                  className={`lg:col-span-7 ${
                    isReversed ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#E8C77B]/35 bg-[#291844]/75 px-3.5 py-1 text-xs font-semibold text-[#E8C77B]">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span className="af-font-accent tracking-[0.18em]">
                      0{index + 1} • {chapter.eyebrow}
                    </span>
                  </div>

                  <h3 className="af-font-display mt-4 text-2xl font-bold text-[#F5F0FF] sm:text-4xl">
                    {chapter.title}
                  </h3>

                  <p className="mt-4 text-base leading-relaxed text-[#ADA0C5]">
                    {chapter.description}
                  </p>

                  <ul className="mt-6 space-y-3 border-t border-[#E8C77B]/20 pt-6">
                    {chapter.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-3 text-sm leading-relaxed text-[#F5F0FF]/90 sm:text-base"
                      >
                        <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#E8C77B]/50 bg-[#291844] text-[#E8C77B]">
                          <Check className="h-3 w-3" />
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
