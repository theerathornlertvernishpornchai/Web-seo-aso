export const site = {
  name: "แม่น้ำหนึ่ง",
  nameEn: "Maenamnueng",
  tagline: "มงคลทุกวัน · ความเชื่อไทย · เรื่องราวที่สร้างกำลังใจ",
  description:
    "มงคลทุกวัน รวมสีประจำวัน วันพระ พิกัดสายมู บทสวด วอลเปเปอร์ และประวัติแม่น้ำหนึ่ง พร้อมข่าวสารและผลสลากจากแหล่งที่ตรวจสอบได้",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://แม่น้ำหนึ่ง.com",
  locale: "th_TH",
  portrait: "/art/ai/hero.webp",
  portraitAlt: "แม่น้ำหนึ่งบนพื้นหลังเขียวทอง",
  art: {
    hero: {
      src: "/art/hero-archive.webp",
      alt: "ภาพประกอบต้นฉบับ แม่น้ำสีทองไหลข้างสมุดคลังและตราประทับบนพื้นแดงเลือดหมู",
    },
    sources: {
      src: "/art/verify-sources.webp",
      alt: "ภาพประกอบต้นฉบับ บัตรแหล่งอ้างอิงและแว่นขยายสำหรับตรวจที่มา",
    },
    results: {
      src: "/art/official-results.webp",
      alt: "ภาพประกอบต้นฉบับ ช่องผลรางวัลว่างและปฏิทินงวดบนพื้นแดงเลือดหมู",
    },
    editorial: {
      src: "/art/editorial-desk.webp",
      alt: "ภาพประกอบต้นฉบับ โต๊ะเขียน สมุดปิด และปากกาหมึกซึมข้างลายน้ำ",
    },
  },
  gloUrl: "https://www.glo.or.th/",
  gloName: "สำนักงานสลากกินแบ่งรัฐบาล",
} as const;

export const nav = [
  { href: "/", label: "หน้าแรก" },
  { href: "/auspicious-colors", label: "สีมงคล" },
  { href: "/auspicious-calendar", label: "ปฏิทิน" },
  { href: "/sacred-places", label: "พิกัดสายมู" },
  { href: "/about", label: "ประวัติ" },
  { href: "/news", label: "ข่าวสาร" },
] as const;

export const toolNav = [
  { href: "/horoscope", label: "ดวงและข้อคิด" },
  { href: "/daily-tarot", label: "ไพ่ประจำวัน" },
  { href: "/prayers", label: "บทสวดมนต์" },
  { href: "/wallpapers", label: "วอลเปเปอร์" },
  { href: "/sacred-symbols", label: "สิ่งมงคล" },
] as const;

export const storyNav = [
  { href: "/about", label: "ประวัติแม่น้ำหนึ่ง" },
  { href: "/gallery", label: "คลังภาพ" },
  { href: "/news", label: "ข่าวสาร" },
  { href: "/articles", label: "บทความ" },
  { href: "/guides", label: "แนวทางเลข" },
  { href: "/results", label: "ผลสลาก" },
  { href: "/lottery-stats", label: "สถิติหวย" },
  { href: "/dreams", label: "ทำนายฝัน" },
  { href: "/archive", label: "ย้อนหลัง" },
  { href: "/faq", label: "คำถามที่พบบ่อย" },
] as const;

export const moreNav = [
  { href: "/articles", label: "บทความ" },
  { href: "/gallery", label: "คลังภาพ" },
  { href: "/guides", label: "แนวทางเลข" },
  { href: "/results", label: "ผลสลาก" },
  { href: "/archive", label: "ตรวจย้อนหลัง" },
  { href: "/editorial", label: "กองบรรณาธิการ" },
  { href: "/faq", label: "คำถาม" },
  { href: "/contact", label: "ติดต่อ" },
  { href: "/policy", label: "นโยบาย" },
  { href: "/privacy", label: "ความเป็นส่วนตัว" },
  { href: "/terms", label: "ข้อกำหนด" },
  { href: "/site-map", label: "แผนผังเว็บ" },
  { href: "/credits", label: "ที่มาของภาพ" },
] as const;

export const secondaryNav = moreNav;

export const allNav = [...nav, ...toolNav, ...moreNav] as const;

export const trustLinks = [
  { href: "/editorial", label: "หลักกองบรรณาธิการ" },
  { href: "/policy", label: "นโยบายการเผยแพร่" },
  { href: "/results", label: "ผลสลากจากประกาศทางการ" },
  { href: "/contact", label: "ช่องทางติดต่อ" },
] as const;

export function absoluteUrl(path: string) {
  return new URL(path, site.url).toString();
}
