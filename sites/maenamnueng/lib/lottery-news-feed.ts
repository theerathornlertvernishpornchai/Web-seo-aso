import { drawIdFromIsoDate } from "@/lib/draws";
import { getNextDrawPeriod } from "@/lib/lottery";
import {
  getLotteryNewsItem,
  readLotteryNewsFile,
  writeLotteryNewsFile,
  type LotteryNewsItem,
  type LotteryNewsSource,
} from "@/lib/lottery-news";
import { writeLotteryNewsImages } from "@/lib/lottery-news-images";

const thaiMonths = ["", "มกราคม", "กุมภาพันธ์", "มีนาคม", "เมษายน", "พฤษภาคม", "มิถุนายน", "กรกฎาคม", "สิงหาคม", "กันยายน", "ตุลาคม", "พฤศจิกายน", "ธันวาคม"];

function labelOf(date: string) {
  const [year, month, day] = date.split("-");
  return `${Number(day)} ${thaiMonths[Number(month)]} ${Number(year) + 543}`;
}

function unique(values: string[]) {
  return [...new Set(values)];
}

function extractNumbers(text: string) {
  const featured = unique([...(text.match(/เลข(?:เด่น|ฟัน)[^\d]{0,12}(\d(?:\s*[,\-–]\s*\d){0,5})/)?.[1] ?? "").match(/\d/g) ?? []]);
  const twoDigit = unique((text.match(/เลข(?:ท้าย)?\s*2\s*ตัว[\s\S]{0,80}/)?.[0] ?? "").match(/\b\d{2}\b/g) ?? []);
  const threeDigit = unique((text.match(/เลข(?:ท้าย)?\s*3\s*ตัว[\s\S]{0,80}/)?.[0] ?? "").match(/\b\d{3}\b/g) ?? []);
  const fourDigit = unique((text.match(/เลข(?:ชุด|ท้าย)?\s*4\s*ตัว[\s\S]{0,40}/)?.[0] ?? "").match(/\b\d{4}\b/g) ?? []);
  return { featured, twoDigit, threeDigit, fourDigit };
}

