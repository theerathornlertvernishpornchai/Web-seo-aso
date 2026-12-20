import { getPageViews, incrementPageViews, normalizePagePath } from "@/lib/page-views";

function readPath(value: unknown) {
  return normalizePagePath(value);
}

export async function GET(request: Request) {
  const pagePath = readPath(new URL(request.url).searchParams.get("path"));
  if (!pagePath) return Response.json({ views: 0 }, { status: 400 });
  return Response.json({ path: pagePath, views: getPageViews(pagePath) });
}

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as { path?: unknown } | null;
  const pagePath = readPath(body?.path);
  if (!pagePath) return Response.json({ views: 0 }, { status: 400 });
  return Response.json({ path: pagePath, views: await incrementPageViews(pagePath) });
}
