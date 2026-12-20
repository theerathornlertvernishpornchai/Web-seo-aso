import { NextResponse } from "next/server";
import { CORS_HEADERS, getAppConfig } from "@/lib/appConfigStore";

export const dynamic = "force-dynamic";

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS_HEADERS });
}

export async function GET() {
  const cfg = getAppConfig();
  return NextResponse.json(
    {
      enabled: cfg.disclaimer.enabled,
      version: cfg.version,
      title: cfg.disclaimer.title,
      message: cfg.disclaimer.message,
      buttonText: cfg.disclaimer.buttonText,
      sourceUrl: cfg.disclaimer.sourceUrl,
      privacyUrl: cfg.disclaimer.privacyUrl,
      termsUrl: cfg.disclaimer.termsUrl,
      updatedAt: cfg.updatedAt,
    },
    { status: 200, headers: { ...CORS_HEADERS, "Cache-Control": "no-store, max-age=0" } },
  );
}
