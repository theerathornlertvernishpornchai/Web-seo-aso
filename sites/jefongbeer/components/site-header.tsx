"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { BrandLogo, brandLogo } from "@/components/brand-logo";
import { SiteNav } from "@/components/site-nav";

const DESKTOP_QUERY = "(min-width: 1024px)";

export function SiteHeader() {
  const pathname = usePathname();
  const menuId = useId();
  const titleId = useId();
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  function closeMenu(restoreFocus = true) {
    setOpen(false);
    if (restoreFocus) toggleRef.current?.focus();
  }

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const media = window.matchMedia(DESKTOP_QUERY);
    const onChange = () => {
      if (media.matches) setOpen(false);
    };
    onChange();
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu();
        return;
      }
      if (event.key !== "Tab" || !panelRef.current) return;
      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled])',
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="fbv2-mast">
      <a className="fbv2-skip" href="#main-content">
        ข้ามไปยังเนื้อหา
      </a>
      <div className="fbv2-mast-bar">
        <Link href="/" className="fbv2-brand fbv2-brand-full fbv2-mast-brand" aria-label={brandLogo.homeLabel}>
          <BrandLogo className="fbv2-brand-logo" variant="onLight" />
        </Link>

        <div className="fbv2-mast-desktop">
          <SiteNav />
          <form className="fbv2-search" action="/search" role="search">
            <label className="fbv2-search-label" htmlFor="site-search-desktop">
              ค้นหา
            </label>
            <input id="site-search-desktop" name="q" type="search" placeholder="ค้นหาข่าว" />
            <button type="submit">ค้นหา</button>
          </form>
        </div>

        <div className="fbv2-mast-mobile">
          <Link href="/search" className="fbv2-icon-btn" aria-label="ค้นหา">
            <SearchIcon />
          </Link>
          <button
            ref={toggleRef}
            type="button"
            className="fbv2-icon-btn"
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={open ? "ปิดเมนู" : "เปิดเมนู"}
            onClick={() => setOpen((value) => !value)}
          >
            <MenuIcon open={open} />
          </button>
        </div>
      </div>

      {open ? (
        <div className="fbv2-menu-layer">
          <button type="button" className="fbv2-menu-backdrop" aria-label="ปิดเมนู" onClick={() => closeMenu()} />
          <div
            ref={panelRef}
            className="fbv2-menu-panel"
            id={menuId}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
          >
            <div className="fbv2-menu-head">
              <Link
                href="/"
                className="fbv2-brand fbv2-brand-full fbv2-menu-brand"
                aria-label={brandLogo.homeLabel}
                onClick={() => closeMenu(false)}
              >
                <BrandLogo className="fbv2-brand-logo" variant="onLight" />
              </Link>
              <button ref={closeRef} type="button" className="fbv2-icon-btn" aria-label="ปิดเมนู" onClick={() => closeMenu()}>
                <MenuIcon open />
              </button>
            </div>
            <p id={titleId} className="fbv2-menu-title">
              เมนูหลัก
            </p>
            <SiteNav onNavigate={() => closeMenu(false)} />
            <form className="fbv2-search fbv2-search-menu" action="/search" role="search">
              <label className="fbv2-search-label" htmlFor="site-search-mobile">
                ค้นหา
              </label>
              <input id="site-search-mobile" name="q" type="search" placeholder="ค้นข่าวและแนวทาง" />
              <button type="submit">ค้นหา</button>
            </form>
          </div>
        </div>
      ) : null}
    </header>
  );
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M16 16.5 20 20.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {open ? (
        <path d="M6 6 18 18M18 6 6 18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      ) : (
        <path d="M5 7h14M5 12h14M5 17h14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      )}
    </svg>
  );
}
