export type PrizeKey = "first" | "near1" | "second" | "third" | "fourth" | "fifth" | "last3f" | "last3b" | "last2";
export type N3Key = "straight3" | "shuffle3" | "straight2";
export type GroupStatus = "ok" | "missing" | "incomplete" | "malformed";

type Spec<K extends string> = { key: K; label: string; digits: number; count?: number };

// Official structure of each Government Lottery draw; a group that does not match is treated as incomplete.
export const prizeSpecs: Spec<PrizeKey>[] = [
  { key: "first", label: "รางวัลที่ 1", digits: 6, count: 1 },
  { key: "near1", label: "รางวัลข้างเคียงรางวัลที่ 1", digits: 6, count: 2 },
  { key: "second", label: "รางวัลที่ 2", digits: 6, count: 5 },
  { key: "third", label: "รางวัลที่ 3", digits: 6, count: 10 },
  { key: "fourth", label: "รางวัลที่ 4", digits: 6, count: 50 },
  { key: "fifth", label: "รางวัลที่ 5", digits: 6, count: 100 },
  { key: "last3f", label: "เลขหน้า 3 ตัว", digits: 3, count: 2 },
  { key: "last3b", label: "เลขท้าย 3 ตัว", digits: 3, count: 2 },
  { key: "last2", label: "เลขท้าย 2 ตัว", digits: 2, count: 1 },
];

// The number of shuffled three-digit combinations depends on repeated digits, so it has no fixed count.
export const n3Specs: Spec<N3Key>[] = [
  { key: "straight3", label: "สามตรง", digits: 3, count: 1 },
  { key: "shuffle3", label: "สามสลับหลัก", digits: 3 },
  { key: "straight2", label: "สองตรง", digits: 2, count: 1 },
];

export type PrizeGroup<K extends string = string> = {
  key: K;
  label: string;
  digits: number;
  numbers: string[];
  amount: number | null;
  status: GroupStatus;
};

export type OfficialDraw = {
  iso: string;
  label: string;
  pdfUrl: string | null;
  groups: Record<PrizeKey, PrizeGroup<PrizeKey>>;
  n3: PrizeGroup<N3Key>[];
  incomplete: PrizeGroup<PrizeKey>[];
};

type RawNumber = { round?: unknown; value?: unknown };
type RawGroup = { price?: unknown; number?: unknown };
export type RawBody = {
  date?: unknown;
  pdf_url?: unknown;
  displayDate?: { date?: unknown; month?: unknown; year?: unknown };
  data?: Record<string, RawGroup | undefined>;
  n3?: Record<string, RawGroup | undefined>;
};

export const thaiMonths = ["", "มกราคม", "กุมภาพันธ์", "มีนาคม", "เมษายน", "พฤษภาคม", "มิถุนายน", "กรกฎาคม", "สิงหาคม", "กันยายน", "ตุลาคม", "พฤศจิกายน", "ธันวาคม"];

