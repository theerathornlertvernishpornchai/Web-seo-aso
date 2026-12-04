"use client";

import { useEffect, useState } from "react";
import { BrandMark } from "@/components/brand-mark";

export function SiteLoader() {
  const [phase, setPhase] = useState<"in" | "out" | "off">("in");

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hold = reduce ? 40 : 1750;
    const leave = reduce ? 40 : 680;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const restore = () => {
      document.body.style.overflow = previous;
    };
    const hide = window.setTimeout(() => setPhase("out"), hold);
    const done = window.setTimeout(() => {
      restore();
      setPhase("off");
    }, hold + leave);
    return () => {
      restore();
      window.clearTimeout(hide);
      window.clearTimeout(done);
    };
  }, []);

  if (phase === "off") return null;

  return (
    <div
      className={`site-loader ${phase === "out" ? "is-leaving" : ""}`}
      role="status"
      aria-live="polite"
      aria-label="กำลังเปิดเว็บแม่น้ำหนึ่ง"
    >
      <svg className="loader-river" viewBox="0 0 640 160" aria-hidden>
        <path d="M-20 108 C 80 68, 140 148, 230 108 S 390 48, 500 96 680 140, 760 90" />
        <path d="M-40 78 C 70 118, 160 38, 260 78 S 420 132, 540 74 700 40, 780 88" opacity="0.45" />
      </svg>
      <div className="loader-mark">
        <BrandMark tone="dark" size="lg" align="center" />
        <p className="loader-status">กำลังเปิดคลังข่าว แนวทางเลข และผลสลาก</p>
        <div className="loader-bar" aria-hidden>
          <i />
        </div>
      </div>
    </div>
  );
}
