import { NextRequest, NextResponse } from "next/server";
import { CORS_HEADERS, updateAppConfig, verifyAdmin } from "@/lib/appConfigStore";

export const dynamic = "force-dynamic";

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS_HEADERS });
}

export async function PUT(req: NextRequest) {
  const admin = verifyAdmin(req.headers.get("authorization"));
  if (!admin) {
    return NextResponse.json(
      { error: "ไม่มีสิทธิ์เข้าถึง กรุณาเข้าสู่ระบบ Admin" },
      { status: 401, headers: CORS_HEADERS },
    );
  }
  try {
    const body = (await req.json()) as { config?: Record<string, unknown>; summary?: string };
    const result = updateAppConfig((body.config ?? body) as never, admin.username, body.summary);
    if (!result.ok) {
      return NextResponse.json({ error: result.error }, { status: 400, headers: CORS_HEADERS });
    }
    return NextResponse.json(
      { config: result.config, history: result.history },
      { status: 200, headers: CORS_HEADERS },
    );
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload" }, { status: 400, headers: CORS_HEADERS });
  }
}
