"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";

interface BannerSlide {
  /** base path without extension, e.g. /app/images/banner/banner-01 */
  src: string;
  alt: string;
  href: string;
}

const TARGET_URL = "https://xn--3168-0eo9ib0kpb5n.com/?bk=superhuaybee";

const SLIDES: BannerSlide[] = [
  { src: "/app/images/banner/banner-01", alt: "ลุ้นรับทรัพย์ 16 ธันวาคม", href: TARGET_URL },
  { src: "/app/images/banner/banner-02", alt: "รอรับโชค 16 ธันวาคม", href: TARGET_URL },
  { src: "/app/images/banner/banner-03", alt: "เตรียมเฮ 16 ธันวาคม", href: TARGET_URL },
];

const SLIDE_DURATION_MS = 4000;
const TICK_MS = 100;
const SWIPE_THRESHOLD_PX = 40;
const TOAST_DURATION_MS = 2600;

/** Pre-computed burst particles (gold coins, sparkles, foam bubbles, stars) for the grand copy celebration. */
const CELEBRATE_PARTICLES = Array.from({ length: 32 }, (_, i) => {
  const kinds = ["coin", "spark", "bubble", "coin", "star"] as const;
  return {
    kind: kinds[i % kinds.length],
    angle: Math.round((360 / 32) * i + ((i * 37) % 11) - 5),
    dist: 115 + ((i * 53) % 95),
    size: 6 + ((i * 7) % 9),
    delay: (i % 4) * 38,
  };
});

/** Copy text with Clipboard API, falling back to execCommand for older iOS/Android WebViews. */
async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // fall through to legacy method
  }
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.top = "0";
    ta.style.left = "0";
    ta.style.opacity = "0";
    ta.style.fontSize = "16px"; // prevent iOS zoom
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    ta.setSelectionRange(0, text.length); // iOS Safari
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

