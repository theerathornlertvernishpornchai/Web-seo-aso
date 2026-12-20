import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const dataPath = path.join(root, "data", "lottery-news.json");
const publicDir = path.join(root, "public", "news");

const item = {
  slug: "ai-2570-01-02",
  drawDate: "2027-01-02",
  drawId: "2570-01-02",
  drawLabel: "2 มกราคม 2570",
  publishedAt: "2026-12-20",
  updatedAt: "2026-12-20",
  kicker: "หวย AI",
  title: "หวย AI งวด 2 มกราคม 2570 จากแนวทางแม่น้ำหนึ่งปี 2569",
  summary:
    "สรุปเลขจากแนวทางที่สื่อรายงานในชื่อแม่น้ำหนึ่งปี 2569 ทั้ง 24 งวด: เลขเด่น 1 8 4 · เลข 2 ตัว 82 12 62 71 74 86 · เลข 3 ตัว 239 714 816 · เลข 4 ตัว 8212 6274",
  summaryLine: "เลขเด่น 1 8 4 · เลข 2 ตัว 82 12 62 71 74 86",
  body: [
    "ข่าวนี้เป็นหมวดหวย AI ของงวด 2 มกราคม 2570 ซึ่งเป็นงวดถัดไปตามรายการของสำนักงานสลากกินแบ่งรัฐบาล วิธีคำนวณใช้แนวทางที่สื่อรายงานในชื่อแม่น้ำหนึ่งตลอดปี 2569 ไม่ได้ใช้ความถี่ผลรางวัลเป็นหลัก",
    "คลังข่าวของเว็บเก็บแนวทางรายงวดตั้งแต่ 2 มกราคม 2569 ถึง 17 ธันวาคม 2569 รวม 24 งวด แต่ละงวดมีเลขเด่น เลข 2 ตัว และเลข 3 ตัวที่แหล่งเขียนไว้ตรง ๆ ก่อนวันประกาศผล",
    "สูตรที่ใช้มี 3 ชั้น ชั้นแรกนับความถี่เลข 2 ตัวที่ถูกเอ่ยถึงซ้ำ ชั้นที่สองนับหลัก 0 ถึง 9 จากเลขเด่นและเลข 2 ตัว ชั้นที่สามดูเลข 3 ตัวที่ซ้ำกันมากกว่างวดเดียว",
    "เลข 2 ตัวที่ถูกพูดถึงบ่อยที่สุดคือ 82 จำนวน 6 งวด รองลงมาคือ 12 จำนวน 5 งวด ส่วน 62 71 74 และ 86 ถูกเอ่ยถึงอย่างละ 4 งวด จึงเลือกชุดนี้เป็นเลข 2 ตัวของงวดถัดไป",
    "หลักที่พบมากในแนวทางปี 2569 คือ 1 และ 8 อย่างละ 7 ครั้ง รองลงมาคือ 4 และ 7 อย่างละ 6 ครั้ง จึงใช้ 1 8 และ 4 เป็นเลขเด่น",
    "เลข 3 ตัวที่ซ้ำในคลังคือ 239 714 และ 816 อย่างละ 2 งวด จึงใช้ทั้งสามชุดนี้ เลข 4 ตัวประกอบจากคู่เลข 2 ตัวคะแนนสูง คือ 8212 จาก 82 กับ 12 และ 6274 จาก 62 กับ 74",
    "แนวทางปี 2569 เป็นบันทึกสิ่งที่สื่อรายงาน ไม่ใช่ผลรางวัล และสลากแต่ละงวดเป็นอิสระต่อกัน การที่เลขถูกเอ่ยถึงบ่อยในปีที่ผ่านมาไม่ได้ทำให้โอกาสของงวด 2 มกราคม 2570 สูงขึ้น และไม่รับประกันผลรางวัล",
  ],
  featured: ["1", "8", "4"],
  twoDigit: ["82", "12", "62", "71", "74", "86"],
  threeDigit: ["239", "714", "816"],
  fourDigit: ["8212", "6274"],
  upperTwo: ["82", "12", "62"],
  lowerTwo: ["71", "74", "86"],
  cover: {
    url: "/news/ai-2570-01-02-cover.webp",
    width: 1200,
    height: 675,
    alt: "ภาพปกหวย AI งวด 2 มกราคม 2570 จากแนวทางปี 2569",
  },
  inner: {
    url: "/news/ai-2570-01-02-inner.webp",
    width: 1200,
    height: 675,
    alt: "ภาพสรุปเลขหวย AI งวด 2 มกราคม 2570",
  },
  sources: [
    {
      name: "คลังข่าวแนวทางหวยแม่น้ำหนึ่งปี 2569",
      url: "/news",
      publishedAt: "2026-12-20",
      note: "ใช้แนวทางรายงวด 24 งวดที่สื่อรายงานในชื่อแม่น้ำหนึ่ง เป็นฐานนับความถี่",
    },
    {
      name: "แนวทางเลขที่เคยเผยแพร่",
      url: "/guides",
      publishedAt: "2026-12-20",
      note: "หน้าแนวทางเลขเก็บรายการที่มีแหล่งของปี 2569 ใช้ตรวจที่มาประกอบข่าวนี้",
    },
  ],
  tags: ["หวย AI", "แนวทางหวย", "2 มกราคม 2570"],
  author: "กองบรรณาธิการ",
  seoTitle: "หวย AI งวด 2 มกราคม 2570 จากแนวทางปี 2569",
  metaDescription:
    "สรุปเลขหวย AI งวด 2 มกราคม 2570 จากแนวทางที่สื่อรายงานในชื่อแม่น้ำหนึ่งปี 2569 ทั้ง 24 งวด พร้อมสูตรคำนวณและข้อจำกัด",
  status: "published",
};

