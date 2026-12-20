"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { isNavCurrent, primaryNav, type NavItem } from "@/lib/nav";

type Props = {
  id?: string;
  labelledBy?: string;
  onNavigate?: () => void;
};

export function SiteNav({ id, labelledBy, onNavigate }: Props) {
  const pathname = usePathname();

  return (
    <nav id={id} className="fbv2-nav" aria-label={labelledBy ? undefined : "หลัก"} aria-labelledby={labelledBy}>
      {primaryNav.map((link) => {
        const current = isNavCurrent(pathname, link.href);
        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={current ? "page" : undefined}
            onClick={onNavigate}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}

export function FooterNav({
  items,
  label,
}: {
  items: NavItem[];
  label: string;
}) {
  const pathname = usePathname();

  return (
    <nav aria-label={label}>
      {items.map((link) => {
        const current = isNavCurrent(pathname, link.href);
        return (
          <Link
            key={`${label}-${link.href}-${link.label}`}
            href={link.href}
            aria-current={current ? "page" : undefined}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