function CornerOrnament({ className }: { className: string }) {
  return (
    <svg
      className={className}
      width="32"
      height="32"
      viewBox="0 0 34 34"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4 30V12c0-4.4 3.6-8 8-8h18"
        stroke="#ffc947"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="12" cy="12" r="2.2" fill="#fff3c4" />
      <path
        d="M8 8l3.5 3.5M8 16l4-1.5M16 8l-1.5 4"
        stroke="#d49622"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function BannerClient() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [progress, setProgress] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [toast, setToast] = useState<{ ok: boolean; key: number } | null>(null);

  const pausedRef = useRef(false);
  const elapsedRef = useRef(0);
  const touchStartXRef = useRef(0);
  const touchStartYRef = useRef(0);
  const swipedRef = useRef(false);
  const toastTimerRef = useRef<number | null>(null);

  const goToSlide = (nextIndex: number) => {
    setActiveIdx((nextIndex + SLIDES.length) % SLIDES.length);
    elapsedRef.current = 0;
    setProgress(0);
  };

  const handleCopyLink = async () => {
    const ok = await copyToClipboard(window.location.href);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    setToast({ ok, key: Date.now() });
    toastTimerRef.current = window.setTimeout(() => setToast(null), TOAST_DURATION_MS);
    if (ok) {
      try {
        navigator.vibrate?.([18, 40, 28]); // Android haptic; safely ignored on iOS
      } catch {
        // ignore
      }
    }
  };

  useEffect(() => {
    const timer = window.setInterval(() => {
      if (pausedRef.current || document.visibilityState === "hidden") return;
      elapsedRef.current += TICK_MS;
      const pct = Math.min(100, (elapsedRef.current / SLIDE_DURATION_MS) * 100);
      setProgress(pct);
      if (elapsedRef.current >= SLIDE_DURATION_MS) {
        elapsedRef.current = 0;
        setProgress(0);
        setActiveIdx((prev) => (prev + 1) % SLIDES.length);
      }
    }, TICK_MS);
    return () => {
      window.clearInterval(timer);
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  return (
    <>
      <style>{`
        .jf-banner-root {
          min-height: 100dvh;
          background: #120902;
          color: #fff8e7;
          font-family: 'Prompt', 'Kanit', system-ui, -apple-system, sans-serif;
        }
        .jf-stage {
          position: relative;
          min-height: 100dvh;
          width: 100%;
          max-width: 520px;
          margin: 0 auto;
          padding: calc(14px + env(safe-area-inset-top, 0px)) 12px calc(22px + env(safe-area-inset-bottom, 0px));
          display: flex;
          flex-direction: column;
          justify-content: flex-start;
          gap: 12px;
          overflow: hidden;
          background: radial-gradient(ellipse at top, #4a2906 0%, #231204 46%, #120902 100%);
        }
        .jf-ambient { position: absolute; inset: 0; pointer-events: none; overflow: hidden; }
        .jf-orb { position: absolute; border-radius: 50%; filter: blur(54px); }
        .jf-orb-1 { top: 28px; left: -60px; width: 224px; height: 224px; background: rgba(255, 201, 71, 0.22); }
        .jf-orb-2 { top: 165px; right: -56px; width: 248px; height: 248px; background: rgba(217, 119, 6, 0.24); }
        .jf-orb-3 { bottom: 36px; left: 12%; right: 12%; height: 150px; background: rgba(255, 243, 196, 0.12); }
        .jf-grid {
          position: absolute; inset: 0; opacity: 0.12;
          background-image: linear-gradient(rgba(255, 201, 71, 0.35) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 201, 71, 0.35) 1px, transparent 1px);
          background-size: 32px 32px;
        }
        @keyframes jfSpark { 0%, 100% { opacity: 0.2; transform: scale(0.75); } 50% { opacity: 0.95; transform: scale(1.35); } }
        .jf-spark {
          position: absolute; border-radius: 50%; background: #fff3c4;
          box-shadow: 0 0 10px rgba(255, 201, 71, 0.9); animation: jfSpark 2.4s ease-in-out infinite;
        }
        .jf-brand {
          position: relative; z-index: 10; display: flex; align-items: center; justify-content: space-between;
          gap: 10px; padding: 8px 12px; border-radius: 16px;
          background: rgba(26, 13, 3, 0.8); border: 1px solid rgba(255, 201, 71, 0.45); backdrop-filter: blur(8px);
        }
        .jf-brand-left { display: flex; align-items: center; gap: 9px; }
        .jf-brand-left img { width: 34px; height: 34px; border-radius: 50%; border: 2px solid #ffc947; object-fit: cover; }
        .jf-brand-title { font-size: 16px; font-weight: 700; color: #ffc947; line-height: 1.1; }
        .jf-brand-sub { font-size: 11px; color: #e6cca8; }
        .jf-home-chip {
          font-size: 12px; font-weight: 600; color: #fff3c4; text-decoration: none;
          padding: 5px 12px; border-radius: 999px; background: rgba(255, 201, 71, 0.16);
          border: 1px solid rgba(255, 201, 71, 0.45);
        }
        .jf-carousel {
          position: relative; z-index: 10; overflow: hidden; border-radius: 20px;
          border: 2px solid #e0b84f; background: rgba(34, 18, 5, 0.92);
          box-shadow: 0 0 0 1px rgba(255, 224, 130, 0.18), 0 14px 40px rgba(0, 0, 0, 0.52), 0 0 28px rgba(255, 201, 71, 0.22);
        }
        .jf-corner { position: absolute; z-index: 20; pointer-events: none; opacity: 0.92; }
        .jf-tl { top: 6px; left: 6px; }
        .jf-tr { top: 6px; right: 6px; transform: rotate(90deg); }
        .jf-bl { bottom: 72px; left: 6px; transform: rotate(-90deg); }
        .jf-br { bottom: 72px; right: 6px; transform: rotate(180deg); }
        .jf-viewport {
          position: relative; display: block; width: 100%; aspect-ratio: 1672 / 941;
          overflow: hidden; background: radial-gradient(circle at center, #3b2006 0%, #160a02 75%);
          touch-action: pan-y; -webkit-user-select: none; user-select: none;
        }
        .jf-track {
          display: flex; width: 100%; height: 100%;
          will-change: transform; transform: translate3d(0, 0, 0);
          transition: transform 0.6s cubic-bezier(0.22, 0.8, 0.24, 1);
        }
        .jf-track.dragging { transition: none; }
        .jf-slide {
          position: relative; flex: 0 0 100%; width: 100%; height: 100%;
          display: block; text-decoration: none; -webkit-touch-callout: none;
        }
        .jf-slide picture, .jf-slide img {
          display: block; width: 100%; height: 100%;
        }
        .jf-slide img {
          object-fit: contain; object-position: center;
          -webkit-user-drag: none; pointer-events: none;
          transition: opacity 0.6s ease; opacity: 0.85;
        }
        .jf-slide.active img { opacity: 1; }
        .jf-progress-track { position: absolute; left: 0; right: 0; bottom: 68px; height: 4px; background: rgba(0, 0, 0, 0.35); z-index: 15; }
        .jf-progress-fill { height: 100%; background: linear-gradient(90deg, #c68617 0%, #fff3c4 55%, #ffc947 100%); transition: width 0.1s linear; }
        .jf-controls {
          display: flex; align-items: center; justify-content: center; gap: 14px; padding: 12px 10px;
          border-top: 1px solid rgba(255, 201, 71, 0.28);
          background: linear-gradient(180deg, rgba(58, 32, 7, 0.94) 0%, rgba(22, 11, 3, 0.98) 100%);
        }
        .jf-arrow {
          position: relative; width: 44px; height: 44px; border-radius: 50%;
          border: 1.5px solid #fff3c4; background: linear-gradient(145deg, #ffe799 0%, #d49622 100%);
          color: #1c0e03; display: inline-flex; align-items: center; justify-content: center;
          cursor: pointer; overflow: hidden; box-shadow: 0 4px 14px rgba(255, 201, 71, 0.34);
        }
        .jf-arrow:active { transform: scale(0.93); }
        .jf-dots { display: flex; align-items: center; gap: 10px; }
        .jf-dot {
          height: 10px; width: 10px; border-radius: 999px; border: none;
          background: rgba(255, 243, 196, 0.32); cursor: pointer; transition: width 0.25s ease, background 0.25s ease;
        }
        .jf-dot.active { width: 24px; background: #ffc947; box-shadow: 0 0 10px rgba(255, 201, 71, 0.8); }
        .jf-cta {
          position: relative; z-index: 10; border-radius: 20px; border: 2px solid #e0b84f;
          background: linear-gradient(150deg, #4a2906 0%, #261404 52%, #140a02 100%);
          padding: 20px 16px 18px; text-align: center; overflow: hidden;
          box-shadow: 0 12px 36px rgba(0, 0, 0, 0.45), 0 0 24px rgba(255, 201, 71, 0.2);
        }
        .jf-cta-title {
          position: relative; font-size: clamp(22px, 5.6vw, 28px); font-weight: 800;
          color: #ffc947; text-shadow: 0 0 14px rgba(255, 201, 71, 0.3); margin-bottom: 6px;
        }
        .jf-cta-sub { position: relative; font-size: 13px; color: #edd7b8; margin-bottom: 16px; }
        .jf-btn-wrap { position: relative; max-width: 400px; margin: 0 auto; padding-bottom: 14px; }
        @keyframes jfShimmer { 0% { transform: translateX(-140%) skewX(-20deg); } 100% { transform: translateX(240%) skewX(-20deg); } }
        .jf-cta-btn {
          position: relative; display: flex; align-items: center; justify-content: center; gap: 10px;
          width: 100%; padding: 15px 22px; border-radius: 999px; border: 2px solid #fff3c4;
          background: linear-gradient(180deg, #ffe794 0%, #f5be3d 48%, #c68617 100%);
          color: #1c0e03; font-size: clamp(19px, 4.8vw, 23px); font-weight: 800; text-decoration: none;
          overflow: hidden; box-shadow: 0 10px 28px rgba(255, 201, 71, 0.36), inset 0 2px 0 rgba(255, 255, 255, 0.65);
        }
        .jf-cta-btn:active { transform: scale(0.97); }
        .jf-shimmer {
          position: absolute; inset: 0; width: 45%;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.55), transparent);
          animation: jfShimmer 2.6s ease-in-out infinite; pointer-events: none;
        }
        @keyframes jfBounce { 0%, 100% { transform: translateY(0) scale(1); } 50% { transform: translateY(-5px) scale(0.95); } }
        .jf-hand {
          position: absolute; right: 12px; bottom: 0; z-index: 20; pointer-events: none;
          filter: drop-shadow(0 3px 5px rgba(0, 0, 0, 0.55)); animation: jfBounce 1.5s ease-in-out infinite;
        }
        .jf-copy-btn {
          position: relative; display: inline-flex; align-items: center; justify-content: center; gap: 7px;
          margin: 4px auto 0; padding: 8px 16px; min-height: 40px; border-radius: 999px;
          border: 1px solid rgba(255, 201, 71, 0.5); background: rgba(255, 201, 71, 0.1);
          color: #fff3c4; font: inherit; font-size: 13px; font-weight: 600; cursor: pointer;
          -webkit-appearance: none; appearance: none; touch-action: manipulation;
          transition: background 0.2s ease, transform 0.12s ease, border-color 0.2s ease;
        }
        .jf-copy-btn:hover { background: rgba(255, 201, 71, 0.18); border-color: #ffc947; }
        .jf-copy-btn:active { transform: scale(0.96); }
        .jf-copy-btn:focus-visible { outline: 2px solid #ffc947; outline-offset: 2px; }
        .jf-copy-btn svg { color: #ffc947; flex-shrink: 0; }

        /* ===== Error Toast ===== */
        @keyframes jfToastIn {
          0% { opacity: 0; transform: translate(-50%, 14px) scale(0.96); }
          100% { opacity: 1; transform: translate(-50%, 0) scale(1); }
        }
        @keyframes jfToastOut {
          0%, 80% { opacity: 1; }
          100% { opacity: 0; }
        }
        .jf-toast {
          position: fixed; left: 50%; z-index: 1000;
          bottom: calc(24px + env(safe-area-inset-bottom, 0px));
          display: inline-flex; align-items: center; gap: 10px;
          max-width: calc(100vw - 32px); padding: 11px 18px 11px 12px; border-radius: 999px;
          background: rgba(26, 13, 3, 0.94); border: 1px solid rgba(248, 113, 113, 0.6);
          color: #fff8e7; font-size: 14px; font-weight: 600; white-space: nowrap;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
          -webkit-backdrop-filter: blur(10px); backdrop-filter: blur(10px);
          animation: jfToastIn 0.28s cubic-bezier(0.22, 0.8, 0.24, 1) both,
            jfToastOut ${TOAST_DURATION_MS}ms ease forwards;
          pointer-events: none;
        }
        .jf-toast-icon {
          display: inline-flex; align-items: center; justify-content: center;
          width: 26px; height: 26px; border-radius: 50%; flex-shrink: 0;
          background: linear-gradient(145deg, #fca5a5 0%, #dc2626 100%); color: #fff;
        }

        /* ===== Grand Copy-Success Celebration ===== */
        .jf-celebrate {
          position: fixed; inset: 0; z-index: 1000; display: flex; align-items: center; justify-content: center;
          padding: env(safe-area-inset-top, 0px) 16px env(safe-area-inset-bottom, 0px);
          animation: jfCelOut ${TOAST_DURATION_MS}ms ease forwards; cursor: pointer;
          -webkit-tap-highlight-color: transparent;
        }
        @keyframes jfCelOut { 0%, 84% { opacity: 1; } 100% { opacity: 0; visibility: hidden; } }
        .jf-cel-backdrop {
          position: absolute; inset: 0;
          background: radial-gradient(circle at center, rgba(74, 41, 6, 0.74) 0%, rgba(12, 6, 1, 0.9) 70%);
          -webkit-backdrop-filter: blur(6px); backdrop-filter: blur(6px);
          animation: jfFadeIn 0.25s ease both;
        }
        @keyframes jfFadeIn { from { opacity: 0; } to { opacity: 1; } }
        .jf-cel-rays {
          position: absolute; left: 50%; top: 50%; width: 820px; height: 820px; margin: -410px 0 0 -410px;
          background: repeating-conic-gradient(from 0deg, rgba(255, 201, 71, 0.24) 0deg 7deg, transparent 7deg 22deg);
          -webkit-mask-image: radial-gradient(circle, #000 0%, transparent 62%);
          mask-image: radial-gradient(circle, #000 0%, transparent 62%);
          animation: jfRaysIn 0.5s ease-out both, jfSpin 9s linear infinite;
        }
        @keyframes jfRaysIn { from { opacity: 0; transform: scale(0.4); } to { opacity: 1; transform: scale(1); } }
        @keyframes jfSpin { to { rotate: 360deg; } }
        .jf-cel-flash {
          position: absolute; left: 50%; top: 50%; width: 260px; height: 260px; margin: -130px 0 0 -130px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(255, 248, 220, 0.95) 0%, rgba(255, 201, 71, 0.5) 35%, transparent 70%);
          animation: jfFlash 0.7s ease-out both; pointer-events: none;
        }
        @keyframes jfFlash { 0% { opacity: 0; transform: scale(0.2); } 25% { opacity: 1; } 100% { opacity: 0; transform: scale(2.4); } }
        .jf-cel-center {
          position: relative; display: flex; flex-direction: column; align-items: center; text-align: center;
        }
        .jf-cel-medal {
          position: relative; width: 112px; height: 112px; border-radius: 50%;
          display: flex; align-items: center; justify-content: center; overflow: hidden;
          background: radial-gradient(circle at 32% 28%, #fff7d1 0%, #ffd767 32%, #f0a925 66%, #a8680c 100%);
          border: 3px solid #fff3c4;
          box-shadow: 0 0 0 6px rgba(255, 201, 71, 0.25), 0 0 48px rgba(255, 201, 71, 0.8),
            inset 0 -6px 12px rgba(120, 66, 4, 0.45), inset 0 4px 8px rgba(255, 255, 255, 0.7);
          animation: jfMedalPop 0.7s cubic-bezier(0.18, 1.6, 0.4, 1) both;
        }
        @keyframes jfMedalPop {
          0% { transform: scale(0) rotate(-120deg); }
          60% { transform: scale(1.18) rotate(8deg); }
          100% { transform: scale(1) rotate(0deg); }
        }
        .jf-cel-check {
          stroke-dasharray: 42; stroke-dashoffset: 42;
          animation: jfDraw 0.45s 0.36s cubic-bezier(0.65, 0, 0.35, 1) forwards;
        }
        @keyframes jfDraw { to { stroke-dashoffset: 0; } }
        .jf-cel-shine {
          position: absolute; top: -20%; left: -60%; width: 40%; height: 140%;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.85), transparent);
          transform: skewX(-20deg); animation: jfShine 1.1s 0.58s ease-in-out both;
        }
        @keyframes jfShine { from { left: -60%; } to { left: 140%; } }
        .jf-cel-ring {
          position: absolute; top: 56px; left: 50%; width: 112px; height: 112px; margin: -56px 0 0 -56px;
          border-radius: 50%; border: 3px solid rgba(255, 201, 71, 0.85); pointer-events: none;
          animation: jfRing 1.2s ease-out both;
        }
        .jf-cel-ring.r2 { animation-delay: 0.18s; border-color: rgba(255, 243, 196, 0.7); }
        .jf-cel-ring.r3 { animation-delay: 0.36s; border-width: 2px; }
        @keyframes jfRing { 0% { opacity: 0.95; transform: scale(0.9); } 100% { opacity: 0; transform: scale(2.8); } }
        .jf-cel-burst { position: absolute; top: 56px; left: 50%; width: 0; height: 0; }
        .jf-cel-p {
          position: absolute; left: 0; top: 0; width: var(--s); height: var(--s);
          margin: calc(var(--s) / -2) 0 0 calc(var(--s) / -2); border-radius: 50%; opacity: 0;
          animation: jfBurst 1.25s var(--delay) cubic-bezier(0.12, 0.8, 0.3, 1) forwards;
        }
        .jf-cel-p.coin {
          width: calc(var(--s) + 6px); height: calc(var(--s) + 6px);
          background: radial-gradient(circle at 35% 30%, #fff6c9, #ffc947 45%, #b77612);
          box-shadow: 0 0 8px rgba(255, 201, 71, 0.9);
        }
        .jf-cel-p.spark { background: #fff8e0; box-shadow: 0 0 10px 2px rgba(255, 220, 120, 0.95); }
        .jf-cel-p.bubble {
          background: radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.95), rgba(255, 243, 196, 0.25) 60%, transparent);
          border: 1px solid rgba(255, 243, 196, 0.8);
        }
        .jf-cel-p.star {
          border-radius: 0; background: #ffe58f;
          clip-path: polygon(50% 0, 61% 38%, 100% 50%, 61% 62%, 50% 100%, 39% 62%, 0 50%, 39% 38%);
          width: calc(var(--s) + 8px); height: calc(var(--s) + 8px);
          filter: drop-shadow(0 0 6px rgba(255, 201, 71, 0.95));
        }
        @keyframes jfBurst {
          0% { opacity: 1; transform: rotate(var(--a)) translateX(0) scale(0.4); }
          70% { opacity: 1; }
          100% { opacity: 0; transform: rotate(var(--a)) translateX(var(--d)) translateY(26px) scale(1); }
        }
        .jf-cel-title {
          margin-top: 22px; font-size: clamp(26px, 7.4vw, 34px); font-weight: 800; letter-spacing: 0.01em;
          background: linear-gradient(100deg, #c68617 0%, #ffe794 30%, #fffbe8 50%, #ffe794 70%, #c68617 100%);
          background-size: 220% 100%; -webkit-background-clip: text; background-clip: text;
          -webkit-text-fill-color: transparent; color: #ffc947;
          filter: drop-shadow(0 2px 10px rgba(255, 201, 71, 0.55));
          animation: jfTitleIn 0.55s 0.3s cubic-bezier(0.2, 1.4, 0.4, 1) both, jfTitleShine 1.8s 0.8s linear infinite;
        }
        @keyframes jfTitleIn { from { opacity: 0; transform: translateY(18px) scale(0.85); } to { opacity: 1; transform: none; } }
        @keyframes jfTitleShine { from { background-position: 120% 0; } to { background-position: -120% 0; } }
        .jf-cel-sub {
          margin-top: 6px; font-size: 14px; color: #f3dfbd; opacity: 0;
          animation: jfTitleIn 0.5s 0.5s ease-out forwards;
        }
        .jf-footnote {
          position: relative; z-index: 10; text-align: center; font-size: 11px; line-height: 1.55;
          color: #b59876; padding: 2px 8px;
        }
        @media (prefers-reduced-motion: reduce) {
          .jf-track, .jf-slide img { transition: none; }
          .jf-toast { animation: none; transform: translate(-50%, 0); }
          .jf-cel-rays, .jf-cel-flash, .jf-cel-ring, .jf-cel-p, .jf-cel-shine { animation: none; display: none; }
          .jf-cel-medal, .jf-cel-title, .jf-cel-sub { animation: none; opacity: 1; }
          .jf-cel-check { animation: none; stroke-dashoffset: 0; }
        }
      `}</style>

      <div className="jf-banner-root">
        <main className="jf-stage">
          <div className="jf-ambient" aria-hidden="true">
            <div className="jf-orb jf-orb-1" />
            <div className="jf-orb jf-orb-2" />
            <div className="jf-orb jf-orb-3" />
            <div className="jf-grid" />
            <span className="jf-spark" style={{ top: "8%", left: "6%", width: 5, height: 5, animationDelay: "0s" }} />
            <span className="jf-spark" style={{ top: "15%", right: "8%", width: 4, height: 4, animationDelay: "0.4s" }} />
            <span className="jf-spark" style={{ top: "32%", left: "4%", width: 6, height: 6, animationDelay: "0.9s" }} />
            <span className="jf-spark" style={{ top: "54%", right: "5%", width: 5, height: 5, animationDelay: "1.2s" }} />
            <span className="jf-spark" style={{ top: "74%", left: "7%", width: 4, height: 4, animationDelay: "0.3s" }} />
            <span className="jf-spark" style={{ top: "88%", right: "9%", width: 5, height: 5, animationDelay: "0.8s" }} />
          </div>

          <header className="jf-brand">
            <div className="jf-brand-left">
              <img src="/app/images/mascot.webp" alt="เจ๊ฟองเบียร์งวดนี้" width={34} height={34} />
              <div>
                <div className="jf-brand-title">เจ๊ฟองเบียร์งวดนี้</div>
                <div className="jf-brand-sub">ตรวจผลสลาก • กิจกรรม • ข่าวสาร</div>
              </div>
            </div>
            <a className="jf-home-chip" href="/app">
              หน้าหลัก
            </a>
          </header>

          <section
            className="jf-carousel"
            aria-label="แบนเนอร์ประชาสัมพันธ์"
            aria-roledescription="carousel"
          >
            <CornerOrnament className="jf-corner jf-tl" />
            <CornerOrnament className="jf-corner jf-tr" />
            <CornerOrnament className="jf-corner jf-bl" />
            <CornerOrnament className="jf-corner jf-br" />

            <div
              className="jf-viewport"
              onTouchStart={(e) => {
                pausedRef.current = true;
                swipedRef.current = false;
                touchStartXRef.current = e.touches[0]?.clientX || 0;
                touchStartYRef.current = e.touches[0]?.clientY || 0;
                setDragging(true);
              }}
              onTouchMove={(e) => {
                const dx = (e.touches[0]?.clientX || 0) - touchStartXRef.current;
                const dy = (e.touches[0]?.clientY || 0) - touchStartYRef.current;
                if (Math.abs(dx) > Math.abs(dy)) {
                  if (Math.abs(dx) > 6) swipedRef.current = true;
                  setDragOffset(dx);
                }
              }}
              onTouchEnd={(e) => {
                const diff = (e.changedTouches[0]?.clientX || 0) - touchStartXRef.current;
                setDragging(false);
                setDragOffset(0);
                pausedRef.current = false;
                if (Math.abs(diff) > SWIPE_THRESHOLD_PX) {
                  goToSlide(diff < 0 ? activeIdx + 1 : activeIdx - 1);
                }
              }}
              onTouchCancel={() => {
                setDragging(false);
                setDragOffset(0);
                pausedRef.current = false;
              }}
            >
              <div
                className={`jf-track ${dragging ? "dragging" : ""}`}
                style={{
                  transform: `translate3d(calc(${-activeIdx * 100}% + ${dragOffset}px), 0, 0)`,
                }}
              >
                {SLIDES.map((s, idx) => (
                  <a
                    key={s.src}
                    className={`jf-slide ${idx === activeIdx ? "active" : ""}`}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-hidden={idx === activeIdx ? undefined : true}
                    tabIndex={idx === activeIdx ? 0 : -1}
                    draggable={false}
                    onClick={(e) => {
                      if (swipedRef.current) {
                        e.preventDefault();
                        swipedRef.current = false;
                      }
                    }}
                  >
                    <picture>
                      <source
                        type="image/webp"
                        srcSet={`${s.src}-720.webp 720w, ${s.src}.webp 1280w`}
                        sizes="(max-width: 520px) 100vw, 520px"
                      />
                      <img
                        src={`${s.src}.webp`}
                        alt={s.alt}
                        width={1280}
                        height={720}
                        loading={idx === 0 ? "eager" : "lazy"}
                        decoding="async"
                        fetchPriority={idx === 0 ? "high" : "auto"}
                        draggable={false}
                      />
                    </picture>
                  </a>
                ))}
              </div>
            </div>

            <div className="jf-progress-track">
              <div className="jf-progress-fill" style={{ width: `${progress}%` }} />
            </div>

            <div className="jf-controls">
              <button
                type="button"
                className="jf-arrow"
                aria-label="ก่อนหน้า"
                onClick={() => goToSlide(activeIdx - 1)}
              >
                <span className="jf-shimmer" aria-hidden="true" />
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" style={{ position: "relative", zIndex: 2 }}>
                  <path d="M15 6l-6 6 6 6" />
                </svg>
              </button>

              <div className="jf-dots">
                {SLIDES.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    className={`jf-dot ${idx === activeIdx ? "active" : ""}`}
                    aria-label={`ภาพที่ ${idx + 1}`}
                    aria-current={idx === activeIdx ? "true" : "false"}
                    onClick={() => goToSlide(idx)}
                  />
                ))}
              </div>

              <button
                type="button"
                className="jf-arrow"
                aria-label="ถัดไป"
                onClick={() => goToSlide(activeIdx + 1)}
              >
                <span className="jf-shimmer" aria-hidden="true" />
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" style={{ position: "relative", zIndex: 2 }}>
                  <path d="M9 6l6 6-6 6" />
                </svg>
              </button>
            </div>
          </section>

          <section className="jf-cta">
            <h1 className="jf-cta-title">พร้อมสนุก เปิดประสบการณ์ใหม่</h1>
            <p className="jf-cta-sub">
              ตรวจผลสลากกินแบ่งรัฐบาลครบทุกรางวัล ข่าวสาร และมินิเกม เจ๊ฟองเบียร์งวดนี้
            </p>

            <div className="jf-btn-wrap">
              <a
                className="jf-cta-btn"
                href={TARGET_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="jf-shimmer" aria-hidden="true" />
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 3h6v6" />
                  <path d="M10 14 21 3" />
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                </svg>
                <span>เปิดเว็บ คลิกเลย</span>
              </a>
              <span className="jf-hand" aria-hidden="true">
                <svg width="36" height="40" viewBox="0 0 44 48" fill="none">
                  <path
                    d="M19.2 7.2c0-1.55 1.25-2.8 2.8-2.8s2.8 1.25 2.8 2.8v12.4l1.35-1.25c1.1-1 2.85-1 3.9.05 1 1 .95 2.55-.1 3.5l-8.2 7.7c-.65.6-1.5.95-2.4.95h-5.1c-2 0-3.6-1.6-3.6-3.6V17.1c0-1.55 1.25-2.8 2.8-2.8s2.8 1.25 2.8 2.8V7.2z"
                    fill="#fff8e7"
                    stroke="#1c0e03"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </div>

            <button
              type="button"
              className="jf-copy-btn"
              onClick={handleCopyLink}
              title="คัดลอกลิงก์หน้านี้"
              aria-label="คัดลอกลิงก์หน้านี้"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="9" y="9" width="13" height="13" rx="2.5" />
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
              </svg>
              <span>คัดลอกลิงก์</span>
            </button>
          </section>

          <p className="jf-footnote">
            เจ๊ฟองเบียร์งวดนี้ พัฒนาโดยอิสระ ไม่ใช่แอปทางการของรัฐบาลหรือสำนักงานสลากกินแบ่งรัฐบาล (GLO) • กิจกรรมสุ่มเลขเพื่อความบันเทิงเท่านั้น
          </p>
        </main>

        <div aria-live="polite" role="status">
          {toast && toast.ok && (
            <div
              key={toast.key}
              className="jf-celebrate"
              onClick={() => setToast(null)}
            >
              <div className="jf-cel-backdrop" />
              <div className="jf-cel-rays" aria-hidden="true" />
              <div className="jf-cel-flash" aria-hidden="true" />
              <div className="jf-cel-center">
                <div className="jf-cel-burst" aria-hidden="true">
                  {CELEBRATE_PARTICLES.map((p, i) => (
                    <span
                      key={i}
                      className={`jf-cel-p ${p.kind}`}
                      style={
                        {
                          "--a": `${p.angle}deg`,
                          "--d": `${p.dist}px`,
                          "--s": `${p.size}px`,
                          "--delay": `${p.delay}ms`,
                        } as CSSProperties
                      }
                    />
                  ))}
                </div>
                <span className="jf-cel-ring r1" aria-hidden="true" />
                <span className="jf-cel-ring r2" aria-hidden="true" />
                <span className="jf-cel-ring r3" aria-hidden="true" />
                <div className="jf-cel-medal" aria-hidden="true">
                  <svg width="64" height="64" viewBox="0 0 52 52" fill="none">
                    <path
                      className="jf-cel-check"
                      d="M14 27.5l8.2 8.2L38.5 18"
                      stroke="#1c0e03"
                      strokeWidth="5.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span className="jf-cel-shine" />
                </div>
                <div className="jf-cel-title">คัดลอกลิงก์สำเร็จ</div>
                <div className="jf-cel-sub">พร้อมแชร์ให้เพื่อนได้เลย</div>
              </div>
            </div>
          )}

          {toast && !toast.ok && (
            <div key={toast.key} className="jf-toast">
              <span className="jf-toast-icon" aria-hidden="true">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round">
                  <path d="M12 6v7" />
                  <path d="M12 17.5v.5" />
                </svg>
              </span>
              <span>คัดลอกไม่สำเร็จ กรุณาลองใหม่อีกครั้ง</span>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
