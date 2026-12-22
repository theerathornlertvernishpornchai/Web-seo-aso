import { connection } from "next/server";

type Prizes = {
  first: string;
  adjacent: [string, string];
  front3: [string, string];
  back3: [string, string];
  back2: string;
  n3?: { straight: string; shuffle: string[]; pair: string; special?: string };
};

const LATEST_URL = "https://www.glo.or.th/api/lottery/getLatestLottery";
const BY_DATE_URL = "https://www.glo.or.th/api/checking/getLotteryResult";
const PERIODS_URL = "https://www.glo.or.th/api/lottery/getPeriodsByYear";

type PrizeNumber = { round?: number; value?: string };
type PrizeGroup = { price?: string; number?: PrizeNumber[] };

type DrawBody = {
  date?: string;
  pdf_url?: string;
  displayDate?: { date?: string; month?: string; year?: string };
  data?: Record<string, PrizeGroup>;
  n3?: Record<string, PrizeGroup>;
};

type RawResponse = {
  status?: boolean;
  response?: DrawBody & { result?: DrawBody | null };
};

export type LotteryDraw = {
  date: string;
  label: string;
  pdfUrl?: string;
  prizes: Prizes;
  groups: Record<string, string[]>;
};

export type TicketHit = { prize: string; value: string };

const thaiMonths = ["", "มกราคม", "กุมภาพันธ์", "มีนาคม", "เมษายน", "พฤษภาคม", "มิถุนายน", "กรกฎาคม", "สิงหาคม", "กันยายน", "ตุลาคม", "พฤศจิกายน", "ธันวาคม"];

function values(group: PrizeGroup | undefined): string[] {
  return (group?.number ?? []).map((item) => item.value?.trim() ?? "").filter(Boolean);
}

function pair(list: string[]): [string, string] {
  return [list[0] ?? "—", list[1] ?? "—"];
}

function labelFromIso(iso: string) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!match) return iso;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  return `${day} ${thaiMonths[month] ?? ""} ${year + 543}`;
}

function unwrapBody(raw: RawResponse): DrawBody | null {
  const response = raw.response;
  if (!response) return null;
  if ("result" in response) return response.result ?? null;
  return response;
}

function toDraw(raw: RawResponse): LotteryDraw | null {
  const body = unwrapBody(raw);
  const data = body?.data;
  const first = values(data?.first)[0];
  if (!body || !first) return null;
  const shown = body.displayDate;
  const day = shown?.date ?? "";
  const monthIndex = Number(shown?.month ?? "0");
  const year = Number(shown?.year ?? "0");
  const n3 = body.n3;
  return {
    date: body.date ?? "",
    label:
      day && monthIndex && year
        ? `${Number(day)} ${thaiMonths[monthIndex] ?? ""} ${year + 543}`
        : labelFromIso(body.date ?? ""),
    pdfUrl: body.pdf_url,
    prizes: {
      first,
      adjacent: pair(values(data?.near1)),
      front3: pair(values(data?.last3f)),
      back3: pair(values(data?.last3b)),
      back2: values(data?.last2)[0] ?? "—",
      n3: n3?.straight3
        ? {
            straight: values(n3.straight3)[0] ?? "—",
            shuffle: values(n3.shuffle3),
            pair: values(n3.straight2)[0] ?? "—",
            special: values(n3.special)[0],
          }
        : undefined,
    },
    groups: {
      first: values(data?.first),
      near1: values(data?.near1),
      second: values(data?.second),
      third: values(data?.third),
      fourth: values(data?.fourth),
      fifth: values(data?.fifth),
      last3f: values(data?.last3f),
      last3b: values(data?.last3b),
      last2: values(data?.last2),
      straight3: values(n3?.straight3),
      shuffle3: values(n3?.shuffle3),
      straight2: values(n3?.straight2),
    },
  };
}

async function postLottery(url: string, body?: unknown): Promise<LotteryDraw | null> {
  await connection();
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: body ? JSON.stringify(body) : undefined,
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) return null;
    return toDraw((await response.json()) as RawResponse);
  } catch {
    return null;
  }
}

let latestCache: { at: number; draw: LotteryDraw } | null = null;

