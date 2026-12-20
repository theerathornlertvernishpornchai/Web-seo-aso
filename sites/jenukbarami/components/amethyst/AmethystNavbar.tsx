"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Sparkles, X } from "lucide-react";
import { useState } from "react";
import { amethystConfig } from "@/lib/amethyst-config";

const NAV_LINKS = [
  { href: "/app", label: "หน้าแรก" },
  { href: "/app/about", label: "เกี่ยวกับแอป" },
  { href: "/app/privacy", label: "ความเป็นส่วนตัว" },
  { href: "/app/contact", label: "ติดต่อ & ช่วยเหลือ" },
];

export function AmethystNavbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#E8C77B]/20 bg-[#10091F]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/app" className="group flex items-center gap-3">
          <span className="relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-full border border-[#E8C77B]/50 bg-[#291844] shadow-[0_0_20px_rgba(168,85,247,0.35)] transition-transform duration-300 group-hover:scale-105">
            <Image
              src={amethystConfig.assets.brandEmblem}
              alt={`ตราสัญลักษณ์แอป ${amethystConfig.appNameTh}`}
              width={44}
              height={44}
              className="h-full w-full object-cover"
              priority
            />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="af-font-accent text-[10px] tracking-[0.22em] text-[#E8C77B] uppercase">
              {amethystConfig.themeName}
            </span>
            <span className="af-font-display text-xl font-bold text-[#F5F0FF] sm:text-2xl">
              {amethystConfig.appNameTh}
            </span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="เมนูหลักแอปเจ๊นุ๊กบารมี" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "border border-[#E8C77B]/45 bg-[#291844] text-[#E8C77B] shadow-[0_0_18px_rgba(139,92,246,0.28)]"
                    : "text-[#ADA0C5] hover:bg-[#291844]/60 hover:text-[#F5F0FF]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/app#download"
            className="ml-2 inline-flex items-center gap-1.5 rounded-full border border-[#E8C77B]/55 bg-gradient-to-r from-[#8B5CF6] to-[#A855F7] px-4 py-2 text-sm font-semibold text-[#F5F0FF] shadow-[0_0_20px_rgba(139,92,246,0.4)] transition hover:brightness-110"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#E8C77B]" />
            <span>ดาวน์โหลดแอป</span>
          </Link>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E8C77B]/35 bg-[#291844]/80 text-[#F5F0FF] md:hidden"
          aria-expanded={open}
          aria-label={open ? "ปิดเมนู" : "เปิดเมนู"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="border-t border-[#A855F7]/25 bg-[#10091F]/95 px-4 py-4 md:hidden">
          <nav aria-label="เมนูมือถือ" className="flex flex-col gap-2">
            {NAV_LINKS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`rounded-xl px-4 py-3 text-sm font-medium ${
                    active
                      ? "border border-[#E8C77B]/40 bg-[#291844] text-[#E8C77B]"
                      : "text-[#ADA0C5] hover:bg-[#1C1035] hover:text-[#F5F0FF]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/app#download"
              onClick={() => setOpen(false)}
              className="mt-1 inline-flex items-center justify-center gap-2 rounded-xl border border-[#E8C77B]/50 bg-gradient-to-r from-[#8B5CF6] to-[#A855F7] px-4 py-3 text-sm font-semibold text-[#F5F0FF]"
            >
              <Sparkles className="h-4 w-4 text-[#E8C77B]" />
              <span>ดูสถานะดาวน์โหลดแอป</span>
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
