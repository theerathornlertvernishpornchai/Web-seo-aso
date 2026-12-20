"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ChevronDown,
  Database,
  ExternalLink,
  Lock,
  ShieldCheck,
  Trash2,
  UserCheck,
} from "lucide-react";
import { useState } from "react";
import { amethystConfig, FAQ_ITEMS } from "@/lib/amethyst-config";
import { GoldOrnamentDivider, MagicCircleSvg, StardustField } from "./MagicOrnaments";
import { StoreButtons } from "./StoreButtons";

const TRUST_PILLARS = [
  {
    icon: ShieldCheck,
    title: "ไม่มีการซื้อขายสลากหรือการเดิมพัน",
    desc: "แอปไม่มีระบบซื้อขายสลาก ไม่มีระบบฝาก–ถอนเงิน ไม่รับเดิมพัน และไม่เชื่อมโยงไปยังเว็บพนัน",
  },
  {
    icon: UserCheck,
    title: "ใช้งานได้ทันทีโดยไม่ต้องสมัครสมาชิก",
    desc: "ไม่ขอชื่อ เบอร์โทรศัพท์ อีเมล หรือตำแหน่ง GPS ทุกฟังก์ชันหลักพร้อมใช้งานทันทีบนเครื่อง",
  },
  {
    icon: Database,
    title: "บันทึกข้อมูลเฉพาะในเครื่อง (Local Storage)",
    desc: "สมุดสลากของฉัน การตั้งค่าเสียง/แจ้งเตือน และคะแนนมินิเกมเก็บไว้บนอุปกรณ์ของคุณเท่านั้น",
  },
  {
    icon: Trash2,
    title: "ควบคุมและล้างข้อมูลได้เองทุกเมื่อ",
    desc: "มีปุ่มล้างข้อมูลในเครื่องทั้งหมดภายในหน้าตั้งค่าของแอป ไม่มีการผูกบัญชีค้างบนเซิร์ฟเวอร์",
  },
];

