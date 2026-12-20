"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, CheckCircle2, ShieldCheck, Sparkles } from "lucide-react";
import { useRef } from "react";
import { amethystConfig } from "@/lib/amethyst-config";
import { MagicCircleSvg, StardustField } from "./MagicOrnaments";
import { StoreButtons } from "./StoreButtons";

export function HeroSection() {
  const prefersReduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [0, 80]);
  const phoneY = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [0, -32]);

  return (
    <section
      ref={sectionRef}
      className="relative isolate flex min-h-[calc(100vh-70px)] items-center overflow-hidden border-b border-[#E8C77B]/20 py-14 sm:py-20 lg:py-24"
    >
      {/* Cinematic Nebula Backdrop with Parallax */}
      <motion.div
        style={{ y: bgY }}
        className="pointer-events-none absolute inset-0 -z-20"
        aria-hidden="true"
      >
        <Image
          src={amethystConfig.assets.optionalSlots.bgNebulaWide.active}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-30 mix-blend-screen"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 75% 60% at 68% 42%, rgba(168,85,247,0.34) 0%, rgba(28,16,53,0.78) 54%, #10091F 100%)",
          }}
        />
      </motion.div>

      <StardustField />

      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left: Editorial Fantasy Headline & Actions */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          {/* Emblem Pill */}
          <div className="inline-flex items-center gap-3 rounded-full border border-[#E8C77B]/40 bg-[#1C1035]/85 py-1.5 pr-4 pl-2 shadow-[0_0_28px_rgba(139,92,246,0.28)]">
            <span className="h-8 w-8 overflow-hidden rounded-full border border-[#E8C77B]/60 bg-[#291844]">
              <Image
                src={amethystConfig.assets.brandEmblem}
                alt={`โลโก้แอป ${amethystConfig.appNameTh}`}
                width={32}
                height={32}
                className="h-full w-full object-cover"
              />
            </span>
            <span className="af-font-accent text-[11px] font-semibold tracking-[0.22em] text-[#E8C77B] uppercase">
              {amethystConfig.themeName} • {amethystConfig.themeSubtitleTh}
            </span>
          </div>

          <h1 className="af-font-display mt-6 text-4xl font-bold tracking-tight text-[#F5F0FF] sm:text-5xl lg:text-6xl">
            <span className="af-gold-text block">เปิดประสบการณ์ใหม่</span>
            <span className="mt-1 block">แห่งการตรวจสลากกินแบ่งรัฐบาล</span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#D8B4FE]/90 sm:text-lg">
            ติดตามผลสลากกินแบ่งรัฐบาล ตรวจสอบรางวัลครบทุกรางวัล ย้อนหลัง 24 งวด
            บันทึกสลากส่วนตัว และสัมผัสโลกแห่งคริสตัลอเมทิสต์และดวงดาวผ่านแอปพลิเคชัน{" "}
            <strong className="font-semibold text-[#F5F0FF]">
              {amethystConfig.appNameTh} ({amethystConfig.appNameEn})
            </strong>
          </p>

          {/* Store Buttons (Coming Soon / Real Links) */}
          <div className="mt-8">
            <StoreButtons align="left" />
          </div>

          {/* Grounded Trust Highlights */}
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs text-[#ADA0C5] sm:text-sm">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-[#E8C77B]" />
              อ้างอิงผลรางวัลจาก GLO โดยตรง
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-[#A855F7]" />
              ไม่มีระบบซื้อขายสลากหรือเดิมพัน
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="h-4 w-4 text-[#D8B4FE]" />
              ไม่ต้องสมัครสมาชิก
            </span>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-4 text-sm">
            <a
              href="#features"
              className="inline-flex items-center gap-2 font-medium text-[#E8C77B] transition hover:text-[#F5F0FF]"
            >
              <span>สำรวจความสามารถของแอป</span>
              <ArrowDown className="h-4 w-4" />
            </a>
            <span className="text-[#8273A0]" aria-hidden="true">
              •
            </span>
            <Link
              href="/app/about"
              className="text-[#ADA0C5] transition hover:text-[#F5F0FF]"
            >
              อ่านรายละเอียดและข้อจำกัดของแอป →
            </Link>
          </div>
        </motion.div>

        {/* Right: Celestial Magic Circle + Floating Real App Phone Mockup */}
        <motion.div
          style={{ y: phoneY }}
          initial={prefersReduced ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex items-center justify-center lg:col-span-5"
        >
          {/* Rotating Golden Celestial Ring behind phone */}
          <div className="pointer-events-none absolute flex items-center justify-center">
            <MagicCircleSvg
              size={520}
              className="h-[340px] w-[340px] opacity-75 sm:h-[460px] sm:w-[460px] lg:h-[520px] lg:w-[520px]"
            />
          </div>

          {/* Radiant Amethyst Aura */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-72 w-72 rounded-full bg-[#A855F7]/30 blur-[90px]"
          />

          {/* Floating Gem Sprites */}
          <div className="af-animate-float pointer-events-none absolute -top-4 left-4 hidden h-14 w-14 sm:block lg:left-0">
            <Image
              src={amethystConfig.assets.gems[0].src}
              alt=""
              width={56}
              height={56}
              className="h-full w-full object-contain drop-shadow-[0_0_16px_rgba(168,85,247,0.8)]"
            />
          </div>
          <div
            className="af-animate-float pointer-events-none absolute right-2 bottom-8 hidden h-12 w-12 sm:block lg:right-0"
            style={{ animationDelay: "1.6s" }}
          >
            <Image
              src={amethystConfig.assets.gems[1].src}
              alt=""
              width={48}
              height={48}
              className="h-full w-full object-contain drop-shadow-[0_0_16px_rgba(232,199,123,0.8)]"
            />
          </div>

          {/* 3D Phone Mockup with Real Screenshot */}
          <div className="relative z-10 w-[250px] sm:w-[285px] lg:w-[300px]">
            <div className="af-phone-frame">
              <div className="af-phone-screen aspect-[1170/2532]">
                <Image
                  src="/amethyst/screenshots/01-home-screen.png"
                  alt="หน้าจอหลักแอปเจ๊นุ๊กบารมี แสดงผลสลากกินแบ่งรัฐบาลล่าสุดและนับถอยหลังวันออกรางวัล"
                  width={1170}
                  height={2532}
                  priority
                  sizes="(max-width: 640px) 250px, 300px"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
