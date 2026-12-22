import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const APEX = "xn--72cb9csrg0e6czee0i6a.com";
const HOSTS = new Set([APEX, `www.${APEX}`, "เจ๊ฟองเบียร์.com", "www.เจ๊ฟองเบียร์.com"]);

function hostName(request: NextRequest) {
  return (request.headers.get("host") || "").split(":")[0].toLowerCase();
}

function requestProto(request: NextRequest) {
  return (request.headers.get("x-forwarded-proto") || request.nextUrl.protocol.replace(":", ""))
    .split(",")[0]
    .trim();
}

export function proxy(request: NextRequest) {
  const host = hostName(request);
  if (!HOSTS.has(host)) return NextResponse.next();

  const www = host.startsWith("www.");
  const http = requestProto(request) === "http";
  if (!www && !http) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.protocol = "https:";
  url.hostname = APEX;
  url.port = "";
  return NextResponse.redirect(url, 301);
}
