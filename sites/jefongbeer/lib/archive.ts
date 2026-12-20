import { getResultByDate, type LotteryState } from "@/lib/lottery";
import { thaiDateLabel, thaiMonths } from "@/lib/lottery-results";

// The announced draws /archive lists, newest first. Each one is fetched from GLO on request; nothing here is a result.
export const archiveDates = ["2026-12-17", "2026-12-01", "2026-11-16", "2026-11-01", "2026-10-16", "2026-10-01"] as const;

export type ArchiveDraw = { iso: string; year: number; month: number; day: number; label: string; monthKey: string };
export type ArchiveEntry = ArchiveDraw & { state: LotteryState };
export type ArchiveFilters = { month: string | null; draw: string | null; invalid: ("month" | "draw")[] };
export type Option = { value: string; label: string };

function toDraw(iso: string): ArchiveDraw {
  const [year, month, day] = iso.split("-").map(Number);
  return { iso, year, month, day, label: thaiDateLabel(year, month, day), monthKey: iso.slice(0, 7) };
}

export const archiveDraws: ArchiveDraw[] = archiveDates.map(toDraw);

export function monthLabel(monthKey: string) {
  const [year, month] = monthKey.split("-").map(Number);
  return `${thaiMonths[month]} ${year + 543}`;
}

export const archiveYears = [...new Set(archiveDraws.map((draw) => draw.year))];
export const monthOptions: Option[] = [...new Set(archiveDraws.map((draw) => draw.monthKey))].map((key) => ({ value: key, label: monthLabel(key) }));
export const drawOptions: Option[] = archiveDraws.map((draw) => ({ value: draw.iso, label: draw.label }));

function one(value: string | string[] | undefined) {
  const text = Array.isArray(value) ? value[0] : value;
  return text?.trim() ? text.trim() : null;
}

// Only values that exist in the list are accepted; anything else is reported instead of silently widening the result.
export function parseArchiveFilters(query: { month?: string | string[]; draw?: string | string[] }): ArchiveFilters {
  const month = one(query.month);
  const draw = one(query.draw);
  const invalid: ArchiveFilters["invalid"] = [];
  if (month && !monthOptions.some((option) => option.value === month)) invalid.push("month");
  if (draw && !drawOptions.some((option) => option.value === draw)) invalid.push("draw");
  return { month, draw, invalid };
}

export function matchArchive(filters: ArchiveFilters) {
  return archiveDraws.filter((draw) => (!filters.month || draw.monthKey === filters.month) && (!filters.draw || draw.iso === filters.draw));
}

export function archiveQuery(filters: { month?: string | null; draw?: string | null }) {
  const params = new URLSearchParams();
  if (filters.month) params.set("month", filters.month);
  if (filters.draw) params.set("draw", filters.draw);
  const query = params.toString();
  return `/archive${query ? `?${query}` : ""}`;
}

export function resultsHref(draw: ArchiveDraw) {
  return `/results?d=${draw.iso.slice(8)}&m=${draw.iso.slice(5, 7)}&y=${draw.iso.slice(0, 4)}`;
}

export async function getArchiveEntries(): Promise<ArchiveEntry[]> {
  return Promise.all(archiveDraws.map(async (draw) => ({ ...draw, state: await getResultByDate(draw.year, draw.month, draw.day) })));
}

export function newestLoaded(entries: ArchiveEntry[]) {
  return entries.find((entry) => entry.state.status === "ok") ?? null;
}
