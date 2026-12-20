import { NextRequest, NextResponse } from "next/server";
import { CORS_HEADERS, getAuditHistory, verifyAdmin } from "@/lib/appConfigStore";

export const dynamic = "force-dynamic";

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS_HEADERS });
}

export async function GET(req: NextRequest) {
  const admin = verifyAdmin(req.headers.get("authorization"));
  if (!admin) {
    return NextResponse.json(
      { error: "ไม่มีสิทธิ์เข้าถึง กรุณาเข้าสู่ระบบ Admin" },
      { status: 401, headers: CORS_HEADERS },
    );
  }
  return NextResponse.json({ history: getAuditHistory() }, { status: 200, headers: CORS_HEADERS });
}
