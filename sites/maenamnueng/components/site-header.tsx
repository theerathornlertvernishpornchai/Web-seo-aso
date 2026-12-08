"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { BrandMark } from "@/components/brand-mark";
import { scrollToTop } from "@/components/scroll-top";
import { nav } from "@/lib/site";

const searchPlaceholder = "ค้นหางวด เลข หรือข่าว";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function Glyph({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" className="nav-glyph" aria-hidden="true">
      {children}
    </svg>
  );
}

function SearchIcon() {
  return (
    <Glyph>
      <circle cx="11" cy="11" r="6.25" />
      <path d="M16 16.5 20.2 20.7" />
    </Glyph>
  );
}

function MenuIcon() {
  return (
    <Glyph>
      <path d="M4 7h16M4 12h16M4 17h12" />
    </Glyph>
  );
}

function CloseIcon() {
  return (
    <Glyph>
      <path d="M6 6 18 18M18 6 6 18" />
    </Glyph>
  );
}

function NavIcon({ href }: { href: string }) {
  switch (href) {
    case "/":
      return (
        <Glyph>
          <path d="M4 10.8 12 4l8 6.8V20a1 1 0 0 1-1 1h-5.2v-5.6H10.2V21H5a1 1 0 0 1-1-1Z" />
        </Glyph>
      );
    case "/about":
      return (
        <Glyph>
          <circle cx="12" cy="8" r="3.1" />
          <path d="M5.5 19.2a6.5 6.5 0 0 1 13 0" />
        </Glyph>
      );
    case "/news":
      return (
        <Glyph>
          <path d="M5 6.5h11.5A2.5 2.5 0 0 1 19 9v8.2a2.3 2.3 0 0 1-2.3 2.3H7.2A2.2 2.2 0 0 1 5 17.3Z" />
          <path d="M8 10h7M8 13.2h7M8 16.2h4" />
        </Glyph>
      );
    case "/guides":
      return (
        <Glyph>
          <path d="M8 4.5v15M16 4.5v15M5 8.5h3M5 12h3M5 15.5h3M16 8.5h3M16 12h3M16 15.5h3" />
        </Glyph>
      );
    case "/archive":
      return (
        <Glyph>
          <circle cx="12" cy="12" r="7.2" />
          <path d="M12 8.2V12l2.8 2" />
        </Glyph>
      );
    case "/results":
      return (
        <Glyph>
          <path d="M7 4.8h10v3.2a5 5 0 0 1-10 0Z" />
          <path d="M7 7.2H5.2a2 2 0 0 1 0-4h1.8M17 7.2h1.8a2 2 0 0 0 0-4H17M9.2 16.2h5.6M10.4 19h3.2" />
        </Glyph>
      );
    case "/articles":
      return (
        <Glyph>
          <path d="M7 3.8h7.2L19 8.6V20a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4.8a1 1 0 0 1 1-1Z" />
          <path d="M14 3.8V9h5M9 13h6M9 16.2h6" />
        </Glyph>
      );
    case "/faq":
      return (
        <Glyph>
          <circle cx="12" cy="12" r="7.2" />
          <path d="M9.6 9.5a2.4 2.4 0 1 1 3.3 2.2c-.7.4-1.1.9-1.1 1.7" />
          <path d="M12 17h.01" />
        </Glyph>
      );
    default:
      return (
        <Glyph>
          <path d="M12 3.8 5 6.6v5.3c0 4 2.9 6.7 7 8.3 4.1-1.6 7-4.3 7-8.3V6.6Z" />
          <path d="m9.2 12 1.9 1.9 3.8-4" />
        </Glyph>
      );
  }
}

function SearchForm({ id, className = "" }: { id: string; className?: string }) {
  return (
    <form action="/search" className={`header-search-form ${className}`}>
      <label className="sr-only" htmlFor={id}>
        ค้นหาข้อมูล
      </label>
      <input id={id} name="q" type="search" placeholder={searchPlaceholder} className="header-search" />
      <button type="submit" className="header-tool header-tool-fill">
        <SearchIcon />
        ค้นหา
      </button>
    </form>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  const [headerHeight, setHeaderHeight] = useState(108);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    const measure = () => setHeaderHeight(header.offsetHeight);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(header);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const menu = open ? (
    <div id="mobile-menu" style={{ top: headerHeight }} className="mobile-menu xl:hidden">
      <SearchForm id="mobile-search" />
      <nav aria-label="มือถือ" className="mobile-nav">
        {nav.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive(pathname, item.href) ? "page" : undefined}
            className="mobile-nav-link"
          >
            <span className="mobile-nav-icon">
              <NavIcon href={item.href} />
            </span>
            {item.label}
          </Link>
        ))}
      </nav>
    </div>
  ) : null;

  return (
    <>
      <header ref={headerRef} className="site-header">
        <div className="bg-burgundy text-ivory">
          <p className="mx-auto max-w-[1120px] px-5 py-2 text-center text-xs leading-5 sm:px-8 sm:text-left">
            คลังข้อมูลที่ตรวจแหล่งที่มาได้ · ผลรางวัลยึดประกาศทางการ · ไม่รับแทงและไม่การันตีผล
          </p>
        </div>
        <div className="header-bar">
          <Link
            href="/"
            className="site-logo"
            aria-label="แม่น้ำหนึ่ง หน้าแรก"
            onClick={(event) => {
              if (pathname !== "/") return;
              event.preventDefault();
              scrollToTop();
            }}
          >
            <BrandMark />
          </Link>

          <nav aria-label="หลัก" className="site-nav ml-4 hidden items-center xl:flex">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(pathname, item.href) ? "page" : undefined}
                className={`site-nav-link text-sm ${
                  isActive(pathname, item.href)
                    ? "text-ruby underline decoration-gold decoration-2 underline-offset-8"
                    : "text-charcoal/80 hover:text-ruby"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="header-tools">
            <SearchForm id="header-search" />
            <button
              type="button"
              className="header-tool header-tool-line header-menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <CloseIcon /> : <MenuIcon />}
              {open ? "ปิด" : "เมนู"}
            </button>
          </div>
        </div>
      </header>
      {menu}
    </>
  );
}

export function HeaderFallback() {
  return (
    <div className="site-header">
      <div className="h-9 bg-burgundy" />
      <div className="header-bar h-[4.4rem]" />
    </div>
  );
}
