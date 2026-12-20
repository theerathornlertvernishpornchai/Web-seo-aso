import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans_Thai, Manrope, Noto_Sans_Thai } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { site } from "@/lib/site";
import "./globals.css";
import "./v2/tokens.css";
import "./v2/chrome.css";

const plex = IBM_Plex_Sans_Thai({
  subsets: ["thai", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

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
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32" },
      { url: "/brand/JFB888-Favicon.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/brand/JFB888-Favicon.png", sizes: "512x512", type: "image/png" }],
  },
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
      <body className={`${plex.className} ${noto.variable} ${manrope.variable}`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <SiteHeader />
        <div id="main-content" tabIndex={-1}>
          {children}
        </div>
        <SiteFooter />
      </body>
    </html>
  );
}
