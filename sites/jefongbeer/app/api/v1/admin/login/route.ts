import { NextRequest, NextResponse } from "next/server";
import { CORS_HEADERS, loginAdmin } from "@/lib/appConfigStore";

export const dynamic = "force-dynamic";

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS_HEADERS });
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as { username?: string; password?: string };
    const session = loginAdmin(body.username || "", body.password || "");
    if (!session) {
      return NextResponse.json(
        { error: "ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง" },
        { status: 401, headers: CORS_HEADERS },
      );
    }
    return NextResponse.json(session, { status: 200, headers: CORS_HEADERS });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400, headers: CORS_HEADERS });
  }
}
