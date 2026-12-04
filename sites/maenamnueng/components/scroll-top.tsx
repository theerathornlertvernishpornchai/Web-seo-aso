"use client";

import { useEffect, useState } from "react";

export function scrollToTop() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
}

export function ScrollTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 480);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      className={`scroll-top ${visible ? "is-on" : ""}`}
      aria-label="กลับขึ้นด้านบน"
      tabIndex={visible ? 0 : -1}
      onClick={scrollToTop}
    >
      <svg viewBox="0 0 16 16" aria-hidden>
        <path d="M8 3.2 13.2 9.2 12 10.3 8.8 6.7V13H7.2V6.7L4 10.3 2.8 9.2Z" />
      </svg>
    </button>
  );
}