export function TrustFaqCtaSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const prefersReduced = useReducedMotion();

  return (
    <>
      {/* 1. TRUST & TRANSPARENCY — Sacred Royal Decree Layout */}
      <section
        id="trust"
        className="relative border-y border-[#E8C77B]/20 bg-[#140B27] py-20 sm:py-28"
        aria-labelledby="trust-heading"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <GoldOrnamentDivider label="TRUST & TRANSPARENCY" />
            <h2
              id="trust-heading"
              className="af-font-display mt-4 text-3xl font-bold text-[#F5F0FF] sm:text-5xl"
            >
              โปร่งใส ชัดเจน และ{" "}
              <span className="af-gold-text">เคารพความเป็นส่วนตัว</span>
            </h2>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-12">
            {/* Left Official Source & Disclaimer Tablet */}
            <div className="af-crystal-panel af-crystal-panel--gold flex flex-col justify-between rounded-3xl p-7 sm:p-9 lg:col-span-5">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#E8C77B]/45 bg-[#10091F]/80 px-3.5 py-1 text-xs font-semibold text-[#E8C77B]">
                  <Lock className="h-3.5 w-3.5" />
                  <span>OFFICIAL DATA REFERENCE</span>
                </span>
                <h3 className="af-font-display mt-4 text-2xl font-bold text-[#F5F0FF] sm:text-3xl">
                  อ้างอิงผลสลากจากสำนักงานสลากกินแบ่งรัฐบาล
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-[#D8B4FE]/90 sm:text-base">
                  {amethystConfig.disclaimer}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[#ADA0C5]">
                  ผลรางวัลที่แสดงในแอปดึงจาก Open API ของสำนักงานสลากกินแบ่งรัฐบาลเพื่อความสะดวกในการตรวจสอบ
                  ผู้ใช้ควรตรวจสอบยืนยันกับประกาศทางการของหน่วยงานก่อนดำเนินการขึ้นเงินรางวัลทุกครั้ง
                </p>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[#E8C77B]/20 pt-6">
                <a
                  href={amethystConfig.gloUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="af-btn-gold-outline text-sm"
                >
                  <span>เว็บไซต์ทางการ GLO (www.glo.or.th)</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
                <Link
                  href="/app/privacy"
                  className="text-sm font-medium text-[#D8B4FE] underline-offset-4 hover:text-[#E8C77B] hover:underline"
                >
                  อ่านนโยบายความเป็นส่วนตัวฉบับเต็ม →
                </Link>
              </div>
            </div>

            {/* Right 4 Pillars in Clean Asymmetric List */}
            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {TRUST_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="af-crystal-panel rounded-2xl p-6 transition hover:border-[#E8C77B]/45"
                  >
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#E8C77B]/35 bg-[#10091F]/80 text-[#E8C77B]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-4 text-lg font-semibold text-[#F5F0FF]">{pillar.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#ADA0C5]">{pillar.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 2. FAQ — Grimoire Accordion */}
      <section id="faq" className="relative py-20 sm:py-28" aria-labelledby="faq-heading">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <GoldOrnamentDivider label="FREQUENTLY ASKED QUESTIONS" />
            <h2
              id="faq-heading"
              className="af-font-display mt-4 text-3xl font-bold text-[#F5F0FF] sm:text-5xl"
            >
              คำถามที่พบบ่อยเกี่ยวกับ{" "}
              <span className="af-gold-text">เจ๊นุ๊กบารมี</span>
            </h2>
            <p className="mt-3 text-base text-[#ADA0C5]">
              ตอบทุกข้อสงสัยตามฟังก์ชัน ข้อจำกัด และนโยบายการใช้งานจริงของแอปพลิเคชัน
            </p>
          </div>

          <div className="mt-12 space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              const panelId = `faq-answer-${idx}`;
              return (
                <div
                  key={item.question}
                  className={`af-crystal-panel overflow-hidden rounded-2xl transition ${
                    isOpen ? "border-[#E8C77B]/50" : "border-[#A855F7]/25"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                  >
                    <span className="text-base font-semibold text-[#F5F0FF] sm:text-lg">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#E8C77B] transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div
                      id={panelId}
                      className="border-t border-[#A855F7]/20 px-5 pt-3.5 pb-5 text-sm leading-relaxed text-[#ADA0C5] sm:px-6 sm:text-base"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. DOWNLOAD CTA — Crystal Sanctuary Climax */}
      <section
        id="download"
        className="relative isolate overflow-hidden border-t border-[#E8C77B]/25 py-24 sm:py-32"
        aria-labelledby="download-heading"
      >
        {/* Crystal Altar Artwork Slot Backdrop */}
        <div className="pointer-events-none absolute inset-0 -z-20" aria-hidden="true">
          <Image
            src={amethystConfig.assets.optionalSlots.crystalCtaAltar.active}
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center opacity-28 mix-blend-screen"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 70% 65% at 50% 50%, rgba(168,85,247,0.34) 0%, rgba(16,9,31,0.92) 72%, #10091F 100%)",
            }}
          />
        </div>

        <StardustField />

        {/* Centered Rotating Magic Circle */}
        <div className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center opacity-45">
          <MagicCircleSvg size={600} className="h-[420px] w-[420px] sm:h-[580px] sm:w-[580px]" />
        </div>

        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="relative mx-auto max-w-3xl px-4 text-center sm:px-6"
        >
          <div className="mx-auto h-24 w-24 overflow-hidden rounded-full border-2 border-[#E8C77B]/70 bg-[#291844] shadow-[0_0_40px_rgba(168,85,247,0.6)]">
            <Image
              src={amethystConfig.assets.brandEmblem}
              alt={`ตราสัญลักษณ์ ${amethystConfig.appNameTh}`}
              width={96}
              height={96}
              className="h-full w-full object-cover"
            />
          </div>

          <p className="af-font-accent mt-6 text-xs font-semibold tracking-[0.28em] text-[#E8C77B] uppercase">
            BEGIN YOUR CELESTIAL JOURNEY
          </p>
          <h2
            id="download-heading"
            className="af-font-display mt-3 text-4xl font-bold text-[#F5F0FF] sm:text-5xl lg:text-6xl"
          >
            พร้อมสัมผัสโลกแห่ง{" "}
            <span className="af-gold-text">Amethyst Fortune</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-[#D8B4FE]/90 sm:text-lg">
            ตรวจผลสลากกินแบ่งรัฐบาลครบทุกรางวัล บันทึกสลากส่วนตัว และสนุกกับ 5 กิจกรรมในแอป{" "}
            {amethystConfig.appNameTh} ({amethystConfig.appNameEn})
          </p>

          <div className="mt-9">
            <StoreButtons align="center" />
          </div>

          <p className="mt-6 text-xs text-[#ADA0C5]">
            * เมื่อแอปเปิดเผยแพร่อย่างเป็นทางการบน Google Play และ App Store ปุ่มด้านบนจะเชื่อมต่อไปยังหน้า Store ทันที
          </p>
        </motion.div>
      </section>
    </>
  );
}
