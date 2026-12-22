import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans_Thai, Prompt } from "next/font/google";
import { AdSlot } from "@/components/ad-slot";
import { SiteChrome } from "@/components/site-chrome";
import { site } from "@/lib/site";
import "./globals.css";
import "./news-desk.css";
import "./redesign.css";

const plex = IBM_Plex_Sans_Thai({
  subsets: ["thai", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  preload: false,
});

const prompt = Prompt({
  subsets: ["thai", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  preload: false,
  variable: "--font-display",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | ข่าว แนวทางเลข และผลสลาก`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: [site.name, "แนวทางเลข", "สลากกินแบ่งรัฐบาล", "ข่าวหวย"],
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
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/brand/favicon.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/brand/favicon.webp", sizes: "512x512", type: "image/webp" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#08352A",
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
      alternateName: site.nameEn,
      description: site.description,
      image: new URL(site.portrait, site.url).toString(),
      url: site.url,
    },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="th">
      <body className={`${plex.className} ${prompt.variable}`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <SiteChrome footerAd={<AdSlot slot="site-footer" size="inline" />}>{children}</SiteChrome>
      </body>
    </html>
  );
}
