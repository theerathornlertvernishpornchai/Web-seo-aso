import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs, JsonLd } from "@/components/editorial";
import { WallpaperActions } from "@/components/wallpaper-actions";
import { Container } from "@/components/ui";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl, site } from "@/lib/site";
import { getWallpaper, relatedWallpapers, wallpaperDisclosure, wallpapers } from "@/lib/wallpapers";

export function generateStaticParams() {
  return wallpapers.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = getWallpaper(slug);
  if (!item) return {};
  const base = pageMetadata({
    title: `${item.title} | วอลเปเปอร์มงคล`,
    description: `${item.summary} ดาวน์โหลดภาพพื้นหลังมือถือได้ฟรี ความละเอียด ${item.width}×${item.height} พิกเซล`,
    path: `/wallpapers/${item.slug}`,
  });
  return {
    ...base,
    openGraph: {
      ...base.openGraph,
      images: [
        {
          url: item.previewSrc,
          width: item.previewWidth,
          height: item.previewHeight,
          alt: item.alt,
        },
      ],
    },
  };
}

export default function WallpaperDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<p className="mx-auto max-w-[1120px] px-5 py-10 text-sm text-charcoal/60 sm:px-8">กำลังเปิดภาพ</p>}>
      <WallpaperDetail params={params} />
    </Suspense>
  );
}

async function WallpaperDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = getWallpaper(slug);
  if (!item) notFound();
  const related = relatedWallpapers(item.slug);
  const pageUrl = absoluteUrl(`/wallpapers/${item.slug}`);

  return (
    <div className="wp-page">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ImageObject",
          contentUrl: absoluteUrl(item.fullSrc),
          thumbnailUrl: absoluteUrl(item.previewSrc),
          name: item.title,
          description: item.meaning,
          width: item.width,
          height: item.height,
          encodingFormat: "image/webp",
          acquireLicensePage: pageUrl,
          creditText: site.name,
        }}
      />
      <Container className="wp-detail">
        <Breadcrumbs
          items={[
            { href: "/", label: "หน้าแรก" },
            { href: "/wallpapers", label: "วอลเปเปอร์" },
            { label: item.title },
          ]}
        />
        <article className="wp-detail-grid">
          <div className="wp-detail-art">
            <Image
              src={item.fullSrc}
              alt={item.alt}
              width={item.width}
              height={item.height}
              sizes="(min-width: 768px) 420px, 92vw"
              className="wp-detail-img"
              preload
            />
          </div>
          <div>
            <p className="wp-kicker">{item.category}</p>
            <h1>{item.title}</h1>
            <p className="wp-lede">{item.summary}</p>
            <p className="wp-meaning">{item.meaning}</p>
            <p className="wp-resolution">
              ความละเอียดภาพจริง {item.width} × {item.height} พิกเซล
            </p>
            <WallpaperActions
              title={item.title}
              url={pageUrl}
              jpgSrc={item.jpgSrc}
              jpgFilename={item.jpgFilename}
            />
            <p className="wp-note">{wallpaperDisclosure}</p>
            <p className="wp-links">
              <Link href="/sacred-symbols">อ่านเรื่องสิ่งมงคล</Link>
              <Link href="/auspicious-colors">ดูสีมงคล</Link>
              <Link href="/wallpapers">กลับไปคลังวอลเปเปอร์</Link>
            </p>
          </div>
        </article>

        <section className="wp-related">
          <h2>ภาพที่เกี่ยวข้อง</h2>
          <ul className="wp-grid">
            {related.map((entry) => (
              <li key={entry.slug}>
                <Link href={`/wallpapers/${entry.slug}`} className="wp-card-link">
                  <span className="wp-card-art">
                    <Image
                      src={entry.previewSrc}
                      alt={entry.alt}
                      width={entry.previewWidth}
                      height={entry.previewHeight}
                      sizes="(min-width: 1024px) 200px, (min-width: 768px) 30vw, 46vw"
                      className="wp-card-img"
                      loading="lazy"
                    />
                  </span>
                  <span className="wp-card-body">
                    <span className="wp-card-cat">{entry.category}</span>
                    <span className="wp-card-title">{entry.title}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </Container>
    </div>
  );
}
