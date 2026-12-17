import { NextResponse } from "next/server";
import { CORS_HEADERS, getAppConfig } from "@/lib/appConfigStore";

export const dynamic = "force-dynamic";

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS_HEADERS });
}

export async function GET() {
  return NextResponse.json(getAppConfig(), {
    status: 200,
    headers: { ...CORS_HEADERS, "Cache-Control": "no-store, max-age=0" },
  });
}
