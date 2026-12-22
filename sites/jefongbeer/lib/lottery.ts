import { connection } from "next/server";
import { cache } from "react";
import { type OfficialDraw, parseOfficialDraw, unwrapResponse } from "@/lib/lottery-results";

type Prizes = {
  first: string;
  adjacent: [string, string];
  front3: [string, string];
  back3: [string, string];
  back2: string;
  n3?: { straight: string; shuffle: string[]; pair: string; special?: string };
};

const GLO_ORIGIN = "https://www.glo.or.th";
const LATEST_PATH = "/api/lottery/getLatestLottery";
const BY_DATE_PATH = "/api/checking/getLotteryResult";
const PERIODS_PATH = "/api/lottery/getPeriodsByYear";
const TIMEOUT_MS = 8000;

export type LotteryDraw = {
  date: string;
  label: string;
  pdfUrl?: string;
  prizes: Prizes;
  groups: Record<string, string[]>;
};

export type LotteryErrorReason = "timeout" | "http" | "network" | "malformed" | "mismatch";

export type LotteryState =
  | { status: "ok"; draw: OfficialDraw }
  | { status: "not-found" }
  | { status: "error"; reason: LotteryErrorReason };

// Local test services only: the override is ignored unless it points at this machine.
function apiUrl(path: string) {
  const override = process.env.LOTTERY_API_LOCAL_TEST_BASE_URL;
  const origin = override && /^http:\/\/(127\.0\.0\.1|localhost)(:\d+)?$/.test(override) ? override : GLO_ORIGIN;
  return `${origin}${path}`;
}

async function postLottery(path: string, body?: unknown): Promise<LotteryState> {
  await connection();
  let raw: unknown;
  try {
    const response = await fetch(apiUrl(path), {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: body ? JSON.stringify(body) : undefined,
      cache: "no-store",
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!response.ok) return { status: "error", reason: "http" };
    try {
      raw = await response.json();
    } catch (error) {
      return { status: "error", reason: error instanceof Error && error.name === "TimeoutError" ? "timeout" : "malformed" };
    }
  } catch (error) {
    return { status: "error", reason: error instanceof Error && error.name === "TimeoutError" ? "timeout" : "network" };
  }
  const { ok, body: result } = unwrapResponse(raw);
  if (!ok) return { status: "error", reason: "http" };
  if (result === null) return { status: "not-found" };
  const draw = parseOfficialDraw(result);
  return draw ? { status: "ok", draw } : { status: "error", reason: "malformed" };
}

export const getLatestResult = cache((): Promise<LotteryState> => postLottery(LATEST_PATH));

// Never shows another draw under the requested date: a response for a different date is rejected.
export const getResultByDate = cache(async (year: number, month: number, day: number): Promise<LotteryState> => {
  const state = await postLottery(BY_DATE_PATH, {
    date: String(day).padStart(2, "0"),
    month: String(month).padStart(2, "0"),
    year: String(year),
  });
  const requested = `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
  return state.status === "ok" && state.draw.iso !== requested ? { status: "error", reason: "mismatch" } : state;
});

function first(list: string[]) {
  return list[0] ?? "—";
}

function pair(list: string[]): [string, string] {
  return [list[0] ?? "—", list[1] ?? "—"];
}

function toLotteryDraw(draw: OfficialDraw): LotteryDraw {
  const { groups } = draw;
  const n3 = Object.fromEntries(draw.n3.map((group) => [group.key, group.numbers]));
  return {
    date: draw.iso,
    label: draw.label,
    pdfUrl: draw.pdfUrl ?? undefined,
    prizes: {
      first: groups.first.numbers[0],
      adjacent: pair(groups.near1.numbers),
      front3: pair(groups.last3f.numbers),
      back3: pair(groups.last3b.numbers),
      back2: first(groups.last2.numbers),
      n3: n3.straight3 ? { straight: first(n3.straight3), shuffle: n3.shuffle3 ?? [], pair: first(n3.straight2 ?? []) } : undefined,
    },
    groups: {
      ...Object.fromEntries(Object.entries(groups).map(([key, group]) => [key, group.numbers])),
      straight3: n3.straight3 ?? [],
      shuffle3: n3.shuffle3 ?? [],
      straight2: n3.straight2 ?? [],
    },
  };
}

export async function getLatestLottery() {
  const state = await getLatestResult();
  return state.status === "ok" ? toLotteryDraw(state.draw) : null;
}

export function civilYear(year: string) {
  const value = Number(year);
  if (!Number.isFinite(value)) return year;
  return value > 2400 ? String(value - 543) : String(value);
}

export async function getLotteryByDate(day: string, month: string, year: string) {
  const state = await getResultByDate(Number(civilYear(year)), Number(month), Number(day));
  return state.status === "ok" ? toLotteryDraw(state.draw) : null;
}

export type DrawPeriod = { date: string; label: string };

const thaiMonths = ["", "มกราคม", "กุมภาพันธ์", "มีนาคม", "เมษายน", "พฤษภาคม", "มิถุนายน", "กรกฎาคม", "สิงหาคม", "กันยายน", "ตุลาคม", "พฤศจิกายน", "ธันวาคม"];

export async function getDrawPeriods(year: string): Promise<DrawPeriod[]> {
  await connection();
  try {
    const response = await fetch(apiUrl(PERIODS_PATH), {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ year: civilYear(year), type: "BLOCKED" }),
      cache: "no-store",
      signal: AbortSignal.timeout(TIMEOUT_MS),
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
