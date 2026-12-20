import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs, JsonLd } from "@/components/editorial";
import { ImageIcon } from "@/components/icons";
import { WallpaperGallery } from "@/components/wallpaper-gallery";
import { Container } from "@/components/ui";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl, site } from "@/lib/site";
import { wallpaperDisclosure, wallpapers } from "@/lib/wallpapers";

const title = "วอลเปเปอร์มงคลฟรี วอลเปเปอร์สายมูและภาพพื้นหลังมงคล";
const description =
  "ดาวน์โหลดวอลเปเปอร์มงคลฟรี 20 ภาพ ทั้งพญานาค พระพิฆเนศ ดอกบัว และภาพพื้นหลังมือถือ โดยไม่ต้องสมัครสมาชิก";

const baseMetadata = pageMetadata({
  title,
  description,
  path: "/wallpapers",
});

export const metadata: Metadata = {
  ...baseMetadata,
  openGraph: {
    ...baseMetadata.openGraph,
    images: [
      {
        url: wallpapers[0].previewSrc,
        width: wallpapers[0].previewWidth,
        height: wallpapers[0].previewHeight,
        alt: wallpapers[0].alt,
      },
    ],
  },
};

export default function WallpapersPage() {
  const pageUrl = absoluteUrl("/wallpapers");

  return (
    <div className="wp-page">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: `${title} | ${site.name}`,
          url: pageUrl,
          description,
          inLanguage: "th-TH",
          mainEntity: {
            "@type": "ItemList",
            numberOfItems: wallpapers.length,
            itemListElement: wallpapers.map((item, index) => ({
              "@type": "ListItem",
              position: index + 1,
              url: absoluteUrl(`/wallpapers/${item.slug}`),
              item: {
                "@type": "ImageObject",
                contentUrl: absoluteUrl(item.fullSrc),
                thumbnailUrl: absoluteUrl(item.previewSrc),
                name: item.title,
                description: item.alt,
                width: item.width,
                height: item.height,
                encodingFormat: "image/webp",
              },
            })),
          },
        }}
      />
      <Container>
        <Breadcrumbs items={[{ href: "/", label: "หน้าแรก" }, { label: "วอลเปเปอร์" }]} />
      </Container>

      <section className="wp-hero">
        <Container className="wp-hero-grid">
          <div>
            <p className="wp-kicker">วอลเปเปอร์แม่น้ำหนึ่ง</p>
            <h1>วอลเปเปอร์และภาพมงคล</h1>
            <p className="wp-lede">เติมความสวยงามและแรงบันดาลใจให้หน้าจอของคุณ</p>
            <a href="#wallpaper-gallery" className="btn-gold">
              <ImageIcon />
              สำรวจวอลเปเปอร์
            </a>
          </div>
          <div className="wp-hero-art">
            <Image
              src={wallpapers[0].previewSrc}
              alt={wallpapers[0].alt}
              width={wallpapers[0].previewWidth}
              height={wallpapers[0].previewHeight}
              sizes="(min-width: 768px) 280px, 70vw"
              className="wp-hero-img"
              preload
            />
          </div>
        </Container>
      </section>

      <div id="wallpaper-gallery">
        <Container className="wp-main">
          <WallpaperGallery />
          <p className="wp-note">{wallpaperDisclosure}</p>
          <p className="wp-links">
            <Link href="/sacred-symbols">ดูความหมายสิ่งมงคล</Link>
            <Link href="/auspicious-colors">ดูสีมงคลประจำวัน</Link>
          </p>
        </Container>
      </div>
    </div>
  );
}
