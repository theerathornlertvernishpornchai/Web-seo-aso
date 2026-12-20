import fs from "node:fs";
import path from "node:path";

type PageViewsFile = {
  updatedAt: string;
  views: Record<string, number>;
};

const dataDir = path.join(process.cwd(), "data");
const dataPath = path.join(dataDir, "page-views.json");
const legacyNewsPath = path.join(dataDir, "news-views.json");

let writeQueue = Promise.resolve();

function emptyFile(): PageViewsFile {
  return { updatedAt: "", views: {} };
}

function readJson(filePath: string): PageViewsFile {
  try {
    const parsed = JSON.parse(fs.readFileSync(filePath, "utf8")) as PageViewsFile;
    return {
      updatedAt: typeof parsed.updatedAt === "string" ? parsed.updatedAt : "",
      views: parsed.views && typeof parsed.views === "object" ? parsed.views : {},
    };
  } catch {
    return emptyFile();
  }
}

function readViewsFile(): PageViewsFile {
  const current = readJson(dataPath);
  const legacy = readJson(legacyNewsPath);
  for (const [slug, count] of Object.entries(legacy.views)) {
    const key = slug.startsWith("/") ? slug : `/news/${slug}`;
    if (current.views[key] == null && Number.isFinite(count)) {
      current.views[key] = Math.max(0, Number(count));
    }
  }
  return current;
}

function writeViewsFile(file: PageViewsFile) {
  fs.mkdirSync(dataDir, { recursive: true });
  fs.writeFileSync(dataPath, `${JSON.stringify(file, null, 2)}\n`);
}

export function normalizePagePath(value: unknown) {
  if (typeof value !== "string") return "";
  let next = value.trim();
  try {
    next = decodeURIComponent(next);
  } catch {
    return "";
  }
  if (!next.startsWith("/") || next.includes("..") || next.includes("//") || next.includes("\\")) return "";
  if (next.includes("?") || next.includes("#") || next.length > 180) return "";
  if (next.length > 1 && next.endsWith("/")) next = next.slice(0, -1);
  if (next.startsWith("/api/") || next.startsWith("/_next/")) return "";
  if (next !== "/" && !/^\/(?:[\p{L}\p{M}\p{N}\-._~]+\/?)+$/u.test(`${next}/`)) return "";
  return next;
}

function readCount(file: PageViewsFile, pagePath: string) {
  const direct = file.views[pagePath];
  if (Number.isFinite(direct)) return Math.max(0, Number(direct));
  if (pagePath.startsWith("/news/")) {
    const slug = pagePath.slice("/news/".length);
    const legacy = file.views[slug];
    if (Number.isFinite(legacy)) return Math.max(0, Number(legacy));
  }
  return 0;
}

export function getPageViews(pagePath: string) {
  return readCount(readViewsFile(), pagePath);
}

export function incrementPageViews(pagePath: string) {
  const run = writeQueue.then(() => {
    const file = readViewsFile();
    const next = readCount(file, pagePath) + 1;
    file.views[pagePath] = next;
    if (pagePath.startsWith("/news/")) {
      delete file.views[pagePath.slice("/news/".length)];
    }
    file.updatedAt = new Date().toISOString();
    writeViewsFile(file);
    return next;
  });
  writeQueue = run.then(
    () => undefined,
    () => undefined,
  );
  return run;
}
