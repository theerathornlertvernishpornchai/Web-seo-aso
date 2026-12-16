import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { randomBytes, timingSafeEqual } from "node:crypto";

export type AppConfigMode = "disclaimer" | "webview";

export interface AppConfig {
  status: "active";
  mode: AppConfigMode;
  version: string;
  disclaimer: {
    enabled: boolean;
    title: string;
    message: string;
    buttonText: string;
    sourceUrl: string;
    privacyUrl: string;
    termsUrl: string;
  };
  webview: {
    url: string;
    allowedDomains: string[];
    fallbackToHome: boolean;
  };
  updatedAt: string;
  updatedBy: string;
}

export interface AuditEntry {
  id: number;
  mode: AppConfigMode;
  version: string;
  summary: string;
  updatedBy: string;
  updatedAt: string;
}

interface StoreFile {
  config: AppConfig;
  history: AuditEntry[];
}

const STORE_PATH = resolve(process.cwd(), "data/app-config-store.json");
const ADMIN_USERNAME = process.env.ADMIN_USERNAME || "admin";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "1212312121";

const DEFAULT_CONFIG: AppConfig = {
  status: "active",
  mode: "disclaimer",
  version: "1.0.0",
  disclaimer: {
    enabled: true,
    title: "ข้อชี้แจงสำคัญก่อนเข้าใช้งาน",
    message:
      "แอปพลิเคชัน เจ๊นุ๊กบารมี (Jenukbarami — Amethyst Fortune) พัฒนาขึ้นโดยผู้พัฒนาอิสระ ไม่ใช่แอปพลิเคชันอย่างเป็นทางการของสำนักงานสลากกินแบ่งรัฐบาล และไม่ได้เป็นตัวแทนหรือได้รับการรับรองจากหน่วยงานรัฐบาล\n\nข้อมูลผลสลากกินแบ่งรัฐบาลอ้างอิงจาก Open API ของสำนักงานสลากกินแบ่งรัฐบาล (www.glo.or.th) กรุณาตรวจสอบผลรางวัลกับประกาศทางการอีกครั้งก่อนดำเนินการขึ้นเงินรางวัล\n\nกิจกรรม Amethyst Oracle, Mystic Cards, ปฏิทินสีมงคล และมินิเกม Crystal Match จัดทำขึ้นเพื่อความบันเทิงเท่านั้น ไม่มีระบบซื้อขายสลาก ไม่มีการเดิมพัน และไม่สามารถทำนายหรือรับประกันผลสลากใด ๆ ได้",
    buttonText: "รับทราบและเข้าใช้งาน",
    sourceUrl: "https://www.glo.or.th",
    privacyUrl: "/app/privacy",
    termsUrl: "/app/about",
  },
  webview: {
    url: "https://www.glo.or.th",
    allowedDomains: ["*"],
    fallbackToHome: true,
  },
  updatedAt: "2026-12-15T09:00:00Z",
  updatedBy: "system",
};

// Keep sessions across HMR reloads in dev mode
const globalForSessions = globalThis as unknown as {
  __jenukAdminSessions?: Map<string, { username: string; expiresAt: number }>;
};
const sessions =
  globalForSessions.__jenukAdminSessions ??
  (globalForSessions.__jenukAdminSessions = new Map<
    string,
    { username: string; expiresAt: number }
  >());

export const CORS_HEADERS: Record<string, string> = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Accept, Authorization",
};

function readStore(): StoreFile {
  try {
    if (existsSync(STORE_PATH)) {
      const parsed = JSON.parse(readFileSync(STORE_PATH, "utf-8")) as StoreFile;
      if (parsed?.config) return parsed;
    }
  } catch {
    // fallback to default
  }
  return {
    config: structuredClone(DEFAULT_CONFIG),
    history: [
      {
        id: 1,
        mode: "disclaimer",
        version: DEFAULT_CONFIG.version,
        summary: "ค่าเริ่มต้นระบบ (Version 1 — Disclaimer)",
        updatedBy: "system",
        updatedAt: DEFAULT_CONFIG.updatedAt,
      },
    ],
  };
}

function writeStore(store: StoreFile): void {
  mkdirSync(dirname(STORE_PATH), { recursive: true });
  writeFileSync(STORE_PATH, JSON.stringify(store, null, 2), "utf-8");
}

