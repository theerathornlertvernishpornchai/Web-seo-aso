import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans_Thai } from "next/font/google";
import Link from "next/link";
import { Logo } from "@/components/logo";
import { SiteNav } from "@/components/site-nav";
import { site } from "@/lib/site";
import "./globals.css";

const plex = IBM_Plex_Sans_Thai({
  subsets: ["thai", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | ข่าว แนวทางเลข และผลสลาก`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: [site.name, "เจ๊ฟองเบียร์ 888", "แนวทางเลข", "สลากกินแบ่งรัฐบาล"],
  openGraph: {
    title: `${site.name} | ข่าวและแนวทางเลข`,
    description: site.description,
    locale: site.locale,
    type: "website",
    siteName: site.name,
    images: [{ url: site.portrait, alt: site.portraitAlt }],
  },
  twitter: {
    card: "summary_large_image",
    title: site.name,
    description: site.description,
    images: [site.portrait],
  },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#10243f",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      name: site.name,
      alternateName: site.nameEn,
      url: site.url,
      description: site.description,
      inLanguage: "th",
    },
    {
      "@type": "Person",
      name: site.name,
      alternateName: [site.nameEn, "เจ๊ฟองเบียร์ 888"],
      description: site.description,
      image: new URL(site.portrait, site.url).toString(),
      url: site.url,
    },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="th">
      <body className={plex.className}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <header className="mast">
          <div className="shell mast-board">
            <Link href="/" className="brand">
              <Logo />
              <span>
                <small>{site.nameEn}</small>
                <strong>{site.name}</strong>
              </span>
            </Link>
            <SiteNav />
          </div>
        </header>
        {children}
        <footer className="site-foot">
          <div className="shell foot-grid">
            <div>
              <p className="foot-brand">{site.name}</p>
              <p>คลังข่าวและแนวทางเลขจากเรื่องที่สำนักข่าวบันทึกไว้ แยกจากผลรางวัลทางการ</p>
            </div>
            <nav aria-label="ท้ายหน้า">
              <Link href="/guides">แนวทาง</Link>
              <Link href="/news">ข่าวสาร</Link>
              <Link href="/results">ตรวจผล</Link>
              <Link href="/archive">ย้อนหลัง</Link>
              <Link href="/about">ประวัติ</Link>
              <Link href="/policy">นโยบายการเผยแพร่</Link>
            </nav>
            <p className="foot-note">
              ผลรางวัลที่ใช้ยืนยันตัวเลขคือประกาศของ{" "}
              <a href={site.gloUrl}>สำนักงานสลากกินแบ่งรัฐบาล</a>
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
