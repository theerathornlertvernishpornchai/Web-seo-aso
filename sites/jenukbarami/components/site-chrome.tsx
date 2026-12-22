"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";
import { site } from "@/lib/site";

const links = [
  ["/", "หน้าแรก"],
  ["/guides", "แนวทาง"],
  ["/news", "ข่าวสาร"],
  ["/results", "ตรวจผล"],
  ["/archive", "ย้อนหลัง"],
  ["/mu", "สายมู"],
  ["/about", "ประวัติ"],
] as const;

export function SiteChrome({
  children,
  footerAd,
}: {
  children: React.ReactNode;
  footerAd?: React.ReactNode;
}) {
  const pathname = usePathname();
  const menuId = useId();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (pathname === "/app" || pathname?.startsWith("/app/")) {
    return <>{children}</>;
  }

  return (
    <>
      <header className="topbar">
        <div className="shell topbar-inner">
          <Link href="/" className="brand">
            <strong>{site.name}</strong>
          </Link>
          <button
            type="button"
            className="topbar-menu"
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? "ปิดเมนู" : "เมนู"}
          </button>
          <nav id={menuId} className={open ? "is-open" : undefined} aria-label="หลัก">
            {links.map(([href, label]) => (
              <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}>
                {label}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      {children}
      {footerAd ? <div className="shell site-foot-ad">{footerAd}</div> : null}
      <footer className="site-foot">
        <div className="shell foot-grid">
          <div>
            <p className="foot-brand">{site.name}</p>
            <p>คลังข่าวและแนวทางเลขที่เผยแพร่ต่อสาธารณะ แยกจากผลรางวัลทางการ</p>
          </div>
          <nav aria-label="ท้ายหน้า">
            <Link href="/guides">แนวทาง</Link>
            <Link href="/news">ข่าวสาร</Link>
            <Link href="/results">ตรวจผล</Link>
            <Link href="/archive">ย้อนหลัง</Link>
            <Link href="/about">ประวัติ</Link>
            <Link href="/auspicious-colors">สีมงคล</Link>
            <Link href="/auspicious-calendar">ปฏิทินมงคล</Link>
            <Link href="/dreams">ทำนายฝัน</Link>
            <Link href="/sacred-places">พิกัดสายมู</Link>
            <Link href="/articles">เรื่องราว</Link>
            <Link href="/faq">คำถามที่พบบ่อย</Link>
            <Link href="/policy">นโยบายการเผยแพร่</Link>
          </nav>
          <p className="foot-note">
            ผลรางวัลที่ใช้ยืนยันตัวเลขคือประกาศของ{" "}
            <a href={site.gloUrl}>สำนักงานสลากกินแบ่งรัฐบาล</a>
          </p>
        </div>
      </footer>
    </>
  );
}
