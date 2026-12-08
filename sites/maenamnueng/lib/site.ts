export const site = {
  name: "แม่น้ำหนึ่ง",
  nameEn: "Maenamnueng",
  tagline: "ข่าวสาร · แนวทางเลข · ผลสลากกินแบ่งรัฐบาล",
  description:
    "คลังข่าวสาร ความเคลื่อนไหว แนวทางเลขที่แม่น้ำหนึ่งเคยเผยแพร่พร้อมแหล่งอ้างอิง และผลสลากกินแบ่งรัฐบาล แยกตามงวด อ่านได้ทุกหน้าจอ",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://แม่น้ำหนึ่ง.com",
  locale: "th_TH",
  portrait: "/portrait-a.webp",
  portraitAlt: "แม่น้ำหนึ่งในชุดกำมะหยี่สีแดง ผมเกล้าประดับโบว์แดง ยกมือส่งยิ้ม",
  portraits: [
    {
      src: "/portrait-a.webp",
      alt: "แม่น้ำหนึ่งในชุดกำมะหยี่สีแดง ผมเกล้าประดับโบว์แดง ยกมือส่งยิ้ม",
    },
    {
      src: "/portrait-b.webp",
      alt: "แม่น้ำหนึ่งในชุดกำมะหยี่สีแดง ผมเกล้าประดับโบว์แดง ยิ้มข้างต้นคริสต์มาสสีขาว",
    },
  ],
  gloUrl: "https://www.glo.or.th/",
  gloName: "สำนักงานสลากกินแบ่งรัฐบาล",
} as const;

export const nav = [
  { href: "/", label: "หน้าแรก" },
  { href: "/about", label: "ประวัติ" },
  { href: "/news", label: "ข่าวสาร" },
  { href: "/guides", label: "แนวทางเลข" },
  { href: "/archive", label: "ย้อนหลัง" },
  { href: "/results", label: "ผลสลาก" },
  { href: "/articles", label: "บทความ" },
  { href: "/faq", label: "คำถาม" },
  { href: "/policy", label: "นโยบาย" },
] as const;

export function absoluteUrl(path: string) {
  return new URL(path, site.url).toString();
}
