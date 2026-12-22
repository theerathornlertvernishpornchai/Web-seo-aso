"use client";

import Image from "next/image";
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Globe,
  History,
  KeyRound,
  LogOut,
  RefreshCw,
  Save,
  Shield,
  ShieldAlert,
} from "lucide-react";
import { useCallback, useEffect, useState, type FormEvent } from "react";
import type { AppConfig, AppConfigMode, AuditEntry } from "@/lib/appConfigStore";
import { amethystConfig } from "@/lib/amethyst-config";

const TOKEN_STORAGE_KEY = "jenukbarami_admin_token";
const USER_STORAGE_KEY = "jenukbarami_admin_user";

function formatDateTime(iso: string): string {
  try {
    return new Date(iso).toLocaleString("th-TH", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  } catch {
    return iso;
  }
}

function bumpMinorVersion(ver: string): string {
  const parts = ver.split(".").map((n) => Number(n));
  if (parts.length === 3 && parts.every((n) => Number.isFinite(n))) {
    return `${parts[0]}.${parts[1] + 1}.0`;
  }
  return "1.1.0";
}

function validateWebviewUrlClient(
  rawUrl: string,
  allowedDomainsRaw: string,
): { valid: boolean; reason?: string } {
  const trimmed = rawUrl.trim();
  if (!trimmed) return { valid: false, reason: "กรุณาระบุ Website URL ที่ต้องการเปิด" };
  try {
    const u = new URL(trimmed);
    const host = u.hostname.toLowerCase();
    const isLocal = host === "localhost" || host === "127.0.0.1";
    if (u.protocol !== "https:" && !(isLocal && u.protocol === "http:")) {
      return { valid: false, reason: "WebView Mode รองรับเฉพาะ URL แบบ HTTPS เท่านั้น" };
    }
    const allow = allowedDomainsRaw
      .split(",")
      .map((s) =>
        s
          .trim()
          .toLowerCase()
          .replace(/^https?:\/\//, "")
          .replace(/\/.*$/, "")
          .replace(/:\d+$/, ""),
      )
      .filter(Boolean);
    if (allow.length > 0 && !allow.includes("*")) {
      if (!allow.some((d) => host === d || host.endsWith(`.${d}`))) {
        return { valid: false, reason: `โดเมน "${host}" ไม่อยู่ใน Domain Allowlist` };
      }
    }
    return { valid: true };
  } catch {
    return { valid: false, reason: "รูปแบบ URL ไม่ถูกต้อง (ต้องขึ้นต้นด้วย https://)" };
  }
}

export function AdminConsoleClient() {
  const [token, setToken] = useState<string | null>(null);
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("");
  const [adminUser, setAdminUser] = useState<string>("");
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loggingIn, setLoggingIn] = useState(false);

  const [config, setConfig] = useState<AppConfig | null>(null);
  const [history, setHistory] = useState<AuditEntry[]>([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  // Editable form fields
  const [mode, setMode] = useState<AppConfigMode>("disclaimer");
  const [version, setVersion] = useState("1.0.0");
  const [summary, setSummary] = useState("");
  const [disclaimerEnabled, setDisclaimerEnabled] = useState(true);
  const [disclaimerTitle, setDisclaimerTitle] = useState("");
  const [disclaimerMessage, setDisclaimerMessage] = useState("");
  const [disclaimerButtonText, setDisclaimerButtonText] = useState("");
  const [disclaimerSourceUrl, setDisclaimerSourceUrl] = useState("");
  const [disclaimerPrivacyUrl, setDisclaimerPrivacyUrl] = useState("");
  const [disclaimerTermsUrl, setDisclaimerTermsUrl] = useState("");
  const [webviewUrl, setWebviewUrl] = useState("");
  const [allowedDomainsText, setAllowedDomainsText] = useState("*");
  const [fallbackToHome, setFallbackToHome] = useState(true);

  const hydrateForm = useCallback((cfg: AppConfig) => {
    setConfig(cfg);
    setMode(cfg.mode);
    setVersion(cfg.version);
    setDisclaimerEnabled(cfg.disclaimer.enabled);
    setDisclaimerTitle(cfg.disclaimer.title);
    setDisclaimerMessage(cfg.disclaimer.message);
    setDisclaimerButtonText(cfg.disclaimer.buttonText);
    setDisclaimerSourceUrl(cfg.disclaimer.sourceUrl);
    setDisclaimerPrivacyUrl(cfg.disclaimer.privacyUrl);
    setDisclaimerTermsUrl(cfg.disclaimer.termsUrl);
    setWebviewUrl(cfg.webview.url);
    setAllowedDomainsText((cfg.webview.allowedDomains || ["*"]).join(", "));
    setFallbackToHome(cfg.webview.fallbackToHome !== false);
  }, []);

  const loadDashboardData = useCallback(
    async (activeToken: string) => {
      setLoading(true);
      try {
        const [cfgRes, histRes] = await Promise.all([
          fetch("/api/v1/app-config", { cache: "no-store" }),
          fetch("/api/v1/admin/app-config/history", {
            cache: "no-store",
            headers: { Authorization: `Bearer ${activeToken}` },
          }),
        ]);

        if (histRes.status === 401) {
          sessionStorage.removeItem(TOKEN_STORAGE_KEY);
          sessionStorage.removeItem(USER_STORAGE_KEY);
          setToken(null);
          setLoginError("เซสชันหมดอายุ กรุณาเข้าสู่ระบบใหม่");
          return;
        }

        if (cfgRes.ok) {
          const cfgData = (await cfgRes.json()) as AppConfig;
          hydrateForm(cfgData);
        }
        if (histRes.ok) {
          const histData = (await histRes.json()) as { history: AuditEntry[] };
          setHistory(histData.history || []);
        }
      } catch {
        setFeedback({ type: "err", text: "ไม่สามารถโหลดข้อมูลจากเซิร์ฟเวอร์ได้" });
      } finally {
        setLoading(false);
      }
    },
    [hydrateForm],
  );

  useEffect(() => {
    const savedToken = sessionStorage.getItem(TOKEN_STORAGE_KEY);
    const savedUser = sessionStorage.getItem(USER_STORAGE_KEY) || "admin";
    if (savedToken) {
      setToken(savedToken);
      setAdminUser(savedUser);
      void loadDashboardData(savedToken);
    }
  }, [loadDashboardData]);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    setLoggingIn(true);
    try {
      const res = await fetch("/api/v1/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = (await res.json()) as { token?: string; username?: string; error?: string };
      if (!res.ok || !data.token) {
        setLoginError(data.error || "เข้าสู่ระบบไม่สำเร็จ");
        return;
      }
      sessionStorage.setItem(TOKEN_STORAGE_KEY, data.token);
      sessionStorage.setItem(USER_STORAGE_KEY, data.username || username);
      setToken(data.token);
      setAdminUser(data.username || username);
      setPassword("");
      await loadDashboardData(data.token);
    } catch {
      setLoginError("เกิดข้อผิดพลาดในการเชื่อมต่อเซิร์ฟเวอร์");
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem(TOKEN_STORAGE_KEY);
    sessionStorage.removeItem(USER_STORAGE_KEY);
    setToken(null);
    setAdminUser("");
    setFeedback(null);
  };

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    if (!token) return;
    setSaving(true);
    setFeedback(null);

    const parsedDomains = allowedDomainsText
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    try {
      const res = await fetch("/api/v1/admin/app-config", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          summary: summary.trim() || undefined,
          config: {
            mode,
            version: version.trim() || "1.0.0",
            disclaimer: {
              enabled: disclaimerEnabled,
              title: disclaimerTitle,
              message: disclaimerMessage,
              buttonText: disclaimerButtonText,
              sourceUrl: disclaimerSourceUrl,
              privacyUrl: disclaimerPrivacyUrl,
              termsUrl: disclaimerTermsUrl,
            },
            webview: {
              url: webviewUrl,
              allowedDomains: parsedDomains.length ? parsedDomains : ["*"],
              fallbackToHome,
            },
          },
        }),
      });

      const data = (await res.json()) as {
        config?: AppConfig;
        history?: AuditEntry[];
        error?: string;
      };

      if (res.status === 401) {
        handleLogout();
        setLoginError("เซสชันหมดอายุ กรุณาเข้าสู่ระบบใหม่");
        return;
      }

      if (!res.ok || !data.config) {
        setFeedback({ type: "err", text: data.error || "บันทึกการตั้งค่าไม่สำเร็จ" });
        return;
      }

      hydrateForm(data.config);
      if (data.history) setHistory(data.history);
      setSummary("");
      setFeedback({ type: "ok", text: "บันทึกการตั้งค่า App Config เรียบร้อยแล้ว" });
    } catch {
      setFeedback({ type: "err", text: "ไม่สามารถเชื่อมต่อ API เพื่อบันทึกข้อมูลได้" });
    } finally {
      setSaving(false);
    }
  };

  /* -------------------- LOGIN VIEW -------------------- */
  if (!token) {
    return (
      <div className="flex min-h-[72vh] items-center justify-center px-4 py-16">
        <div className="af-crystal-panel af-crystal-panel--gold w-full max-w-md rounded-3xl p-7 sm:p-9">
          <div className="flex flex-col items-center text-center">
            <div className="h-16 w-16 overflow-hidden rounded-full border border-[#E8C77B]/60 bg-[#291844] shadow-[0_0_24px_rgba(168,85,247,0.45)]">
              <Image
                src={amethystConfig.assets.brandEmblem}
                alt={amethystConfig.appNameTh}
                width={64}
                height={64}
                className="h-full w-full object-cover"
              />
            </div>
            <p className="af-font-accent mt-4 text-[11px] tracking-[0.24em] text-[#E8C77B] uppercase">
              AMETHYST ADMIN CONSOLE
            </p>
            <h1 className="af-font-display mt-1 text-3xl font-bold text-[#F5F0FF]">
              เข้าสู่ระบบผู้ดูแล {amethystConfig.appNameTh}
            </h1>
            <p className="mt-2 text-xs text-[#ADA0C5]">
              จัดการ App Config, Disclaimer, WebView และดูประวัติการแก้ไข
            </p>
          </div>

          <form onSubmit={handleLogin} className="mt-7 space-y-4">
            <div>
              <label htmlFor="admin-user" className="block text-xs font-semibold text-[#D8B4FE]">
                ชื่อผู้ใช้ (Username)
              </label>
              <input
                id="admin-user"
                type="text"
                required
                autoComplete="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[#A855F7]/35 bg-[#10091F] px-4 py-3 text-sm text-[#F5F0FF] outline-none focus:border-[#E8C77B]"
              />
            </div>

            <div>
              <label htmlFor="admin-pass" className="block text-xs font-semibold text-[#D8B4FE]">
                รหัสผ่าน (Password)
              </label>
              <input
                id="admin-pass"
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="กรอกรหัสผ่านผู้ดูแลระบบ"
                className="mt-1.5 w-full rounded-xl border border-[#A855F7]/35 bg-[#10091F] px-4 py-3 text-sm text-[#F5F0FF] outline-none focus:border-[#E8C77B]"
              />
            </div>

            {loginError && (
              <div className="rounded-xl border border-red-400/40 bg-red-950/50 px-4 py-3 text-xs text-red-200">
                {loginError}
              </div>
            )}

            <button
              type="submit"
              disabled={loggingIn}
              className="af-btn-primary w-full py-3 text-sm disabled:opacity-60"
            >
              <KeyRound className="h-4 w-4 text-[#E8C77B]" />
              <span>{loggingIn ? "กำลังตรวจสอบสิทธิ์..." : "เข้าสู่ระบบ Admin"}</span>
            </button>
          </form>
        </div>
      </div>
    );
  }

  /* -------------------- DASHBOARD VIEW -------------------- */
  return (
    <div className="py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header Bar */}
        <div className="af-crystal-panel af-crystal-panel--gold flex flex-col justify-between gap-4 rounded-3xl p-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 overflow-hidden rounded-full border border-[#E8C77B]/60 bg-[#291844]">
              <Image
                src={amethystConfig.assets.brandEmblem}
                alt={amethystConfig.appNameTh}
                width={48}
                height={48}
                className="h-full w-full object-cover"
              />
            </div>
            <div>
              <p className="af-font-accent text-[10px] tracking-[0.22em] text-[#E8C77B] uppercase">
                JENUKBARAMI APP CONFIG ADMIN
              </p>
              <h1 className="af-font-display text-2xl font-bold text-[#F5F0FF] sm:text-3xl">
                แผงควบคุมแอป {amethystConfig.appNameTh}
              </h1>
              <p className="mt-0.5 text-xs text-[#ADA0C5]">
                ผู้ใช้งาน: <strong className="text-[#E8C77B]">{adminUser}</strong> • อัปเดตล่าสุด:{" "}
                {config ? formatDateTime(config.updatedAt) : "-"}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => void loadDashboardData(token)}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#A855F7]/40 bg-[#1C1035] px-4 py-2 text-xs font-semibold text-[#D8B4FE] transition hover:border-[#E8C77B]"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
              <span>รีเฟรช</span>
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-full border border-red-400/40 bg-red-950/40 px-4 py-2 text-xs font-semibold text-red-200 transition hover:bg-red-900/50"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>ออกจากระบบ</span>
            </button>
          </div>
        </div>

        {/* Public API Endpoint Quick Links */}
        <div className="mt-5 flex flex-wrap items-center gap-3 text-xs text-[#ADA0C5]">
          <span className="font-semibold text-[#E8C77B]">API Endpoints:</span>
          <a
            href="/api/v1/app-config"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-full border border-[#A855F7]/30 bg-[#1C1035]/80 px-3 py-1 text-[#D8B4FE] hover:border-[#E8C77B]"
          >
            <code>GET /api/v1/app-config</code>
            <ExternalLink className="h-3 w-3" />
          </a>
          <a
            href="/api/v1/disclaimer"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-full border border-[#A855F7]/30 bg-[#1C1035]/80 px-3 py-1 text-[#D8B4FE] hover:border-[#E8C77B]"
          >
            <code>GET /api/v1/disclaimer</code>
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>

        {feedback && (
          <div
            className={`mt-5 flex items-center gap-2.5 rounded-2xl border px-5 py-3.5 text-sm ${
              feedback.type === "ok"
                ? "border-emerald-400/45 bg-emerald-950/50 text-emerald-200"
                : "border-red-400/45 bg-red-950/50 text-red-200"
            }`}
          >
            {feedback.type === "ok" ? (
              <CheckCircle2 className="h-4 w-4 shrink-0" />
            ) : (
              <ShieldAlert className="h-4 w-4 shrink-0" />
            )}
            <span>{feedback.text}</span>
          </div>
        )}

        {/* Main Grid: Editor + History */}
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          {/* Config Editor Form */}
          <form onSubmit={handleSave} className="space-y-6 lg:col-span-8">
            {/* Mode Selector */}
            <div className="af-crystal-panel rounded-3xl p-6">
              <h2 className="text-lg font-bold text-[#E8C77B]">เลือกโหมดการทำงาน (App Mode)</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setMode("disclaimer")}
                  className={`flex items-start gap-3 rounded-2xl border p-4 text-left transition ${
                    mode === "disclaimer"
                      ? "border-[#E8C77B] bg-[#291844] shadow-[0_0_24px_rgba(232,199,123,0.2)]"
                      : "border-[#A855F7]/25 bg-[#10091F]/60 hover:border-[#A855F7]/60"
                  }`}
                >
                  <Shield className="mt-0.5 h-5 w-5 shrink-0 text-[#E8C77B]" />
                  <span>
                    <strong className="block text-sm text-[#F5F0FF]">
                      Version 1 — Disclaimer Mode
                    </strong>
                    <span className="mt-1 block text-xs text-[#ADA0C5]">
                      แสดงข้อชี้แจงสำคัญและเข้าใช้งานแอปตามปกติ
                    </span>
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setMode("webview")}
                  className={`flex items-start gap-3 rounded-2xl border p-4 text-left transition ${
                    mode === "webview"
                      ? "border-[#E8C77B] bg-[#291844] shadow-[0_0_24px_rgba(232,199,123,0.2)]"
                      : "border-[#A855F7]/25 bg-[#10091F]/60 hover:border-[#A855F7]/60"
                  }`}
                >
                  <Globe className="mt-0.5 h-5 w-5 shrink-0 text-[#D8B4FE]" />
                  <span>
                    <strong className="block text-sm text-[#F5F0FF]">
                      Version 2 — WebView Mode
                    </strong>
                    <span className="mt-1 block text-xs text-[#ADA0C5]">
                      เปิด URL เป้าหมายแบบ HTTPS พร้อม Domain Allowlist
                    </span>
                  </span>
                </button>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-[#D8B4FE]">
                    Config Version
                  </label>
                  <div className="mt-1.5 flex gap-2">
                    <input
                      type="text"
                      value={version}
                      onChange={(e) => setVersion(e.target.value)}
                      className="w-full rounded-xl border border-[#A855F7]/30 bg-[#10091F] px-3.5 py-2.5 text-sm text-[#F5F0FF] outline-none focus:border-[#E8C77B]"
                    />
                    <button
                      type="button"
                      onClick={() => setVersion((v) => bumpMinorVersion(v))}
                      className="shrink-0 rounded-xl border border-[#E8C77B]/45 bg-[#1C1035] px-3 py-2 text-xs font-semibold text-[#E8C77B] transition hover:bg-[#291844]"
                    >
                      + เพิ่มเวอร์ชัน
                    </button>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#D8B4FE]">
                    หมายเหตุการแก้ไข (Audit Summary)
                  </label>
                  <input
                    type="text"
                    value={summary}
                    onChange={(e) => setSummary(e.target.value)}
                    placeholder="เช่น สลับเป็น WebView หรืออัปเดต Disclaimer"
                    className="mt-1.5 w-full rounded-xl border border-[#A855F7]/30 bg-[#10091F] px-3.5 py-2.5 text-sm text-[#F5F0FF] outline-none focus:border-[#E8C77B]"
                  />
                </div>
              </div>
            </div>

            {/* Active Mode Settings Panel — Switches Immediately Based on Selected Mode */}
            {mode === "webview" ? (
              <div className="af-crystal-panel af-crystal-panel--gold rounded-3xl p-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="af-font-accent text-[10px] tracking-[0.2em] text-[#E8C77B] uppercase">
                      VERSION 2 — WEBVIEW MODE
                    </p>
                    <h2 className="mt-0.5 text-lg font-bold text-[#F5F0FF]">
                      ตั้งค่าลิงก์เว็บไซต์ที่จะเปิดในแอป (WebView URL)
                    </h2>
                  </div>
                  <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-[#F5F0FF]">
                    <input
                      type="checkbox"
                      checked={fallbackToHome}
                      onChange={(e) => setFallbackToHome(e.target.checked)}
                      className="h-4 w-4 accent-[#A855F7]"
                    />
                    <span>Fallback กลับหน้าหลักเมื่อโหลดไม่ได้</span>
                  </label>
                </div>

                {(() => {
                  const check = validateWebviewUrlClient(webviewUrl, allowedDomainsText);
                  return (
                    <div className="mt-5 space-y-4">
                      <div>
                        <label
                          htmlFor="webview-url-input"
                          className="block text-xs font-semibold text-[#E8C77B]"
                        >
                          ลิงก์เว็บไซต์ที่จะเปิด (Website URL — HTTPS เท่านั้น) *
                        </label>
                        <input
                          id="webview-url-input"
                          type="url"
                          required
                          value={webviewUrl}
                          onChange={(e) => setWebviewUrl(e.target.value)}
                          placeholder="https://example.com"
                          className="mt-1.5 w-full rounded-xl border border-[#E8C77B]/45 bg-[#10091F] px-4 py-3 text-sm text-[#F5F0FF] outline-none focus:border-[#E8C77B]"
                        />
                        <p
                          className={`mt-1.5 text-xs ${
                            check.valid ? "text-emerald-300" : "text-red-300"
                          }`}
                        >
                          {check.valid
                            ? "ผ่านเกณฑ์ HTTPS และรายชื่อโดเมน พร้อมบันทึกและเปิดใช้งาน"
                            : `ไม่ผ่าน: ${check.reason}`}
                        </p>
                      </div>

                      <div>
                        <label
                          htmlFor="webview-allowlist-input"
                          className="block text-xs font-semibold text-[#D8B4FE]"
                        >
                          Domain Allowlist (คั่นด้วยลูกน้ำ หรือใส่ * เพื่ออนุญาตทุกโดเมน HTTPS)
                        </label>
                        <input
                          id="webview-allowlist-input"
                          type="text"
                          value={allowedDomainsText}
                          onChange={(e) => setAllowedDomainsText(e.target.value)}
                          placeholder="*, www.glo.or.th"
                          className="mt-1.5 w-full rounded-xl border border-[#A855F7]/30 bg-[#10091F] px-3.5 py-2.5 text-sm text-[#F5F0FF] outline-none focus:border-[#E8C77B]"
                        />
                      </div>
                    </div>
                  );
                })()}
              </div>
            ) : (
              <div className="af-crystal-panel af-crystal-panel--gold rounded-3xl p-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="af-font-accent text-[10px] tracking-[0.2em] text-[#E8C77B] uppercase">
                      VERSION 1 — DISCLAIMER MODE
                    </p>
                    <h2 className="mt-0.5 text-lg font-bold text-[#F5F0FF]">
                      ตั้งค่าข้อความชี้แจงก่อนเข้าใช้งาน (Disclaimer)
                    </h2>
                  </div>
                  <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-[#F5F0FF]">
                    <input
                      type="checkbox"
                      checked={disclaimerEnabled}
                      onChange={(e) => setDisclaimerEnabled(e.target.checked)}
                      className="h-4 w-4 accent-[#A855F7]"
                    />
                    <span>เปิดแสดง Disclaimer</span>
                  </label>
                </div>

                <div className="mt-4 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold text-[#D8B4FE]">หัวข้อ</label>
                      <input
                        type="text"
                        value={disclaimerTitle}
                        onChange={(e) => setDisclaimerTitle(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#A855F7]/30 bg-[#10091F] px-3.5 py-2.5 text-sm text-[#F5F0FF] outline-none focus:border-[#E8C77B]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#D8B4FE]">
                        ข้อความบนปุ่มยืนยัน
                      </label>
                      <input
                        type="text"
                        value={disclaimerButtonText}
                        onChange={(e) => setDisclaimerButtonText(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#A855F7]/30 bg-[#10091F] px-3.5 py-2.5 text-sm text-[#F5F0FF] outline-none focus:border-[#E8C77B]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#D8B4FE]">
                      ข้อความชี้แจง (Message)
                    </label>
                    <textarea
                      rows={5}
                      value={disclaimerMessage}
                      onChange={(e) => setDisclaimerMessage(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#A855F7]/30 bg-[#10091F] px-3.5 py-2.5 text-sm leading-relaxed text-[#F5F0FF] outline-none focus:border-[#E8C77B]"
                    />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-3">
                    <div>
                      <label className="block text-xs font-semibold text-[#D8B4FE]">Source URL</label>
                      <input
                        type="text"
                        value={disclaimerSourceUrl}
                        onChange={(e) => setDisclaimerSourceUrl(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#A855F7]/30 bg-[#10091F] px-3.5 py-2.5 text-xs text-[#F5F0FF] outline-none focus:border-[#E8C77B]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#D8B4FE]">
                        Privacy URL
                      </label>
                      <input
                        type="text"
                        value={disclaimerPrivacyUrl}
                        onChange={(e) => setDisclaimerPrivacyUrl(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#A855F7]/30 bg-[#10091F] px-3.5 py-2.5 text-xs text-[#F5F0FF] outline-none focus:border-[#E8C77B]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#D8B4FE]">
                        Terms / About URL
                      </label>
                      <input
                        type="text"
                        value={disclaimerTermsUrl}
                        onChange={(e) => setDisclaimerTermsUrl(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#A855F7]/30 bg-[#10091F] px-3.5 py-2.5 text-xs text-[#F5F0FF] outline-none focus:border-[#E8C77B]"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={saving}
                className="af-btn-primary px-8 py-3.5 text-sm disabled:opacity-60"
              >
                <Save className="h-4 w-4 text-[#E8C77B]" />
                <span>{saving ? "กำลังบันทึก..." : "บันทึกการตั้งค่า App Config"}</span>
              </button>
            </div>
          </form>

          {/* Right Column: Live Preview + Audit History + Live JSON */}
          <div className="space-y-6 lg:col-span-4">
            {/* Live Preview Card */}
            <div className="af-crystal-panel rounded-3xl p-6">
              <h2 className="text-sm font-bold text-[#E8C77B]">
                ตัวอย่างการแสดงผลในแอป (Live Preview)
              </h2>
              <div className="mt-4 rounded-2xl border border-[#E8C77B]/35 bg-[#0B0617] p-4">
                {mode === "webview" ? (
                  (() => {
                    const check = validateWebviewUrlClient(webviewUrl, allowedDomainsText);
                    return (
                      <div className="space-y-3 text-center">
                        <div className="flex items-center justify-between rounded-lg bg-[#1C1035] px-3 py-2 text-[11px] text-[#F5F0FF]">
                          <span className="font-semibold">{amethystConfig.appNameTh}</span>
                          <span className="rounded bg-[#E8C77B]/20 px-2 py-0.5 text-[10px] text-[#E8C77B]">
                            WebView Mode
                          </span>
                        </div>
                        <div className="rounded-xl border border-[#A855F7]/25 bg-[#140B27] p-4">
                          <Globe className="mx-auto h-7 w-7 text-[#D8B4FE]" />
                          <p
                            className={`mt-2 break-all text-xs font-medium ${
                              check.valid ? "text-emerald-300" : "text-red-300"
                            }`}
                          >
                            {webviewUrl.trim() || "(ยังไม่ระบุ URL)"}
                          </p>
                          <p className="mt-1.5 text-[11px] text-[#ADA0C5]">
                            {check.valid
                              ? "พร้อมเปิดแสดงผลใน WebView"
                              : check.reason}
                          </p>
                          {fallbackToHome && (
                            <p className="mt-2 text-[10px] text-[#8273A0]">
                              Auto-Fallback: หากโหลดไม่ได้ จะกลับหน้าหลักของแอป
                            </p>
                          )}
                        </div>
                      </div>
                    );
                  })()
                ) : (
                  <div className="space-y-2.5 text-center">
                    <div className="mx-auto h-10 w-10 overflow-hidden rounded-full border border-[#E8C77B]/60">
                      <Image
                        src={amethystConfig.assets.brandEmblem}
                        alt={amethystConfig.appNameTh}
                        width={40}
                        height={40}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <p className="text-sm font-bold text-[#E8C77B]">
                      {disclaimerTitle || "ข้อชี้แจง"}
                    </p>
                    <p className="text-[10px] text-[#ADA0C5]">เวอร์ชัน {version}</p>
                    <p className="line-clamp-4 text-left text-[11px] leading-relaxed text-[#D8B4FE]">
                      {disclaimerMessage}
                    </p>
                    <div className="rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#A855F7] py-2 text-xs font-semibold text-[#F5F0FF]">
                      {disclaimerButtonText || "รับทราบ"}
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="af-crystal-panel rounded-3xl p-6">
              <h2 className="flex items-center gap-2 text-base font-bold text-[#E8C77B]">
                <History className="h-4 w-4" />
                <span>ประวัติการแก้ไข (Audit History)</span>
              </h2>
              <div className="mt-4 max-h-[420px] space-y-3 overflow-y-auto pr-1">
                {history.length === 0 ? (
                  <p className="text-xs text-[#ADA0C5]">ยังไม่มีประวัติการแก้ไข</p>
                ) : (
                  history.map((entry) => (
                    <div
                      key={entry.id}
                      className="rounded-2xl border border-[#A855F7]/20 bg-[#10091F]/70 p-3.5 text-xs"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                            entry.mode === "webview"
                              ? "bg-[#A855F7]/25 text-[#D8B4FE]"
                              : "bg-[#E8C77B]/20 text-[#E8C77B]"
                          }`}
                        >
                          {entry.mode} • v{entry.version}
                        </span>
                        <span className="text-[11px] text-[#8273A0]">#{entry.id}</span>
                      </div>
                      <p className="mt-2 text-[#F5F0FF]">{entry.summary}</p>
                      <p className="mt-1.5 flex items-center gap-1 text-[11px] text-[#ADA0C5]">
                        <Clock className="h-3 w-3" />
                        <span>
                          {entry.updatedBy} • {formatDateTime(entry.updatedAt)}
                        </span>
                      </p>
                    </div>
                  ))
                )}
              </div>
            </div>

            {config && (
              <div className="af-crystal-panel rounded-3xl p-6">
                <h2 className="text-sm font-bold text-[#E8C77B]">Live JSON (/api/v1/app-config)</h2>
                <pre className="mt-3 max-h-64 overflow-auto rounded-xl border border-[#A855F7]/20 bg-[#0B0617] p-3 text-[11px] leading-relaxed text-[#D8B4FE]">
                  {JSON.stringify(config, null, 2)}
                </pre>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