export async function getLatestLottery() {
  if (latestCache && Date.now() - latestCache.at < 60_000) return latestCache.draw;
  const draw = await postLottery(LATEST_URL);
  if (draw) latestCache = { at: Date.now(), draw };
  return draw;
}

export function civilYear(year: string) {
  const value = Number(year);
  if (!Number.isFinite(value)) return year;
  return value > 2400 ? String(value - 543) : String(value);
}

export function getLotteryByDate(day: string, month: string, year: string) {
  return postLottery(BY_DATE_URL, {
    date: day.padStart(2, "0"),
    month: month.padStart(2, "0"),
    year: civilYear(year),
  });
}

export type DrawPeriod = { date: string; label: string };

export async function getDrawPeriods(year: string): Promise<DrawPeriod[]> {
  await connection();
  try {
    const response = await fetch(PERIODS_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ year: civilYear(year), type: "BLOCKED" }),
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) return [];
    const data = (await response.json()) as { response?: { result?: { date?: string }[] } };
    const seen = new Set<string>();
    const periods: DrawPeriod[] = [];
    for (const item of data.response?.result ?? []) {
      if (!item.date || seen.has(item.date)) continue;
      seen.add(item.date);
      const [civil, month, day] = item.date.split("-");
      periods.push({
        date: item.date,
        label: `${Number(day)} ${thaiMonths[Number(month)] ?? ""} ${Number(civil) + 543}`,
      });
    }
    return periods.sort((left, right) => left.date.localeCompare(right.date));
  } catch {
    return [];
  }
}

export async function getNextDrawPeriod(afterDate?: string): Promise<DrawPeriod | null> {
  const latestDate = afterDate || (await getLatestLottery())?.date || "";
  const year = latestDate.slice(0, 4) || "2026";
  const periods = [...(await getDrawPeriods(year)), ...(await getDrawPeriods(String(Number(year) + 1)))];
  return periods.find((period) => !latestDate || period.date > latestDate) ?? null;
}

const recentDates = [
  ["17", "12", "2026"],
  ["01", "12", "2026"],
  ["16", "11", "2026"],
  ["01", "11", "2026"],
  ["16", "10", "2026"],
  ["01", "10", "2026"],
] as const;

export async function getRecentDraws() {
  const found = await Promise.all(recentDates.map(([day, month, year]) => getLotteryByDate(day, month, year)));
  return found.filter((draw): draw is LotteryDraw => Boolean(draw));
}

export function checkTicket(ticket: string, draw: LotteryDraw): TicketHit[] {
  const digits = ticket.replace(/\D/g, "");
  if (!digits) return [];
  const hit = (prize: string, value: string, group: string) =>
    draw.groups[group]?.includes(value) ? [{ prize, value }] : [];
  const hits: TicketHit[] = [];
  if (digits.length === 6) {
    hits.push(...hit("รางวัลที่ 1", digits, "first"));
    hits.push(...hit("รางวัลข้างเคียงรางวัลที่ 1", digits, "near1"));
    hits.push(...hit("รางวัลที่ 2", digits, "second"));
    hits.push(...hit("รางวัลที่ 3", digits, "third"));
    hits.push(...hit("รางวัลที่ 4", digits, "fourth"));
    hits.push(...hit("รางวัลที่ 5", digits, "fifth"));
    hits.push(...hit("เลขหน้า 3 ตัว", digits.slice(0, 3), "last3f"));
    hits.push(...hit("เลขท้าย 3 ตัว", digits.slice(3), "last3b"));
    hits.push(...hit("เลขท้าย 2 ตัว", digits.slice(4), "last2"));
  } else if (digits.length === 3) {
    hits.push(...hit("เลขหน้า 3 ตัว", digits, "last3f"));
    hits.push(...hit("เลขท้าย 3 ตัว", digits, "last3b"));
    hits.push(...hit("สลากสามหลัก สามตรง", digits, "straight3"));
    hits.push(...hit("สลากสามหลัก สามสลับหลัก", digits, "shuffle3"));
  } else if (digits.length === 2) {
    hits.push(...hit("เลขท้าย 2 ตัว", digits, "last2"));
    hits.push(...hit("สลากสามหลัก สองตรง", digits, "straight2"));
  }
  return hits;
}