function escapeXml(value) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

function coverSvg() {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg width="1200" height="675" viewBox="0 0 1200 675" xmlns="http://www.w3.org/2000/svg">
  <rect x="70" y="150" width="1060" height="380" rx="28" fill="rgba(4,18,32,0.72)"/>
  <text x="600" y="230" text-anchor="middle" fill="#7ee7ff" font-size="28" font-family="Thonburi, sans-serif">หวย AI จากแนวทางปี 2569</text>
  <text x="600" y="320" text-anchor="middle" fill="#fff8f2" font-size="54" font-family="Thonburi, sans-serif">งวด ${escapeXml(item.drawLabel)}</text>
  <text x="600" y="400" text-anchor="middle" fill="#d7f6ff" font-size="32" font-family="Thonburi, sans-serif">${escapeXml(item.summaryLine)}</text>
  <text x="600" y="470" text-anchor="middle" fill="#9ad7ea" font-size="22" font-family="Thonburi, sans-serif">คำนวณจากแนวทางที่สื่อรายงาน ไม่ใช่คำรับรองผลรางวัล</text>
</svg>`;
}

function innerSvg() {
  const rows = [
    `เลขเด่น  ${item.featured.join("  ")}`,
    `เลข 2 ตัว  ${item.twoDigit.join("  ")}`,
    `เลข 3 ตัว  ${item.threeDigit.join("  ")}`,
    `เลข 4 ตัว  ${item.fourDigit.join("  ")}`,
  ];
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg width="1200" height="675" viewBox="0 0 1200 675" xmlns="http://www.w3.org/2000/svg">
  <rect x="90" y="70" width="1020" height="535" rx="24" fill="rgba(244,252,255,0.9)"/>
  <text x="600" y="140" text-anchor="middle" fill="#0b4f6c" font-size="34" font-family="Thonburi, sans-serif">สรุปเลขหวย AI งวด ${escapeXml(item.drawLabel)}</text>
  ${rows
    .map(
      (row, index) =>
        `<text x="600" y="${220 + index * 70}" text-anchor="middle" fill="#0b382b" font-size="36" font-family="Thonburi, sans-serif">${escapeXml(row)}</text>`,
    )
    .join("")}
  <text x="600" y="560" text-anchor="middle" fill="#6b6254" font-size="20" font-family="Thonburi, sans-serif">ใช้เป็นข้อมูลวัฒนธรรมและความเชื่อ ไม่รับประกันผลรางวัล</text>
</svg>`;
}

async function writeImage(background, svg, output) {
  const overlay = await sharp(Buffer.from(svg)).png().toBuffer();
  await sharp(background).resize(1200, 675, { fit: "cover" }).composite([{ input: overlay }]).webp({ quality: 82 }).toFile(output);
}

const file = JSON.parse(fs.readFileSync(dataPath, "utf8"));
file.items = [item, ...file.items.filter((entry) => entry.slug !== item.slug)];
file.updatedAt = item.updatedAt;
fs.writeFileSync(dataPath, `${JSON.stringify(file, null, 2)}\n`);

await writeImage(path.join(publicDir, "_ai-cover-bg.jpg"), coverSvg(), path.join(publicDir, `${item.slug}-cover.webp`));
await writeImage(path.join(publicDir, "_ai-inner-bg.jpg"), innerSvg(), path.join(publicDir, `${item.slug}-inner.webp`));
console.log(`wrote ${item.slug}`);
