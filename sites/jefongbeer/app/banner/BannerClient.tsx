"use client";

import { useEffect, useRef, useState } from "react";

interface BannerSlide {
  image: string;
  badge: string;
  title: string;
  subtitle: string;
  href: string;
}

const SLIDES: BannerSlide[] = [
  {
    image: "/app/images/banner-hero.jpg",
    badge: "อัปเดตอัตโนมัติ",
    title: "เจ๊ฟองเบียร์งวดนี้ — ตรวจผลสลากครบทุกรางวัล",
    subtitle: "รางวัลที่ 1–5 เลขหน้า/ท้าย 3 ตัว เลขท้าย 2 ตัว อ้างอิงสำนักงานสลากฯ (GLO)",
    href: "/app",
  },
  {
    image: "/app/images/og-share.jpg",
    badge: "มินิเกม & กิจกรรม",
    title: "Bubble Pop • หมุนวงล้อ • ขูดแผ่นทอง • จุดธูป",
    subtitle: "เล่นฟรีเพื่อความบันเทิง พร้อมระบบเช็คอินสะสมแต้มทุกวัน",
    href: "/app",
  },
  {
    image: "/app/images/about-hero.jpg",
    badge: "ข่าวสาร 3 หมวดหมู่",
    title: "ข่าวหวย สถิติหวย และดวง & มงคล",
    subtitle: "อัปเดตหัวข้อข่าวล่าสุดทุกวัน พร้อมลิงก์อ่านข่าวต้นฉบับ",
    href: "/app/about.html",
  },
];

const SLIDE_DURATION_MS = 5000;
const TICK_MS = 100;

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
  const pausedRef = useRef(false);
  const elapsedRef = useRef(0);
  const touchStartXRef = useRef(0);

  const goToSlide = (nextIndex: number) => {
    setActiveIdx((nextIndex + SLIDES.length) % SLIDES.length);
    elapsedRef.current = 0;
    setProgress(0);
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
    return () => window.clearInterval(timer);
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
          position: relative; display: block; width: 100%; aspect-ratio: 3 / 2;
          overflow: hidden; background: radial-gradient(circle at center, #3b2006 0%, #160a02 75%);
        }
        .jf-slide {
          position: absolute; inset: 0; opacity: 0; pointer-events: none;
          transition: opacity 0.5s ease-out; text-decoration: none; display: block;
        }
        .jf-slide.active { opacity: 1; pointer-events: auto; }
        .jf-slide img { width: 100%; height: 100%; object-fit: cover; display: block; }
        .jf-caption {
          position: absolute; inset: auto 0 0 0; padding: 28px 14px 12px;
          background: linear-gradient(180deg, transparent 0%, rgba(18, 9, 2, 0.9) 78%);
        }
        .jf-badge {
          display: inline-block; font-size: 10.5px; font-weight: 700; color: #1c0e03;
          background: #ffc947; padding: 2px 9px; border-radius: 999px; margin-bottom: 4px;
        }
        .jf-slide-title { font-size: 17px; font-weight: 700; color: #fff8e7; line-height: 1.2; }
        .jf-slide-sub { font-size: 11.5px; color: #edd7b8; margin-top: 2px; }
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
        .jf-footnote {
          position: relative; z-index: 10; text-align: center; font-size: 11px; line-height: 1.55;
          color: #b59876; padding: 2px 8px;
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
              <img src="/app/images/mascot.png" alt="เจ๊ฟองเบียร์งวดนี้" width={34} height={34} />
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
                touchStartXRef.current = e.touches[0]?.clientX || 0;
              }}
              onTouchEnd={(e) => {
                pausedRef.current = false;
                const diff = (e.changedTouches[0]?.clientX || 0) - touchStartXRef.current;
                if (Math.abs(diff) > 36) {
                  goToSlide(diff < 0 ? activeIdx + 1 : activeIdx - 1);
                }
              }}
            >
              {SLIDES.map((s, idx) => (
                <a
                  key={s.image}
                  className={`jf-slide ${idx === activeIdx ? "active" : ""}`}
                  href={s.href}
                >
                  <img src={s.image} alt={s.title} />
                  <div className="jf-caption">
                    <span className="jf-badge">{s.badge}</span>
                    <div className="jf-slide-title">{s.title}</div>
                    <div className="jf-slide-sub">{s.subtitle}</div>
                  </div>
                </a>
              ))}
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
              <a className="jf-cta-btn" href="/app">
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
          </section>

          <p className="jf-footnote">
            เจ๊ฟองเบียร์งวดนี้ พัฒนาโดยอิสระ ไม่ใช่แอปทางการของรัฐบาลหรือสำนักงานสลากกินแบ่งรัฐบาล (GLO) • กิจกรรมสุ่มเลขเพื่อความบันเทิงเท่านั้น
          </p>
        </main>
      </div>
    </>
  );
}
