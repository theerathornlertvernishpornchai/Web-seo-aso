import type { Metadata, Viewport } from "next";
import { Noto_Sans_Thai } from "next/font/google";
import { Suspense } from "react";
import { HeaderFallback, SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { MobileBar } from "@/components/mobile-bar";
import { PageViewCount } from "@/components/page-view-count";
import { ScrollTop } from "@/components/scroll-top";
import { JsonLd } from "@/components/editorial";
import { AdSlot, Container } from "@/components/ui";
import { absoluteUrl, site } from "@/lib/site";
import "./globals.css";

const notoThai = Noto_Sans_Thai({
  subsets: ["thai", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | มงคลทุกวัน สีมงคล วันพระ และพิกัดสายมู`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name }],
  keywords: [
    "แม่น้ำหนึ่ง",
    "มงคลทุกวัน",
    "สีมงคล",
    "วันพระ",
    "พิกัดสายมู",
    "บทสวดมนต์",
    "วอลเปเปอร์มงคล",
    "ผลสลากกินแบ่งรัฐบาล",
  ],
  openGraph: {
    title: `${site.name} | มงคลทุกวัน สีมงคล วันพระ และพิกัดสายมู`,
    description: site.description,
    locale: site.locale,
    type: "website",
    siteName: site.name,
  },
  twitter: {
    card: "summary_large_image",
    title: site.name,
    description: site.description,
  },
  alternates: {
    types: {
      "application/rss+xml": "/feed.xml",
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/brand/favicon.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/brand/favicon.webp", sizes: "512x512", type: "image/webp" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#123C31",
  width: "device-width",
  initialScale: 1,
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      name: site.name,
      alternateName: site.nameEn,
      url: site.url,
      description: site.description,
      inLanguage: "th",
      potentialAction: {
        "@type": "SearchAction",
        target: `${absoluteUrl("/search")}?q={query}`,
        "query-input": "required name=query",
      },
    },
    {
      "@type": "Person",
      name: "วรัญญภัทร์ อธิโชติสุรนันท์",
      alternateName: [site.name, site.nameEn, "ภิรดา ธนโชติจินดา"],
      description: site.description,
      url: absoluteUrl("/about"),
    },
    {
      "@type": "Organization",
      name: site.name,
      alternateName: site.nameEn,
      url: site.url,
      logo: absoluteUrl(site.art.hero.src),
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="th" className="h-full">
      <body
        className={`${notoThai.className} flex min-h-full flex-col antialiased`}
        suppressHydrationWarning
      >
        <JsonLd data={structuredData} />
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:bg-ivory focus:px-3 focus:py-2"
        >
          ข้ามไปเนื้อหา
        </a>
        <Suspense fallback={<HeaderFallback />}>
          <SiteHeader />
        </Suspense>
        <main id="content" className="flex-1">
          {children}
        </main>
        <Container className="pb-2">
          <Suspense fallback={<p className="page-view-count">กำลังนับยอดเข้าชม</p>}>
            <PageViewCount />
          </Suspense>
        </Container>
        <Container className="py-6">
          <Suspense fallback={null}>
            <AdSlot slot="site-footer" size="inline" />
          </Suspense>
        </Container>
        <SiteFooter />
        <Suspense fallback={null}>
          <MobileBar />
        </Suspense>
        <ScrollTop />
      </body>
    </html>
  );
}
