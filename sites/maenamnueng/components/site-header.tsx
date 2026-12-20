"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { BrandMark } from "@/components/brand-mark";
import { ChevronDownIcon } from "@/components/icons";
import { scrollToTop } from "@/components/scroll-top";
import { nav, storyNav, toolNav } from "@/lib/site";

const searchPlaceholder = "ค้นหาสีมงคล วันพระ สถานที่ หรือข่าว";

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
    case "/auspicious-colors":
      return (
        <Glyph>
          <circle cx="12" cy="12" r="6.4" />
        </Glyph>
      );
    case "/auspicious-calendar":
      return (
        <Glyph>
          <rect x="4.5" y="6" width="15" height="13" rx="1.5" />
          <path d="M8 4.5v3M16 4.5v3M4.5 10h15" />
        </Glyph>
      );
    case "/sacred-places":
      return (
        <Glyph>
          <path d="M12 20s6-5.2 6-9.2A6 6 0 0 0 6 10.8C6 14.8 12 20 12 20Z" />
          <circle cx="12" cy="10.6" r="1.8" />
        </Glyph>
      );
    case "/about":
      return (
        <Glyph>
          <circle cx="12" cy="8.4" r="2.6" />
          <path d="M6.4 18.6c.8-3 2.8-4.6 5.6-4.6s4.8 1.6 5.6 4.6" />
        </Glyph>
      );
    case "/news":
    case "/articles":
      return (
        <Glyph>
          <path d="M6.2 5.4h11.6v13.2H6.2z" />
          <path d="M8.6 9h6.8M8.6 12.2h6.8M8.6 15.4h4.4" />
        </Glyph>
      );
    case "/horoscope":
      return (
        <Glyph>
          <path d="M12 3.8 13.5 9l5.2 1.5-5.2 1.5L12 17.2 10.5 12 5.3 10.5 10.5 9Z" />
        </Glyph>
      );
    case "/daily-tarot":
      return (
        <Glyph>
          <rect x="7.4" y="4.6" width="9.4" height="13.4" rx="1.4" />
        </Glyph>
      );
    case "/prayers":
      return (
        <Glyph>
          <path d="M8.2 18.4V8.8A3.8 3.8 0 0 1 12 5a3.8 3.8 0 0 1 3.8 3.8v9.6" />
          <path d="M6.4 18.4h11.2" />
        </Glyph>
      );
    case "/wallpapers":
    case "/gallery":
      return (
        <Glyph>
          <rect x="4.4" y="5.4" width="15.2" height="13.2" rx="1.6" />
          <circle cx="9" cy="10" r="1.4" />
          <path d="m7.2 16.4 3.2-3.4 2.4 2.4 2.2-2.6 2.8 3.6" />
        </Glyph>
      );
    case "/sacred-symbols":
      return (
        <Glyph>
          <path d="M12 3.8 5 6.6v5.3c0 4 2.9 6.7 7 8.3 4.1-1.6 7-4.3 7-8.3V6.6Z" />
        </Glyph>
      );
    case "/guides":
    case "/results":
    case "/archive":
      return (
        <Glyph>
          <path d="M4.8 8.2A1.6 1.6 0 0 1 6.4 6.6h11.2A1.6 1.6 0 0 1 19.2 8.2v1.6a1.8 1.8 0 0 0 0 3.6v1.6a1.6 1.6 0 0 1-1.6 1.6H6.4A1.6 1.6 0 0 1 4.8 15.4v-1.6a1.8 1.8 0 0 0 0-3.6Z" />
        </Glyph>
      );
    case "/lottery-stats":
      return (
        <Glyph>
          <path d="M5.4 18.4V11M12 18.4V6.2M18.6 18.4v-4.6" />
        </Glyph>
      );
    case "/dreams":
      return (
        <Glyph>
          <path d="M15.4 6.2A6.4 6.4 0 1 0 18 16.8 5.2 5.2 0 0 1 15.4 6.2Z" />
        </Glyph>
      );
    case "/faq":
      return (
        <Glyph>
          <circle cx="12" cy="12" r="7.2" />
          <path d="M9.8 9.6a2.3 2.3 0 1 1 3.3 2.1c-.7.4-1.1.8-1.1 1.6" />
          <path d="M12 16.6h.1" />
        </Glyph>
      );
    default:
      return (
        <Glyph>
          <path d="M12 3.8 5 6.6v5.3c0 4 2.9 6.7 7 8.3 4.1-1.6 7-4.3 7-8.3V6.6Z" />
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

function DropMenu({
  label,
  items,
  pathname,
}: {
  label: string;
  items: readonly { href: string; label: string }[];
  pathname: string;
}) {
  const active = items.some((item) => isActive(pathname, item.href));
  return (
    <details className="nav-drop">
      <summary className={`site-nav-link text-sm ${active ? "text-ruby underline decoration-gold decoration-2 underline-offset-8" : "text-charcoal/80 hover:text-ruby"}`}>
        {label}
        <ChevronDownIcon />
      </summary>
      <div className="nav-drop-menu">
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive(pathname, item.href) ? "page" : undefined}
          >
            <NavIcon href={item.href} />
            {item.label}
          </Link>
        ))}
      </div>
    </details>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  const [headerHeight, setHeaderHeight] = useState(108);
  const [menuPath, setMenuPath] = useState(pathname);

  if (menuPath !== pathname) {
    setMenuPath(pathname);
    setOpen(false);
  }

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
      if (event.key === "Escape") {
        setOpen(false);
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const mobileItems = [...nav, ...toolNav, ...storyNav.filter((item) => !nav.some((entry) => entry.href === item.href))];

  const menu = open ? (
    <div id="mobile-menu" style={{ top: headerHeight }} className="mobile-menu lg:hidden">
      <SearchForm id="mobile-search" />
      <nav aria-label="มือถือ" className="mobile-nav">
        {mobileItems.map((item) => (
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
            เว็บไซต์ข้อมูลและความเชื่อไทย · ไม่อ้างผลลัพธ์เหนือธรรมชาติหรือการรับรองจากบุคคล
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

          <nav aria-label="หลัก" className="site-nav hidden items-center lg:flex">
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
            <DropMenu label="เครื่องมือ" items={toolNav} pathname={pathname} />
            <DropMenu label="เรื่องราว" items={storyNav} pathname={pathname} />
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
