export const aiArt = {
  hero: {
    src: "/art/ai/hero.webp",
    alt: "แม่น้ำหนึ่งบนพื้นหลังเขียวทอง",
    caption: "ใช้เป็นภาพหลักของหน้าแรก",
    width: 1672,
    height: 941,
  },
  portrait: {
    src: "/art/ai/portrait.webp",
    alt: "แม่น้ำหนึ่งในชุดสีครีม",
    caption: "ใช้ประกอบข้อมูลประวัติ",
    width: 1254,
    height: 1254,
  },
  thaiStyle: {
    src: "/art/ai/thai-style.webp",
    alt: "แม่น้ำหนึ่งในชุดไทยสีเขียวทอง",
    caption: "ใช้ประกอบเรื่องความเชื่อและวัฒนธรรม",
    width: 1122,
    height: 1402,
  },
  lifestyle: {
    src: "/art/ai/lifestyle.webp",
    alt: "แม่น้ำหนึ่งในฉากคาเฟ่ริมทะเล",
    caption: "ฉากคาเฟ่ริมทะเลสมมติ ไม่ใช่สถานที่จริง",
    width: 1448,
    height: 1086,
  },
  editorial: {
    src: "/art/ai/editorial.webp",
    alt: "แม่น้ำหนึ่งในชุดสีแดง พื้นลายดอกบัว",
    caption: "ใช้เป็นภาพหลักของหน้าประวัติ",
    width: 1536,
    height: 1024,
  },
} as const;

export const aiArtList = [aiArt.hero, aiArt.portrait, aiArt.thaiStyle, aiArt.lifestyle, aiArt.editorial] as const;
