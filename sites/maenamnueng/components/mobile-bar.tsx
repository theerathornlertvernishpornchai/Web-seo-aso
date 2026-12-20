"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarIcon, ColorIcon, HomeIcon, MapIcon, SearchIcon } from "@/components/icons";

const items = [
  { href: "/", label: "หน้าหลัก", icon: HomeIcon },
  { href: "/auspicious-colors", label: "มงคล", icon: ColorIcon },
  { href: "/auspicious-calendar", label: "ปฏิทิน", icon: CalendarIcon },
  { href: "/sacred-places", label: "พิกัด", icon: MapIcon },
  { href: "/search", label: "ค้นหา", icon: SearchIcon },
] as const;

export function MobileBar() {
  const pathname = usePathname();

  return (
    <nav className="mobile-bar lg:hidden" aria-label="เมนูมือถือด้านล่าง">
      {items.map((item) => {
        const active = item.href === "/" ? pathname === "/" : pathname === item.href || pathname.startsWith(`${item.href}/`);
        const ItemIcon = item.icon;
        return (
          <Link key={item.href} href={item.href} aria-current={active ? "page" : undefined}>
            <ItemIcon />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
