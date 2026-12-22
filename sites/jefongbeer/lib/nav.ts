export type NavItem = {
  href: string;
  label: string;
};

export const primaryNav: NavItem[] = [
  { href: "/", label: "หน้าแรก" },
  { href: "/guides", label: "แนวทาง" },
  { href: "/results", label: "ตรวจผล" },
  { href: "/news", label: "ข่าวสาร" },
  { href: "/archive", label: "ย้อนหลัง" },
  { href: "/mu", label: "สายมู" },
  { href: "/about", label: "ประวัติ" },
];

export const footerInfoNav: NavItem[] = [
  { href: "/auspicious-colors", label: "สีมงคล" },
  { href: "/auspicious-calendar", label: "ปฏิทินมงคล" },
  { href: "/dreams", label: "ทำนายฝัน" },
  { href: "/sacred-places", label: "พิกัดสายมู" },
  { href: "/articles", label: "เรื่องราว" },
  { href: "/faq", label: "คำถามที่พบบ่อย" },
  { href: "/policy", label: "นโยบายการเผยแพร่" },
];

export function isNavCurrent(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}
