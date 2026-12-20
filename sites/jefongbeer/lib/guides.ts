export type GuideRecord = {
  draw: string;
  published?: string;
  note: string;
  chips?: readonly string[];
  source?: string;
  href?: string;
};

export type GuideEntry = {
  title: string;
  published: string | null;
  publishedIso: string | null;
  note: string;
  chips: string[];
  source: string | null;
  href: string | null;
  sourceUnavailable: boolean;
};

export type GuideGroup = {
  id: string;
  drawLabel: string | null;
  drawIso: string | null;
  resultsHref: string | null;
  entries: GuideEntry[];
};

const thaiMonths = [
  "มกราคม",
  "กุมภาพันธ์",
  "มีนาคม",
  "เมษายน",
  "พฤษภาคม",
  "มิถุนายน",
  "กรกฎาคม",
  "สิงหาคม",
  "กันยายน",
  "ตุลาคม",
  "พฤศจิกายน",
  "ธันวาคม",
];

// Original articles that no longer open: the URL stays in the data but must not be rendered as a link.
const unavailableSourceUrls = new Set(["https://postjung.com/lotto/1744743"]);

const thaiDate = new RegExp(`(\\d{1,2}) (${thaiMonths.join("|")}) (\\d{4})`);

function parseThaiDate(text: string) {
  const match = thaiDate.exec(text);
  if (!match) return null;
  const day = Number(match[1]);
  const month = thaiMonths.indexOf(match[2]) + 1;
  const year = Number(match[3]) - 543;
  const date = new Date(Date.UTC(year, month - 1, day));
  if (date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) return null;
  const iso = `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
  return { label: match[0], iso, day, month, year, exact: match[0] === text.trim() };
}

function text(value: unknown) {
  return typeof value === "string" && value.trim() ? value.trim() : null;
}

function safeHref(value: unknown) {
  const raw = text(value);
  if (!raw) return null;
  try {
    const url = new URL(raw);
    return url.protocol === "https:" || url.protocol === "http:" ? url.toString() : null;
  } catch {
    return null;
  }
}

export const UNAVAILABLE_SOURCE_STATUS = "แหล่งอ้างอิงเดิมไม่สามารถเปิดอ่านได้ในขณะนี้";

export function isUnavailableSource(href: unknown) {
  const url = safeHref(href);
  return url !== null && unavailableSourceUrls.has(url);
}

export function groupGuidesByDraw(records: readonly unknown[]) {
  const groups = new Map<string, GuideGroup>();
  let invalid = 0;

  for (const record of Array.isArray(records) ? records : []) {
    const item = (record ?? {}) as Partial<GuideRecord>;
    const title = text(item.draw);
    const note = text(item.note);
    if (!title || !note) {
      invalid += 1;
      continue;
    }
    const published = text(item.published);
    const publishedDate = published ? parseThaiDate(published) : null;
    const draw = parseThaiDate(title);
    const href = safeHref(item.href);
    const sourceUnavailable = isUnavailableSource(href);
    const id = draw ? `draw-${draw.iso}` : "draw-unknown";
    if (!groups.has(id)) {
      groups.set(id, {
        id,
        drawLabel: draw?.label ?? null,
        drawIso: draw?.iso ?? null,
        resultsHref: draw ? `/results?d=${draw.day}&m=${draw.month}&y=${draw.year}` : null,
        entries: [],
      });
    }
    groups.get(id)!.entries.push({
      title,
      published,
      publishedIso: publishedDate?.exact ? publishedDate.iso : null,
      note,
      chips: Array.isArray(item.chips) ? item.chips.filter((chip): chip is string => typeof chip === "string" && chip.trim() !== "") : [],
      source: text(item.source),
      href: sourceUnavailable ? null : href,
      sourceUnavailable,
    });
  }

  const ordered = [...groups.values()].sort((a, b) => {
    if (a.drawIso === b.drawIso) return 0;
    if (a.drawIso === null) return 1;
    if (b.drawIso === null) return -1;
    return a.drawIso < b.drawIso ? 1 : -1;
  });

  return { groups: ordered, invalid };
}
