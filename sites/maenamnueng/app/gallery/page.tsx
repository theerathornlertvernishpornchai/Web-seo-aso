import type { Metadata } from "next";
import { Breadcrumbs, JsonLd, PageIntro } from "@/components/editorial";
import { GalleryBoard } from "@/components/gallery-board";
import { Container } from "@/components/ui";
import { aiArt } from "@/lib/ai-art";
import { approvedGalleryImages } from "@/lib/gallery";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl, site } from "@/lib/site";

const title = "คลังภาพ";
const description =
  "คลังภาพของเว็บแม่น้ำหนึ่ง แสดงภาพถ่ายจากคลังเว็บและภาพประกอบที่ได้รับสิทธิ์เผยแพร่ พร้อมหมวดหมู่ เครดิต และแหล่งที่มา";

const baseMetadata = pageMetadata({
  title,
  description,
  path: "/gallery",
});

export const metadata: Metadata = {
  ...baseMetadata,
  openGraph: {
    ...baseMetadata.openGraph,
    images: [
      {
        url: aiArt.hero.src,
        width: aiArt.hero.width,
        height: aiArt.hero.height,
        alt: aiArt.hero.alt,
      },
    ],
  },
};

export default function GalleryPage() {
  const images = approvedGalleryImages();
  const pageUrl = absoluteUrl("/gallery");

  return (
    <Container className="pb-12 sm:pb-16">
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
            numberOfItems: images.length,
            itemListElement: images.map((item, index) => ({
              "@type": "ListItem",
              position: index + 1,
              item: {
                "@type": "ImageObject",
                contentUrl: absoluteUrl(item.src),
                name: item.caption,
                description: item.alt,
                width: item.width,
                height: item.height,
                encodingFormat: "image/webp",
                creditText: item.credit,
                copyrightHolder: {
                  "@type": "Organization",
                  name: site.name,
                },
                acquireLicensePage: absoluteUrl("/credits"),
              },
            })),
          },
        }}
      />
      <Breadcrumbs items={[{ href: "/", label: "หน้าแรก" }, { label: "คลังภาพ" }]} />
      <div className="mt-8">
        <PageIntro
          eyebrow="คลังภาพ"
          title="ภาพที่ได้รับสิทธิ์เผยแพร่"
          lede="เลือกหมวดหมู่เพื่อดูภาพ เปิดภาพขนาดใหญ่เพื่ออ่านคำบรรยาย เครดิต และแหล่งที่มา ภาพบุคคลเป็นภาพถ่ายจากคลังเว็บ หน้านี้ไม่แสดงภาพที่ยังไม่ได้รับการยืนยันสิทธิ์"
        />
      </div>
      <GalleryBoard />
    </Container>
  );
}
