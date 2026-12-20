import { aiArt } from "./ai-art";

export type GalleryRightsStatus = "APPROVED" | "PENDING_PERMISSION";

export type GalleryCategoryId = "illustrations" | "portraits" | "ai" | "places";

export type GalleryImage = {
  id: string;
  src: string;
  webpSrc: string;
  alt: string;
  caption: string;
  category: GalleryCategoryId;
  width: number;
  height: number;
  credit: string;
  sourceLabel: string;
  sourceUrl?: string;
  rightsStatus: GalleryRightsStatus;
  placeholder: boolean;
};

export const galleryCategories: { id: GalleryCategoryId | "all"; label: string }[] = [
  { id: "all", label: "ทั้งหมด" },
  { id: "illustrations", label: "ภาพประกอบเว็บ" },
  { id: "portraits", label: "ภาพบุคคล" },
  { id: "ai", label: "ภาพประกอบ" },
  { id: "places", label: "สถานที่" },
];

const catalog: GalleryImage[] = [
  {
    id: "portrait-b",
    src: "/portrait-b.webp",
    webpSrc: "/portrait-b.webp",
    alt: "แม่น้ำหนึ่งในชุดสีแดง ยิ้มและวางมือข้างใบหน้า",
    caption: "ภาพถ่ายจากคลังเว็บ ใช้เป็นภาพหลักของหน้าประวัติ",
    category: "portraits",
    width: 840,
    height: 840,
    credit: "คลังแม่น้ำหนึ่ง",
    sourceLabel: "ไฟล์ที่มีอยู่ในคลังเว็บ",
    rightsStatus: "APPROVED",
    placeholder: false,
  },
  {
    id: "portrait-a",
    src: "/portrait-a.webp",
    webpSrc: "/portrait-a.webp",
    alt: "ภาพบุคคลแม่น้ำหนึ่งในชุดกำมะหยี่สีแดง",
    caption: "ภาพถ่ายจากคลังเว็บ ใช้ประกอบข้อมูลประวัติ",
    category: "portraits",
    width: 840,
    height: 840,
    credit: "คลังแม่น้ำหนึ่ง",
    sourceLabel: "ไฟล์ที่มีอยู่ในคลังเว็บ",
    rightsStatus: "APPROVED",
    placeholder: false,
  },
  {
    id: "ai-hero",
    src: aiArt.hero.src,
    webpSrc: aiArt.hero.src,
    alt: aiArt.hero.alt,
    caption: aiArt.hero.caption,
    category: "ai",
    width: aiArt.hero.width,
    height: aiArt.hero.height,
    credit: "คลังแม่น้ำหนึ่ง",
    sourceLabel: "ภาพประกอบที่ออกแบบสำหรับเว็บ",
    rightsStatus: "APPROVED",
    placeholder: false,
  },
  {
    id: "ai-portrait",
    src: aiArt.portrait.src,
    webpSrc: aiArt.portrait.src,
    alt: aiArt.portrait.alt,
    caption: aiArt.portrait.caption,
    category: "ai",
    width: aiArt.portrait.width,
    height: aiArt.portrait.height,
    credit: "คลังแม่น้ำหนึ่ง",
    sourceLabel: "ภาพประกอบที่ออกแบบสำหรับเว็บ",
    rightsStatus: "APPROVED",
    placeholder: false,
  },
  {
    id: "ai-thai-style",
    src: aiArt.thaiStyle.src,
    webpSrc: aiArt.thaiStyle.src,
    alt: aiArt.thaiStyle.alt,
    caption: aiArt.thaiStyle.caption,
    category: "ai",
    width: aiArt.thaiStyle.width,
    height: aiArt.thaiStyle.height,
    credit: "คลังแม่น้ำหนึ่ง",
    sourceLabel: "ภาพประกอบที่ออกแบบสำหรับเว็บ",
    rightsStatus: "APPROVED",
    placeholder: false,
  },
  {
    id: "ai-lifestyle",
    src: aiArt.lifestyle.src,
    webpSrc: aiArt.lifestyle.src,
    alt: aiArt.lifestyle.alt,
    caption: aiArt.lifestyle.caption,
    category: "ai",
    width: aiArt.lifestyle.width,
    height: aiArt.lifestyle.height,
    credit: "คลังแม่น้ำหนึ่ง",
    sourceLabel: "ภาพประกอบที่ออกแบบสำหรับเว็บ",
    rightsStatus: "APPROVED",
    placeholder: false,
  },
  {
    id: "ai-editorial",
    src: aiArt.editorial.src,
    webpSrc: aiArt.editorial.src,
    alt: aiArt.editorial.alt,
    caption: aiArt.editorial.caption,
    category: "ai",
    width: aiArt.editorial.width,
    height: aiArt.editorial.height,
    credit: "คลังแม่น้ำหนึ่ง",
    sourceLabel: "ภาพประกอบที่ออกแบบสำหรับเว็บ",
    rightsStatus: "APPROVED",
    placeholder: false,
  },
  {
    id: "hero-archive",
    src: "/art/hero-archive.webp",
    webpSrc: "/art/hero-archive.webp",
    alt: "ภาพประกอบต้นฉบับ แม่น้ำสีทองไหลข้างสมุดคลังและตราประทับบนพื้นแดงเลือดหมู",
    caption: "ภาพประกอบต้นฉบับของคลังแม่น้ำหนึ่ง",
    category: "illustrations",
    width: 1024,
    height: 1024,
    credit: "คลังแม่น้ำหนึ่ง",
    sourceLabel: "ภาพต้นฉบับของเว็บ",
    rightsStatus: "APPROVED",
    placeholder: false,
  },
  {
    id: "verify-sources",
    src: "/art/verify-sources.webp",
    webpSrc: "/art/verify-sources.webp",
    alt: "ภาพประกอบต้นฉบับ บัตรแหล่งอ้างอิงและแว่นขยายสำหรับตรวจที่มา",
    caption: "ภาพประกอบวิธีตรวจแหล่ง ไม่ใช่ภาพข่าว",
    category: "illustrations",
    width: 1152,
    height: 864,
    credit: "คลังแม่น้ำหนึ่ง",
    sourceLabel: "ภาพต้นฉบับของเว็บ",
    rightsStatus: "APPROVED",
    placeholder: false,
  },
  {
    id: "official-results",
    src: "/art/official-results.webp",
    webpSrc: "/art/official-results.webp",
    alt: "ภาพประกอบต้นฉบับ ช่องผลรางวัลว่างและปฏิทินงวดบนพื้นแดงเลือดหมู",
    caption: "ภาพประกอบหน้าผลสลาก แยกจากตัวเลขประกาศทางการ",
    category: "illustrations",
    width: 1152,
    height: 864,
    credit: "คลังแม่น้ำหนึ่ง",
    sourceLabel: "ภาพต้นฉบับของเว็บ",
    rightsStatus: "APPROVED",
    placeholder: false,
  },
  {
    id: "editorial-desk",
    src: "/art/editorial-desk.webp",
    webpSrc: "/art/editorial-desk.webp",
    alt: "ภาพประกอบต้นฉบับ โต๊ะเขียน สมุดปิด และปากกาหมึกซึมข้างลายน้ำ",
    caption: "ภาพประกอบงานบรรณาธิการ",
    category: "illustrations",
    width: 1152,
    height: 864,
    credit: "คลังแม่น้ำหนึ่ง",
    sourceLabel: "ภาพต้นฉบับของเว็บ",
    rightsStatus: "APPROVED",
    placeholder: false,
  },
  {
    id: "wallpaper-lotus",
    src: "/wallpapers/lotus.webp",
    webpSrc: "/wallpapers/lotus.webp",
    alt: "ดอกบัวทอง",
    caption: "วอลเปเปอร์ดอกบัวทอง",
    category: "ai",
    width: 941,
    height: 1672,
    credit: "คลังแม่น้ำหนึ่ง",
    sourceLabel: "ภาพประกอบที่ออกแบบสำหรับเว็บ",
    rightsStatus: "APPROVED",
    placeholder: false,
  },
  {
    id: "wallpaper-naga",
    src: "/wallpapers/naga.webp",
    webpSrc: "/wallpapers/naga.webp",
    alt: "พญานาคทอง",
    caption: "วอลเปเปอร์พญานาคทอง",
    category: "ai",
    width: 941,
    height: 1672,
    credit: "คลังแม่น้ำหนึ่ง",
    sourceLabel: "ภาพประกอบที่ออกแบบสำหรับเว็บ",
    rightsStatus: "APPROVED",
    placeholder: false,
  },
];

export function approvedGalleryImages() {
  return catalog.filter((item) => item.rightsStatus === "APPROVED");
}

export function galleryImagesByCategory(category: GalleryCategoryId | "all") {
  const approved = approvedGalleryImages();
  if (category === "all") return approved;
  return approved.filter((item) => item.category === category);
}

export function galleryCategoryLabel(id: GalleryCategoryId) {
  return galleryCategories.find((item) => item.id === id)?.label ?? id;
}