export function toAsciiDigits(value: string) {
  return value.replace(/[๐-๙]/g, (digit) => String(digit.charCodeAt(0) - 0x0e50));
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function validDate(year: number, month: number, day: number) {
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day;
}

export function isoDate(year: number, month: number, day: number) {
  return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

export function thaiDateLabel(year: number, month: number, day: number) {
  return `${day} ${thaiMonths[month]} ${year + 543}`;
}

function parseIso(value: unknown) {
  const match = typeof value === "string" ? /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.trim()) : null;
  if (!match) return null;
  const [year, month, day] = [Number(match[1]), Number(match[2]), Number(match[3])];
  return validDate(year, month, day) ? { year, month, day } : null;
}

function parseAmount(value: unknown) {
  const text = typeof value === "string" ? value.trim() : typeof value === "number" ? String(value) : "";
  if (!/^\d+(\.\d+)?$/.test(text)) return null;
  const amount = Number(text);
  return Number.isFinite(amount) && amount > 0 ? amount : null;
}

function readGroup<K extends string>(spec: Spec<K>, raw: RawGroup | undefined): PrizeGroup<K> {
  const base = { key: spec.key, label: spec.label, digits: spec.digits, amount: isRecord(raw) ? parseAmount(raw.price) : null };
  if (!isRecord(raw) || !Array.isArray(raw.number)) return { ...base, numbers: [], status: "missing" };
  const pattern = new RegExp(`^\\d{${spec.digits}}$`);
  const values = (raw.number as RawNumber[]).map((item) => (isRecord(item) && typeof item.value === "string" ? item.value.trim() : ""));
  const numbers = values.filter((value) => pattern.test(value));
  if (numbers.length !== values.length) return { ...base, numbers, status: "malformed" };
  if (numbers.length === 0 || (spec.count !== undefined && numbers.length !== spec.count)) return { ...base, numbers, status: "incomplete" };
  return { ...base, numbers, status: "ok" };
}

export function safeHttpUrl(value: unknown) {
  if (typeof value !== "string") return null;
  try {
    const url = new URL(value.trim());
    return url.protocol === "https:" || url.protocol === "http:" ? url.toString() : null;
  } catch {
    return null;
  }
}

// Both GLO endpoints are accepted: the latest-draw endpoint returns `response`, the by-date endpoint `response.result`.
export function unwrapResponse(raw: unknown): { ok: boolean; body: unknown } {
  if (!isRecord(raw) || raw.status === false) return { ok: false, body: null };
  const response = raw.response;
  if (isRecord(response) && "result" in response) return { ok: true, body: response.result ?? null };
  return { ok: true, body: response ?? null };
}

export function parseOfficialDraw(body: unknown): OfficialDraw | null {
  if (!isRecord(body)) return null;
  const raw = body as RawBody;
  const date = parseIso(raw.date);
  const data = isRecord(raw.data) ? raw.data : {};
  const groups = Object.fromEntries(prizeSpecs.map((spec) => [spec.key, readGroup(spec, data[spec.key])])) as Record<PrizeKey, PrizeGroup<PrizeKey>>;
  if (!date || groups.first.status !== "ok") return null;
  const rawN3 = isRecord(raw.n3) ? raw.n3 : {};
  return {
    iso: isoDate(date.year, date.month, date.day),
    label: thaiDateLabel(date.year, date.month, date.day),
    pdfUrl: safeHttpUrl(raw.pdf_url),
    groups,
    n3: n3Specs.map((spec) => readGroup(spec, rawN3[spec.key])).filter((group) => group.status !== "missing"),
    incomplete: prizeSpecs.map((spec) => groups[spec.key]).filter((group) => group.status !== "ok"),
  };
}

export type DrawQuery =
  | { kind: "latest" }
  | { kind: "date"; day: number; month: number; year: number; iso: string; label: string }
  | { kind: "invalid"; reason: "incomplete" | "format" | "impossible"; input: { d: string; m: string; y: string } };

export function parseDrawQuery(query: { d?: string; m?: string; y?: string }): DrawQuery {
  const input = { d: toAsciiDigits(query.d ?? "").trim(), m: toAsciiDigits(query.m ?? "").trim(), y: toAsciiDigits(query.y ?? "").trim() };
  const given = [input.d, input.m, input.y].filter(Boolean).length;
  if (given === 0) return { kind: "latest" };
  if (given < 3) return { kind: "invalid", reason: "incomplete", input };
  if (!/^\d{1,2}$/.test(input.d) || !/^\d{1,2}$/.test(input.m) || !/^\d{4}$/.test(input.y)) return { kind: "invalid", reason: "format", input };
  const day = Number(input.d);
  const month = Number(input.m);
  const typedYear = Number(input.y);
  const year = typedYear > 2400 ? typedYear - 543 : typedYear;
  if (year < 1900 || year > 2200 || !validDate(year, month, day)) return { kind: "invalid", reason: "impossible", input };
  return { kind: "date", day, month, year, iso: isoDate(year, month, day), label: thaiDateLabel(year, month, day) };
}

export type TicketInput = { kind: "empty" } | { kind: "invalid"; reason: "characters" | "short" | "long"; length: number } | { kind: "valid"; number: string };

export function parseTicketInput(raw: string | undefined): TicketInput {
  const value = toAsciiDigits(raw ?? "").trim();
  if (!value) return { kind: "empty" };
  if (!/^\d+$/.test(value)) return { kind: "invalid", reason: "characters", length: value.length };
  if (value.length < 6) return { kind: "invalid", reason: "short", length: value.length };
  if (value.length > 6) return { kind: "invalid", reason: "long", length: value.length };
  return { kind: "valid", number: value };
}

export type TicketHit = { key: PrizeKey; label: string; matched: string; amount: number | null };

export type TicketOutcome =
  | { kind: "empty" }
  | { kind: "invalid"; reason: "characters" | "short" | "long"; length: number }
  | { kind: "unavailable"; number: string }
  | { kind: "win"; number: string; hits: TicketHit[]; incomplete: string[] }
  | { kind: "no-prize"; number: string }
  | { kind: "unconfirmed"; number: string; incomplete: string[] };

function portion(key: PrizeKey, number: string) {
  if (key === "last3f") return number.slice(0, 3);
  if (key === "last3b") return number.slice(3);
  if (key === "last2") return number.slice(4);
  return number;
}

// A number found in an official list is a confirmed hit even if that list is incomplete;
// "no prize" is only stated when every prize category is complete.
export function evaluateTicket(raw: string | undefined, draw: OfficialDraw | null): TicketOutcome {
  const input = parseTicketInput(raw);
  if (input.kind !== "valid") return input;
  if (!draw) return { kind: "unavailable", number: input.number };
  const hits = prizeSpecs.flatMap((spec) => {
    const group = draw.groups[spec.key];
    const matched = portion(spec.key, input.number);
    return group.numbers.includes(matched) ? [{ key: spec.key, label: spec.label, matched, amount: group.amount }] : [];
  });
  const incomplete = draw.incomplete.map((group) => group.label);
  if (hits.length) return { kind: "win", number: input.number, hits, incomplete };
  if (incomplete.length) return { kind: "unconfirmed", number: input.number, incomplete };
  return { kind: "no-prize", number: input.number };
}

export function formatBaht(amount: number) {
  return `${new Intl.NumberFormat("th-TH", { maximumFractionDigits: 2 }).format(amount)} บาท`;
}
