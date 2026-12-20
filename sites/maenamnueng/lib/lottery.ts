import { cacheLife } from "next/cache";
import type { Prizes } from "@/lib/content";
import { drawIdFromIsoDate } from "@/lib/draws";

const LATEST_URL = "https://www.glo.or.th/api/lottery/getLatestLottery";
const BY_DATE_URL = "https://www.glo.or.th/api/checking/getLotteryResult";
const PERIODS_URL = "https://www.glo.or.th/api/lottery/getPeriodsByYear";
const CHECK_URL = "https://www.glo.or.th/api/checking/getcheckLotteryResult";

type PrizeNumber = { round?: number; value?: string };
type PrizeGroup = { price?: string; number?: PrizeNumber[] };

type RawResponse = {
  status?: boolean;
  response?: {
    date?: string;
    pdf_url?: string;
    displayDate?: { date?: string; month?: string; year?: string };
    data?: Record<string, PrizeGroup>;
    n3?: Record<string, PrizeGroup>;
  };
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

function toDraw(raw: RawResponse): LotteryDraw | null {
  const nested = (raw.response as { result?: RawResponse["response"] } | undefined)?.result;
  const body = nested?.data ? nested : raw.response;
  const data = body?.data;
  const first = values(data?.first)[0];
  if (!body || !first) return null;
  const shown = body.displayDate;
  const day = shown?.date ?? "";
  const monthIndex = Number(shown?.month ?? "0");
  const year = Number(shown?.year ?? "0");
  const [isoYear, isoMonth, isoDay] = (body.date ?? "").split("-");
  const label =
    day && monthIndex && year
      ? `${Number(day)} ${thaiMonths[monthIndex] ?? ""} ${year + 543}`
      : isoYear && isoMonth && isoDay
        ? `${Number(isoDay)} ${thaiMonths[Number(isoMonth)] ?? ""} ${Number(isoYear) + 543}`
        : body.date ?? "";
  const n3 = body.n3;
  return {
    date: body.date ?? "",
    label,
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
  "use cache";
  cacheLife("minutes");
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        "User-Agent": "Mozilla/5.0",
      },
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

let latestInflight: Promise<LotteryDraw | null> | null = null;

export function getLatestLottery() {
  if (!latestInflight) {
    latestInflight = postLottery(LATEST_URL).finally(() => {
      latestInflight = null;
    });
  }
  return latestInflight;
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

export async function getRecentDrawPeriods(limit = 3): Promise<DrawPeriod[]> {
  const latest = await getLatestLottery();
  const year = latest?.date.slice(0, 4) ?? "2026";
  const periods = [...(await getDrawPeriods(year)), ...(await getDrawPeriods(String(Number(year) - 1)))]
    .sort((left, right) => right.date.localeCompare(left.date))
    .filter((period, index, list) => list.findIndex((item) => item.date === period.date) === index);
  return periods.slice(0, limit);
}

export async function getRecentDraws(limit = 6) {
  const latest = await getLatestLottery();
  const year = latest?.date.slice(0, 4) ?? "2026";
  const periods = (await getDrawPeriods(year)).sort((left, right) => right.date.localeCompare(left.date));
  const dates = periods.slice(0, limit).map((period) => period.date);
  if (dates.length === 0 && latest) return [latest];
  return getDrawsForDates(dates);
}

export function archivePathForDraw(date: string) {
  return `/archive/${drawIdFromIsoDate(date)}`;
}

export function thaiMonthLabel(month: string) {
  return thaiMonths[Number(month)] ?? "";
}

export async function getDrawsForDates(dates: string[]) {
  const found = await Promise.all(
    dates.map((iso) => {
      const [year, month, day] = iso.split("-");
      return year && month && day ? getLotteryByDate(day, month, year) : Promise.resolve(null);
    }),
  );
  return found.filter((draw): draw is LotteryDraw => Boolean(draw));
}

export type DrawPeriod = { date: string; label: string };
export type OfficialTicketResult = { number: string; won: boolean; rewards: string[] };

async function postJson(url: string, body: unknown) {
  "use cache";
  cacheLife("minutes");
  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      "User-Agent": "Mozilla/5.0",
    },
    body: JSON.stringify(body),
    cache: "no-store",
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) return null;
  return response.json();
}

export async function getNextDrawPeriod(afterDate?: string): Promise<DrawPeriod | null> {
  const latestDate = afterDate || (await getLatestLottery())?.date || "";
  const year = latestDate.slice(0, 4) || "2026";
  const periods = [...(await getDrawPeriods(year)), ...(await getDrawPeriods(String(Number(year) + 1)))].sort((left, right) =>
    left.date.localeCompare(right.date),
  );
  return periods.find((period) => !latestDate || period.date > latestDate) ?? null;
}

export async function getDrawPeriods(year: string): Promise<DrawPeriod[]> {
  const data = (await postJson(PERIODS_URL, { year: civilYear(year), type: "BLOCKED" })) as {
    response?: { result?: { date?: string }[] };
  } | null;
  const seen = new Set<string>();
  const periods: DrawPeriod[] = [];
  for (const item of data?.response?.result ?? []) {
    if (!item.date || seen.has(item.date)) continue;
    seen.add(item.date);
    const [civil, month, day] = item.date.split("-");
    const monthName = thaiMonths[Number(month)] ?? "";
    periods.push({
      date: item.date,
      label: `${Number(day)} ${monthName} ${Number(civil) + 543}`,
    });
  }
  return periods;
}

export async function checkOfficialTickets(periodDate: string, numbers: string[]): Promise<OfficialTicketResult[] | null> {
  "use cache";
  cacheLife("minutes");
  const tickets = [...new Set(numbers.map((value) => value.replace(/\D/g, "")).filter((value) => /^\d{6}$/.test(value)))].slice(0, 10);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(periodDate) || tickets.length === 0) return [];
  const data = (await postJson(CHECK_URL, {
    number: tickets.map((lottery_num) => ({ lottery_num })),
    period_date: periodDate,
  })) as {
    response?: { result?: { number?: string; statusType?: number; status_data?: { reward?: string }[] }[] };
  } | null;
  const result = data?.response?.result;
  if (!Array.isArray(result)) return null;
  return result.map((item) => ({
    number: String(item.number ?? ""),
    won: item.statusType === 1,
    rewards: (item.status_data ?? []).map((reward) => reward.reward ?? "").filter(Boolean),
  }));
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
