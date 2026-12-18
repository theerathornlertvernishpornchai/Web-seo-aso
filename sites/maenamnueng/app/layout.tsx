import type { Metadata, Viewport } from "next";
import { Noto_Sans_Thai } from "next/font/google";
import { Suspense } from "react";
import { HeaderFallback, SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ScrollTop } from "@/components/scroll-top";
import { SiteLoader } from "@/components/site-loader";
import { JsonLd } from "@/components/editorial";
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
    default: `${site.name} | ข่าวสาร แนวทางเลข และผลสลากกินแบ่งรัฐบาล`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name }],
  keywords: [
    "แม่น้ำหนึ่ง",
    "Maenamnueng",
    "แนวทางเลข",
    "ผลสลากกินแบ่งรัฐบาล",
    "สลากกินแบ่งรัฐบาล",
    "ข่าวหวย",
  ],
  openGraph: {
    title: `${site.name} | ข่าวสาร แนวทางเลข และผลสลากกินแบ่งรัฐบาล`,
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
  themeColor: "#440916",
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
      name: "ภิรดา ธนโชติจินดา",
      alternateName: [site.name, site.nameEn],
      description: site.description,
      image: absoluteUrl(site.portrait),
      url: site.url,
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
        <SiteLoader />
        <script
          dangerouslySetInnerHTML={{
            __html:
              "setTimeout(function(){var n=document.querySelector('.site-loader');if(n)n.remove();document.body.style.overflow='';},1300)",
          }}
        />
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
        <SiteFooter />
        <ScrollTop />
      </body>
    </html>
  );
}
