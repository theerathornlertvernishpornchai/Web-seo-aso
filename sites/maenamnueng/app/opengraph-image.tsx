import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name} มงคลทุกวัน สีมงคล วันพระ และพิกัดสายมู`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

async function loadThaiFont() {
  try {
    const response = await fetch(
      "https://github.com/googlefonts/noto-fonts/raw/main/hinted/ttf/NotoSansThai/NotoSansThai-Bold.ttf",
      { cache: "force-cache" },
    );
    if (!response.ok) return null;
    return response.arrayBuffer();
  } catch {
    return null;
  }
}

export default async function OpenGraphImage() {
  const font = await loadThaiFont();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#123C31",
          color: "#F9F5EC",
          padding: "72px",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, letterSpacing: 8, color: "#C49A54" }}>
          MAENAMNUENG
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ display: "flex", fontSize: 92, fontWeight: 700, lineHeight: 1.1 }}>{site.name}</div>
          <div style={{ display: "flex", fontSize: 36, color: "#f3d7a1" }}>{site.tagline}</div>
        </div>
        <div style={{ display: "flex", fontSize: 24, color: "#fff8f2" }}>
          สีมงคล วันพระ พิกัดสายมู และข้อคิดประจำวัน
        </div>
      </div>
    ),
    {
      ...size,
      fonts: font
        ? [{ name: "Noto Sans Thai", data: font, style: "normal", weight: 700 }]
        : undefined,
    },
  );
}