async function fetchText(url: string) {
  const response = await fetch(url, {
    headers: { "User-Agent": "Mozilla/5.0", Accept: "text/html,application/json" },
    cache: "no-store",
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) return "";
  return response.text();
}

function isArticleUrl(href: string) {
  try {
    const url = new URL(href);
    const path = url.pathname.replace(/\/+$/, "");
    if (!path || path === "") return false;
    if (/\/(search|check|lotto|lottery)$/i.test(path)) return false;
    return /\/(news|view|lotto|lottery|post)\b/i.test(path) || /\/\d{5,}/.test(path);
  } catch {
    return false;
  }
}

function articleLinks(html: string, host: string) {
  const matches = [...html.matchAll(/href="(https?:\/\/[^"]+)"/g)].map((match) => match[1]);
  return unique(
    matches.filter((href) => href.includes(host) && isArticleUrl(href) && /แม่น้ำหนึ่ง|lottery|lotto|หวย|เลขเด็ด|news|view/.test(decodeURIComponent(href))),
  ).slice(0, 6);
}

function usableNumbers(numbers: { twoDigit: string[]; threeDigit: string[]; fourDigit: string[] }) {
  const two = numbers.twoDigit.filter((value) => value !== "00");
  const three = numbers.threeDigit.filter((value) => value !== "000");
  const four = numbers.fourDigit.filter((value) => value !== "0000");
  return two.length >= 2 || three.length >= 1 || four.length >= 1;
}

async function collectFromSearch(drawDate: string, drawLabel: string) {
  const short = `${Number(drawDate.slice(8))} ${drawDate.slice(5, 7)} ${String(Number(drawDate.slice(0, 4)) + 543).slice(-2)}`;
  const queries = [
    `https://www.sanook.com/news/search/?q=${encodeURIComponent(`แม่น้ำหนึ่ง ${drawLabel}`)}`,
    `https://www.khaosod.co.th/search?q=${encodeURIComponent(`แม่น้ำหนึ่ง ${short}`)}`,
    `https://lottery.kapook.com/search?q=${encodeURIComponent(`แม่น้ำหนึ่ง ${drawLabel}`)}`,
  ];
  const sources: LotteryNewsSource[] = [];
  const featured: string[] = [];
  const twoDigit: string[] = [];
  const threeDigit: string[] = [];
  const fourDigit: string[] = [];

  for (const searchUrl of queries) {
    const html = await fetchText(searchUrl);
    if (!html) continue;
    const host = new URL(searchUrl).hostname.replace(/^www\./, "");
    const links = articleLinks(html, host);
    for (const link of links) {
      const page = await fetchText(link);
      if (!page.includes("แม่น้ำหนึ่ง")) continue;
      const text = page.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
      const mentionsDraw =
        text.includes(drawLabel) ||
        text.includes(short) ||
        text.includes(`${Number(drawDate.slice(8))}/${Number(drawDate.slice(5, 7))}/${String(Number(drawDate.slice(0, 4)) + 543).slice(-2)}`);
      if (!mentionsDraw) continue;
      const numbers = extractNumbers(text);
      if (!usableNumbers(numbers)) continue;
      featured.push(...numbers.featured);
      twoDigit.push(...numbers.twoDigit);
      threeDigit.push(...numbers.threeDigit);
      fourDigit.push(...numbers.fourDigit);
      sources.push({
        name: host,
        url: link,
        publishedAt: new Date().toISOString().slice(0, 10),
        note: `ดึงจากหน้าข่าวที่กล่าวถึงแม่น้ำหนึ่งและงวด ${drawLabel}`,
      });
    }
  }

  return {
    featured: unique(featured).slice(0, 6),
    twoDigit: unique(twoDigit).slice(0, 8),
    threeDigit: unique(threeDigit).slice(0, 6),
    fourDigit: unique(fourDigit).slice(0, 3),
    sources: sources.slice(0, 4),
  };
}

function buildItem(drawDate: string, collected: Awaited<ReturnType<typeof collectFromSearch>>): LotteryNewsItem {
  const drawLabel = labelOf(drawDate);
  const slug = drawIdFromIsoDate(drawDate);
  const summaryParts = [
    collected.featured.length ? `เลขเด่น ${collected.featured.join(" ")}` : "",
    collected.twoDigit.length ? `เลข 2 ตัว ${collected.twoDigit.join(" ")}` : "",
    collected.threeDigit.length ? `เลข 3 ตัว ${collected.threeDigit.join(" ")}` : "",
    collected.fourDigit.length ? `เลข 4 ตัว ${collected.fourDigit.join(" ")}` : "",
  ].filter(Boolean);
  const summary = `${collected.sources[0]?.name ?? "แหล่งข่าว"} รายงานแนวทางในชื่อแม่น้ำหนึ่ง งวด ${drawLabel}: ${summaryParts.join(" · ")}`;
  const today = new Date().toISOString().slice(0, 10);
  return {
    slug,
    drawDate,
    drawId: slug,
    drawLabel,
    publishedAt: today,
    updatedAt: today,
    kicker: "แนวทางหวย",
    title: `แนวทางหวยแม่น้ำหนึ่ง งวด ${drawLabel} จากแหล่งข่าว`,
    summary,
    summaryLine: summaryParts.slice(0, 2).join(" · "),
    body: [
      `ข่าวนี้รวบรวมเฉพาะเลขที่สื่อรายงานในชื่อแม่น้ำหนึ่งของงวด ${drawLabel}`,
      summaryParts.join(" · "),
      `แหล่งที่ใช้คือ ${collected.sources.map((source) => source.name).join(" ")}`,
      "แนวทางเลขเป็นความเชื่อส่วนบุคคล ไม่ใช่คำรับรองผล ผลรางวัลให้ยึดประกาศของสำนักงานสลากกินแบ่งรัฐบาล",
    ],
    featured: collected.featured,
    twoDigit: collected.twoDigit,
    threeDigit: collected.threeDigit,
    fourDigit: collected.fourDigit,
    upperTwo: [],
    lowerTwo: [],
    cover: {
      url: `/news/${slug}-cover.webp`,
      width: 1200,
      height: 675,
      alt: `ภาพปกแนวทางหวยแม่น้ำหนึ่ง งวด ${drawLabel}`,
    },
    inner: {
      url: `/news/${slug}-inner.webp`,
      width: 1200,
      height: 675,
      alt: `ภาพสรุปเลขที่สื่อรายงาน งวด ${drawLabel}`,
    },
    sources: collected.sources,
    tags: ["แนวทางหวย", "แม่น้ำหนึ่ง", drawLabel],
    author: "กองบรรณาธิการ",
    seoTitle: `แนวทางหวยแม่น้ำหนึ่ง งวด ${drawLabel}`,
    metaDescription: summary,
    status: "published",
  };
}

export async function getUpcomingLotteryNewsTarget() {
  const next = await getNextDrawPeriod();
  if (!next) return null;
  return {
    date: next.date,
    label: next.label,
    slug: drawIdFromIsoDate(next.date),
    existing: getLotteryNewsItem(drawIdFromIsoDate(next.date)),
  };
}

export async function feedUpcomingLotteryNews() {
  const target = await getUpcomingLotteryNewsTarget();
  if (!target) {
    return { ok: false as const, message: "ยังดึงวันที่งวดถัดไปจากสำนักงานสลากกินแบ่งรัฐบาลไม่ได้" };
  }
  if (target.existing) {
    return {
      ok: true as const,
      created: false,
      message: `มีข่าวงวด ${target.label} ในคลังแล้ว`,
      item: target.existing,
    };
  }

  const collected = await collectFromSearch(target.date, target.label);
  if (collected.sources.length === 0) {
    return {
      ok: false as const,
      message: `ยังไม่พบแหล่งข่าวที่รายงานเลขแม่น้ำหนึ่งของงวด ${target.label}`,
    };
  }

  const item = buildItem(target.date, collected);
  await writeLotteryNewsImages(item);
  const file = readLotteryNewsFile();
  file.items = [item, ...file.items.filter((entry) => entry.slug !== item.slug)];
  file.updatedAt = item.updatedAt;
  writeLotteryNewsFile(file);
  return {
    ok: true as const,
    created: true,
    message: `บันทึกข่าวงวด ${target.label} แล้ว`,
    item,
  };
}
