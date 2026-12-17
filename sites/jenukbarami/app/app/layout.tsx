import type { Metadata, Viewport } from "next";
import { Charm, Cinzel, Maitree } from "next/font/google";
import { AmethystFooter } from "@/components/amethyst/AmethystFooter";
import { AmethystNavbar } from "@/components/amethyst/AmethystNavbar";
import { amethystConfig, buildSoftwareApplicationJsonLd } from "@/lib/amethyst-config";
import { site } from "@/lib/site";
import "./amethyst.css";

const charm = Charm({
  subsets: ["thai", "latin"],
  weight: ["400", "700"],
  variable: "--font-af-display",
  display: "swap",
});

const maitree = Maitree({
  subsets: ["thai", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-af-body",
  display: "swap",
});

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-af-accent",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#10091F",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${amethystConfig.appNameTh} (${amethystConfig.appNameEn}) — ${amethystConfig.themeName} | แอปตรวจผลสลากกินแบ่งรัฐบาล`,
    template: `%s | ${amethystConfig.appNameTh} — ${amethystConfig.themeName}`,
  },
  description:
    "สัมผัสประสบการณ์ตรวจผลสลากกินแบ่งรัฐบาลครบทุกรางวัล ผลย้อนหลัง 24 งวด สมุดบันทึกสลากของฉัน และ 5 กิจกรรมในโลกแห่งคริสตัลอเมทิสต์และดวงดาวกับแอปเจ๊นุ๊กบารมี",
  keywords: [
    "เจ๊นุ๊กบารมี",
    "Jenukbarami",
    "Amethyst Fortune",
    "แอปตรวจสลากกินแบ่งรัฐบาล",
    "ตรวจผลสลาก",
    "สมุดบันทึกสลาก",
    "สถิติผลสลากย้อนหลัง",
  ],
  icons: {
    icon: amethystConfig.assets.brandEmblem,
    apple: amethystConfig.assets.brandEmblem,
  },
  alternates: {
    canonical: amethystConfig.basePath,
  },
  openGraph: {
    type: "website",
    locale: "th_TH",
    url: amethystConfig.canonicalBase,
    siteName: `${amethystConfig.appNameTh} — ${amethystConfig.themeName}`,
    title: `${amethystConfig.appNameTh} (${amethystConfig.appNameEn}) — ${amethystConfig.themeName}`,
    description:
      "เปิดประสบการณ์ใหม่แห่งการตรวจสลากกินแบ่งรัฐบาล ตรวจสอบรางวัลครบทุกรางวัล และสัมผัสโลกแห่งคริสตัลและดวงดาวผ่านแอปเจ๊นุ๊กบารมี",
    images: [
      {
        url: amethystConfig.assets.optionalSlots.ogShare.active,
        width: 1600,
        height: 900,
        alt: `${amethystConfig.appNameTh} — ${amethystConfig.themeName}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${amethystConfig.appNameTh} (${amethystConfig.appNameEn}) — ${amethystConfig.themeName}`,
    description:
      "ตรวจผลสลากกินแบ่งรัฐบาลครบทุกรางวัล ผลย้อนหลัง 24 งวด สมุดบันทึกสลาก และ 5 กิจกรรมอเมทิสต์",
    images: [amethystConfig.assets.optionalSlots.ogShare.active],
  },
};

export default function AmethystAppLayout({ children }: { children: React.ReactNode }) {
  const softwareJsonLd = buildSoftwareApplicationJsonLd();

  return (
    <div
      className={`amethyst-root af-cosmic-bg ${charm.variable} ${maitree.variable} ${cinzel.variable}`}
      data-theme="amethyst-fortune"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareJsonLd) }}
      />
      <AmethystNavbar />
      <main className="flex-1">{children}</main>
      <AmethystFooter />
    </div>
  );
}
