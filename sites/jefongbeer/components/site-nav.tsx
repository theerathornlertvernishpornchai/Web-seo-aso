"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "หน้าแรก" },
  { href: "/guides", label: "แนวทาง" },
  { href: "/news", label: "ข่าวสาร" },
  { href: "/results", label: "ตรวจผล" },
  { href: "/archive", label: "ย้อนหลัง" },
  { href: "/about", label: "ประวัติ" },
];

export function SiteNav() {
  const pathname = usePathname();

  return (
    <nav className="dock" aria-label="หลัก">
      {links.map((link) => {
        const current = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
        return (
          <Link key={link.href} href={link.href} aria-current={current ? "page" : undefined}>
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
