import { Manrope, Noto_Sans_Thai } from "next/font/google";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { assertDesignSystemPreview } from "@/lib/v2/preview-gate";
import "../v2/tokens.css";
import "../v2/components.css";

const noto = Noto_Sans_Thai({
  subsets: ["thai", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--fbv2-font-thai",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--fbv2-font-en",
});

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Design System V2.0",
  description: "หน้าตรวจสอบ Design System V2.0 ของเจ๊ฟองเบียร์ สำหรับเจ้าของงาน",
  robots: { index: false, follow: false },
  alternates: { canonical: "/design-system" },
};

export default async function DesignSystemLayout({ children }: { children: ReactNode }) {
  await assertDesignSystemPreview();

  return <div className={`fb-v2 ${noto.variable} ${manrope.variable} ${noto.className}`}>{children}</div>;
}
