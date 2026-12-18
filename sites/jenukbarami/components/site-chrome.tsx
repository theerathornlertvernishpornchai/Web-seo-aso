"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/lib/site";

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  if (pathname === "/app" || pathname?.startsWith("/app/")) {
    return <>{children}</>;
  }

  return (
    <>
      <header className="topbar">
        <div className="shell topbar-inner">
          <Link href="/" className="brand">
            <span>{site.nameEn}</span>
            <strong>{site.name}</strong>
          </Link>
          <nav aria-label="หลัก">
            <Link href="/">หน้าแรก</Link>
            <Link href="/guides">แนวทาง</Link>
            <Link href="/news">ข่าวสาร</Link>
            <Link href="/results">ตรวจผล</Link>
            <Link href="/archive">ย้อนหลัง</Link>
            <Link href="/about">ประวัติ</Link>
          </nav>
        </div>
      </header>
      {children}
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
