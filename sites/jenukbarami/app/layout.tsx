import type { Metadata, Viewport } from "next";
import { Anuphan } from "next/font/google";
import { SiteChrome } from "@/components/site-chrome";
import { site } from "@/lib/site";
import "./globals.css";

const anuphan = Anuphan({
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
};

export const viewport: Viewport = {
  themeColor: "#0f4a34",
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
      <body className={anuphan.className}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
