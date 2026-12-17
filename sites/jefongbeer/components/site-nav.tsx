"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "หน้าแรก" },
  { href: "/guides", label: "แนวทาง" },
  { href: "/news", label: "ข่าวสาร" },
  { href: "/about", label: "ประวัติ" },
];

export function SiteNav() {
  const pathname = usePathname();

  return (
    <nav className="dock" aria-label="หลัก">
      {links.map((link, index) => {
        const current = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
        return (
          <Link key={link.href} href={link.href} aria-current={current ? "page" : undefined}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