function safeEq(a: string, b: string): boolean {
  const ba = Buffer.from(a);
  const bb = Buffer.from(b);
  if (ba.length !== bb.length) return false;
  return timingSafeEqual(ba, bb);
}

export function loginAdmin(
  username: string,
  password: string,
): { token: string; username: string } | null {
  if (!safeEq(username.trim(), ADMIN_USERNAME) || !safeEq(password, ADMIN_PASSWORD)) {
    return null;
  }
  const token = randomBytes(24).toString("hex");
  sessions.set(token, {
    username: ADMIN_USERNAME,
    expiresAt: Date.now() + 12 * 60 * 60 * 1000,
  });
  return { token, username: ADMIN_USERNAME };
}

export function verifyAdmin(authHeader: string | null): { username: string } | null {
  if (!authHeader?.startsWith("Bearer ")) return null;
  const token = authHeader.slice(7).trim();
  const s = sessions.get(token);
  if (!s) return null;
  if (Date.now() > s.expiresAt) {
    sessions.delete(token);
    return null;
  }
  return { username: s.username };
}

export function getAppConfig(): AppConfig {
  return readStore().config;
}

export function getAuditHistory(): AuditEntry[] {
  return readStore().history.slice(0, 20);
}

export function updateAppConfig(
  input: Partial<AppConfig>,
  editor: string,
  summary?: string,
): { ok: true; config: AppConfig; history: AuditEntry[] } | { ok: false; error: string } {
  const mode = input.mode;
  if (mode !== "disclaimer" && mode !== "webview") {
    return { ok: false, error: "Invalid mode" };
  }
  if (mode === "webview") {
    const rawUrl = input.webview?.url || "";
    try {
      const u = new URL(rawUrl);
      const isLocal = u.hostname === "localhost" || u.hostname === "127.0.0.1";
      if (u.protocol !== "https:" && !(isLocal && u.protocol === "http:")) {
        return { ok: false, error: "WebView Mode รองรับเฉพาะ URL แบบ HTTPS เท่านั้น" };
      }
      const allow = (input.webview?.allowedDomains || ["*"])
        .map((d) => d.trim().toLowerCase())
        .filter(Boolean);
      if (allow.length > 0 && !allow.includes("*")) {
        const host = u.hostname.toLowerCase();
        if (!allow.some((d) => host === d || host.endsWith(`.${d}`))) {
          return { ok: false, error: `โดเมน "${host}" ไม่อยู่ใน Domain Allowlist` };
        }
      }
    } catch {
      return { ok: false, error: "รูปแบบ Website URL ไม่ถูกต้อง" };
    }
  }

  const store = readStore();
  const nowIso = new Date().toISOString();
  const next: AppConfig = {
    status: "active",
    mode,
    version: (input.version || store.config.version || "1.0.0").trim(),
    disclaimer: {
      enabled: input.disclaimer?.enabled ?? store.config.disclaimer.enabled,
      title: (input.disclaimer?.title || store.config.disclaimer.title).trim(),
      message: (input.disclaimer?.message || store.config.disclaimer.message).trim(),
      buttonText: (input.disclaimer?.buttonText || store.config.disclaimer.buttonText).trim(),
      sourceUrl: (input.disclaimer?.sourceUrl || store.config.disclaimer.sourceUrl).trim(),
      privacyUrl: (input.disclaimer?.privacyUrl || store.config.disclaimer.privacyUrl).trim(),
      termsUrl: (input.disclaimer?.termsUrl || store.config.disclaimer.termsUrl).trim(),
    },
    webview: {
      url: (input.webview?.url || store.config.webview.url).trim(),
      allowedDomains: input.webview?.allowedDomains?.length ? input.webview.allowedDomains : ["*"],
      fallbackToHome: input.webview?.fallbackToHome !== false,
    },
    updatedAt: nowIso,
    updatedBy: editor,
  };

  const entry: AuditEntry = {
    id: (store.history[0]?.id || 0) + 1,
    mode: next.mode,
    version: next.version,
    summary:
      summary?.trim() ||
      (next.mode === "webview"
        ? `สลับเป็น Version 2 — WebView (${next.webview.url})`
        : `บันทึก Version 1 — Disclaimer (v${next.version})`),
    updatedBy: editor,
    updatedAt: nowIso,
  };

  store.config = next;
  store.history = [entry, ...store.history].slice(0, 30);
  writeStore(store);

  return { ok: true, config: next, history: store.history };
}
