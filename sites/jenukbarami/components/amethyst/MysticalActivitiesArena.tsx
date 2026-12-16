"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Info, Sparkles } from "lucide-react";
import { useState } from "react";
import { amethystConfig, MYSTICAL_ACTIVITIES } from "@/lib/amethyst-config";
import { GoldOrnamentDivider } from "./MagicOrnaments";

export function MysticalActivitiesArena() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const prefersReduced = useReducedMotion();
  const active = MYSTICAL_ACTIVITIES[selectedIndex];

  return (
    <section
      id="activities"
      className="relative overflow-hidden border-y border-[#E8C77B]/20 bg-[#140B27] py-20 sm:py-28"
      aria-labelledby="activities-heading"
    >
      {/* Subtle Cosmic Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 0%, rgba(168,85,247,0.22) 0%, transparent 65%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <GoldOrnamentDivider label="MYSTICAL REALMS" />
          <h2
            id="activities-heading"
            className="af-font-display mt-4 text-3xl font-bold text-[#F5F0FF] sm:text-5xl"
          >
            วิหารกิจกรรมทั้ง 5 แห่ง{" "}
            <span className="af-gold-text">Amethyst Fortune</span>
          </h2>
          <p className="mt-4 text-base text-[#ADA0C5] sm:text-lg">
            เลือกสำรวจแต่ละโหมดกิจกรรมภายในแอปที่ออกแบบเสมือนโลกแฟนตาซี
            ครบทั้งสถิติจริง ปฏิทินดวงดาว และมินิเกมเพื่อความบันเทิง
          </p>
        </div>

        {/* AAA Game-Style Horizontal Realm Selector */}
        <div
          role="tablist"
          aria-label="เลือกดูกิจกรรมทั้ง 5 รายการ"
          className="mt-10 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3"
        >
          {MYSTICAL_ACTIVITIES.map((item, idx) => {
            const isSelected = idx === selectedIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`activity-panel-${item.id}`}
                onClick={() => setSelectedIndex(idx)}
                className={`group flex items-center gap-2.5 rounded-full border px-4 py-2.5 text-left text-sm transition-all sm:px-5 ${
                  isSelected
                    ? "border-[#E8C77B] bg-gradient-to-r from-[#331F54] to-[#291844] text-[#F5F0FF] shadow-[0_0_24px_rgba(232,199,123,0.28)]"
                    : "border-[#A855F7]/25 bg-[#1C1035]/70 text-[#ADA0C5] hover:border-[#E8C77B]/45 hover:text-[#F5F0FF]"
                }`}
              >
                <span
                  className={`af-font-accent text-xs font-bold ${
                    isSelected ? "text-[#E8C77B]" : "text-[#8273A0]"
                  }`}
                >
                  {item.number}
                </span>
                <span className="font-medium">{item.thTitle}</span>
              </button>
            );
          })}
        </div>

        {/* Main Widescreen Fantasy Stage */}
        <div className="mt-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              id={`activity-panel-${active.id}`}
              role="tabpanel"
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -12 }}
              transition={{ duration: 0.38, ease: "easeOut" }}
              className="af-crystal-panel af-crystal-panel--gold overflow-hidden rounded-3xl"
            >
              {/* Widescreen Artwork Banner */}
              <div className="relative h-60 w-full overflow-hidden sm:h-80 lg:h-[380px]">
                <Image
                  src={active.artwork}
                  alt={`${active.thTitle} — ${active.enTitle}`}
                  fill
                  sizes="(max-width: 1280px) 100vw, 1200px"
                  className="object-cover object-center"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(16,9,31,0.12) 0%, rgba(16,9,31,0.58) 65%, #160C2A 100%)",
                  }}
                />
                <div className="absolute top-5 left-5 flex items-center gap-2 rounded-full border border-[#E8C77B]/50 bg-[#10091F]/80 px-3.5 py-1 text-xs font-semibold text-[#E8C77B] backdrop-blur-md">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>{active.badge}</span>
                </div>
                <div className="absolute right-6 bottom-6 left-6">
                  <p className="af-font-accent text-xs tracking-[0.26em] text-[#E8C77B] uppercase sm:text-sm">
                    REALM {active.number} • {active.enTitle}
                  </p>
                  <h3 className="af-font-display mt-1 text-3xl font-bold text-[#F5F0FF] sm:text-5xl">
                    {active.thTitle}
                  </h3>
                </div>
              </div>

              {/* Stage Lower Body: Lore + Companion Assets */}
              <div className="grid items-center gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:p-10">
                <div className="lg:col-span-7">
                  <p className="text-lg font-semibold text-[#D8B4FE]">{active.tagline}</p>
                  <p className="mt-3 text-sm leading-relaxed text-[#ADA0C5] sm:text-base">
                    {active.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2.5">
                    {active.highlights.map((hl) => (
                      <span
                        key={hl}
                        className="rounded-full border border-[#A855F7]/35 bg-[#291844]/80 px-3.5 py-1.5 text-xs font-medium text-[#F5F0FF]"
                      >
                        ✦ {hl}
                      </span>
                    ))}
                  </div>

                  {/* Special Visual Showcase for Crystal Match (6 Gems) or Mystic Cards (Card Back) */}
                  {active.id === "match" && (
                    <div className="mt-6 rounded-2xl border border-[#E8C77B]/25 bg-[#10091F]/60 p-4">
                      <p className="af-font-accent text-[11px] tracking-[0.2em] text-[#E8C77B] uppercase">
                        6 AMETHYST REALM GEMS
                      </p>
                      <div className="mt-3 grid grid-cols-3 gap-3 sm:grid-cols-6">
                        {amethystConfig.assets.gems.map((gem) => (
                          <div
                            key={gem.id}
                            className="flex flex-col items-center gap-1.5 rounded-xl border border-[#A855F7]/20 bg-[#1C1035]/70 p-2 text-center"
                          >
                            <Image
                              src={gem.src}
                              alt={`อัญมณี${gem.name}`}
                              width={44}
                              height={44}
                              className="h-11 w-11 object-contain"
                            />
                            <span className="text-[11px] text-[#ADA0C5]">{gem.name}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {active.id === "cards" && (
                    <div className="mt-6 flex items-center gap-4 rounded-2xl border border-[#E8C77B]/25 bg-[#10091F]/60 p-4">
                      <div className="h-24 w-16 shrink-0 overflow-hidden rounded-xl border border-[#E8C77B]/50 shadow-[0_0_18px_rgba(168,85,247,0.4)]">
                        <Image
                          src={amethystConfig.assets.cardBackAmethyst}
                          alt="ลายหลังไพ่อเมทิสต์ Mystic Cards"
                          width={128}
                          height={192}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="text-xs leading-relaxed text-[#ADA0C5] sm:text-sm">
                        <p className="font-semibold text-[#E8C77B]">สำรับไพ่อเมทิสต์เฉพาะธีม</p>
                        <p className="mt-1">
                          ออกแบบลวดลายหลังไพ่สีม่วงทองเฉพาะสำหรับแอปเจ๊นุ๊กบารมี พร้อมเอฟเฟกต์พลิกไพ่ 3 มิติ
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Honest Compliance Disclaimer */}
                  <div className="mt-6 flex items-start gap-2.5 rounded-2xl border border-[#E8C77B]/30 bg-[#10091F]/70 p-3.5 text-xs leading-relaxed text-[#D8B4FE]">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#E8C77B]" />
                    <span>{active.disclaimer}</span>
                  </div>
                </div>

                {/* Companion Real App Screenshot */}
                <div className="flex justify-center lg:col-span-5">
                  <div className="w-[215px] sm:w-[240px]">
                    <div className="af-phone-frame">
                      <div className="af-phone-screen aspect-[1170/2532]">
                        <Image
                          src={active.screenshot}
                          alt={`หน้าจอจริงของกิจกรรม ${active.thTitle} ในแอปเจ๊นุ๊กบารมี`}
                          width={1170}
                          height={2532}
                          sizes="240px"
                          className="h-full w-full object-cover"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
