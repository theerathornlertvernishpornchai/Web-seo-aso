"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav, site } from "@/lib/site";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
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
    <div
      id="mobile-menu"
      style={{ top: headerHeight }}
      className="fixed inset-x-0 bottom-0 z-40 overflow-y-auto bg-ivory px-5 py-6 xl:hidden"
    >
      <form action="/search" className="mb-6 md:hidden">
        <label className="sr-only" htmlFor="mobile-search">
          ค้นหาข้อมูล
        </label>
        <input
          id="mobile-search"
          name="q"
          type="search"
          placeholder="ค้นหางวด เลข หรือข่าว"
          className="w-full border border-gold/70 bg-white px-3 py-3 text-base"
        />
        <button type="submit" className="mt-3 h-12 w-full bg-ruby text-sm text-ivory">
          ค้นหา
        </button>
      </form>
      <nav aria-label="มือถือ" className="grid gap-1">
        {nav.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive(pathname, item.href) ? "page" : undefined}
            className="border-b border-gold/30 py-3 text-lg text-burgundy"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </div>
  ) : null;

  return (
    <>
    <header
      ref={headerRef}
      className="sticky top-0 z-50 border-b border-gold/40 bg-ivory/90 backdrop-blur-md"
    >
      <div className="bg-burgundy text-ivory">
        <p className="mx-auto max-w-[1120px] px-5 py-2 text-center text-xs leading-5 sm:px-8 sm:text-left">
          คลังข้อมูลที่ตรวจแหล่งที่มาได้ · ผลรางวัลยึดประกาศทางการ · ไม่รับแทงและไม่การันตีผล
        </p>
      </div>
      <div className="mx-auto flex max-w-[1120px] items-center gap-4 px-5 py-2.5 sm:px-8">
        <Link href="/" className="site-logo">
          <svg className="site-logo-mark" viewBox="0 0 20 20" aria-hidden="true">
            <path
              fill="none"
              stroke="#c9a46c"
              strokeWidth="1.35"
              d="M10 1.6 18.4 10 10 18.4 1.6 10Z"
            />
            <path fill="#790c26" d="M10 6.4 12.15 10 10 13.6 7.85 10Z" />
          </svg>
          <span className="site-logo-word" data-name={site.name}>
            <span>{site.name}</span>
          </span>
        </Link>

        <nav aria-label="หลัก" className="ml-auto hidden items-center gap-x-4 xl:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(pathname, item.href) ? "page" : undefined}
              className={`text-sm ${
                isActive(pathname, item.href)
                  ? "text-ruby underline decoration-gold decoration-2 underline-offset-8"
                  : "text-charcoal/80 hover:text-ruby"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <form action="/search" className="ml-auto hidden items-center gap-2 md:flex xl:ml-4">
          <label className="sr-only" htmlFor="header-search">
            ค้นหาข้อมูล
          </label>
          <input
            id="header-search"
            name="q"
            type="search"
            placeholder="ค้นหางวด เลข หรือข่าว"
            className="w-40 border border-gold/70 bg-white px-3 py-2 text-sm text-charcoal outline-none placeholder:text-charcoal/40 lg:w-52"
          />
          <button type="submit" className="h-10 bg-ruby px-3 text-sm text-ivory">
            ค้นหา
          </button>
        </form>

        <button
          type="button"
          className="ml-auto inline-flex h-11 items-center border border-burgundy px-3 text-sm text-burgundy xl:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "ปิด" : "เมนู"}
        </button>
      </div>

      </header>
    {menu}
    </>
  );
}

export function HeaderFallback() {
  return (
    <div className="border-b border-gold/40 bg-ivory">
      <div className="h-9 bg-burgundy" />
      <div className="mx-auto h-[68px] max-w-[1120px]" />
    </div>
  );
}
