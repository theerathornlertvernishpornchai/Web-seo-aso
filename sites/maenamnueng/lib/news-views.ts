import fs from "node:fs";
import path from "node:path";

type NewsViewsFile = {
  updatedAt: string;
  views: Record<string, number>;
};

const dataPath = path.join(process.cwd(), "data", "news-views.json");

function readViewsFile(): NewsViewsFile {
  try {
    return JSON.parse(fs.readFileSync(dataPath, "utf8")) as NewsViewsFile;
  } catch {
    return { updatedAt: "", views: {} };
  }
}

function writeViewsFile(file: NewsViewsFile) {
  fs.mkdirSync(path.dirname(dataPath), { recursive: true });
  fs.writeFileSync(dataPath, `${JSON.stringify(file, null, 2)}\n`);
}

export function getNewsViews(slug: string) {
  const count = readViewsFile().views[slug];
  return Number.isFinite(count) ? Math.max(0, Number(count)) : 0;
}

export function incrementNewsViews(slug: string) {
  const file = readViewsFile();
  const next = getNewsViews(slug) + 1;
  file.views[slug] = next;
  file.updatedAt = new Date().toISOString();
  writeViewsFile(file);
  return next;
}
