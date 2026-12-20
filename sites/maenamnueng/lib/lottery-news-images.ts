import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import type { LotteryNewsItem } from "@/lib/lottery-news";

const publicDir = path.join(process.cwd(), "public", "news");

function escapeXml(value: string) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

function isAiItem(item: LotteryNewsItem) {
  return item.kicker === "หวย AI";
}

function coverSvg(item: LotteryNewsItem) {
  const ai = isAiItem(item);
  const heading = ai ? "หวย AI จากแนวทางปี 2569" : "แนวทางหวยแม่น้ำหนึ่ง";
  const note = ai
    ? "คำนวณจากแนวทางที่สื่อรายงาน ไม่ใช่คำรับรองผลรางวัล"
    : "รวบรวมจากแหล่งข่าว ไม่ใช่คำรับรองผลรางวัล";
  const panel = ai ? "rgba(4,18,32,0.72)" : "rgba(8,28,22,0.62)";
  const accent = ai ? "#7ee7ff" : "#e7cb96";
  const sub = ai ? "#d7f6ff" : "#f3e2b8";
  const noteColor = ai ? "#9ad7ea" : "#d8ccb4";
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg width="1200" height="675" viewBox="0 0 1200 675" xmlns="http://www.w3.org/2000/svg">
  <rect x="70" y="150" width="1060" height="380" rx="28" fill="${panel}"/>
  <text x="600" y="230" text-anchor="middle" fill="${accent}" font-size="28" font-family="Thonburi, sans-serif">${heading}</text>
  <text x="600" y="320" text-anchor="middle" fill="#fff8f2" font-size="54" font-family="Thonburi, sans-serif">งวด ${escapeXml(item.drawLabel)}</text>
  <text x="600" y="400" text-anchor="middle" fill="${sub}" font-size="32" font-family="Thonburi, sans-serif">${escapeXml(item.summaryLine)}</text>
  <text x="600" y="470" text-anchor="middle" fill="${noteColor}" font-size="22" font-family="Thonburi, sans-serif">${note}</text>
</svg>`;
}

function innerSvg(item: LotteryNewsItem) {
  const rows = [
    item.featured.length ? `เลขเด่น  ${item.featured.join("  ")}` : "",
    item.twoDigit.length ? `เลข 2 ตัว  ${item.twoDigit.join("  ")}` : "",
    item.threeDigit.length ? `เลข 3 ตัว  ${item.threeDigit.join("  ")}` : "",
    item.fourDigit.length ? `เลข 4 ตัว  ${item.fourDigit.join("  ")}` : "",
  ].filter(Boolean);
  const ai = isAiItem(item);
  const heading = ai
    ? `สรุปเลขหวย AI งวด ${escapeXml(item.drawLabel)}`
    : `สรุปเลขที่สื่อรายงาน งวด ${escapeXml(item.drawLabel)}`;
  const panel = ai ? "rgba(244,252,255,0.9)" : "rgba(255,250,240,0.88)";
  const headingColor = ai ? "#0b4f6c" : "#6b1d2a";
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg width="1200" height="675" viewBox="0 0 1200 675" xmlns="http://www.w3.org/2000/svg">
  <rect x="90" y="70" width="1020" height="535" rx="24" fill="${panel}"/>
  <text x="600" y="140" text-anchor="middle" fill="${headingColor}" font-size="34" font-family="Thonburi, sans-serif">${heading}</text>
  ${rows
    .map(
      (row, index) =>
        `<text x="600" y="${220 + index * 70}" text-anchor="middle" fill="#0b382b" font-size="36" font-family="Thonburi, sans-serif">${escapeXml(row)}</text>`,
    )
    .join("")}
  <text x="600" y="560" text-anchor="middle" fill="#6b6254" font-size="20" font-family="Thonburi, sans-serif">ใช้เป็นข้อมูลวัฒนธรรมและความเชื่อ ไม่รับประกันผลรางวัล</text>
</svg>`;
}

async function writeImage(background: string, svg: string, output: string) {
  const overlay = await sharp(Buffer.from(svg)).png().toBuffer();
  await sharp(background).resize(1200, 675, { fit: "cover" }).composite([{ input: overlay }]).webp({ quality: 82 }).toFile(output);
}

export async function writeLotteryNewsImages(item: LotteryNewsItem) {
  fs.mkdirSync(publicDir, { recursive: true });
  const ai = isAiItem(item);
  await writeImage(
    path.join(publicDir, ai ? "_ai-cover-bg.jpg" : "_cover-bg.jpg"),
    coverSvg(item),
    path.join(publicDir, `${item.slug}-cover.webp`),
  );
  await writeImage(
    path.join(publicDir, ai ? "_ai-inner-bg.jpg" : "_inner-bg.jpg"),
    innerSvg(item),
    path.join(publicDir, `${item.slug}-inner.webp`),
  );
}
