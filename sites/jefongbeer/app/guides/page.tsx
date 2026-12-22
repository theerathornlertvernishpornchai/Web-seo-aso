import type { Metadata } from "next";
import Link from "next/link";
import { AdSlot } from "@/components/ad-slot";
import { EmptyState } from "@/components/v2";
import { GuideCard } from "@/components/v2/guide-card";
import { groupGuidesByDraw } from "@/lib/guides";
import { serializeJsonLd } from "@/lib/json-ld";
import { guides, site } from "@/lib/site";

const title = "แนวทางเลขที่บันทึกไว้";
const description = "ชุดตัวเลขของเจ๊ฟองเบียร์ที่สำนักข่าวบันทึกไว้ พร้อมงวด วันที่ และแหล่งอ้างอิง";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides" },
  openGraph: {
    title: `${title} | ${site.name}`,
    description,
    url: "/guides",
    type: "website",
    images: [{ url: site.portrait, alt: site.portraitAlt }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | ${site.name}`,
    description,
    images: [site.portrait],
  },
};

export default async function GuidesPage() {
  const { groups } = groupGuidesByDraw(guides);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "แนวทางที่บันทึกไว้",
    description,
    url: new URL("/guides", site.url).toString(),
    isPartOf: { "@type": "WebSite", name: site.name, url: site.url },
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "หน้าแรก", item: site.url },
        { "@type": "ListItem", position: 2, name: "แนวทาง", item: new URL("/guides", site.url).toString() },
      ],
    },
  };

  return (
    <main className="fbv2-guides-main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />
      <header className="fbv2-guides-head fbv2-guides-head-media">
        <div>
          <p className="fbv2-kicker">แนวทางเลข</p>
          <h1>แนวทางที่บันทึกไว้</h1>
          <p>หน้านี้เก็บสิ่งที่สำนักข่าวรายงานว่าเผยแพร่ในชื่อเจ๊ฟองเบียร์ ไม่ใช่ผลรางวัลและไม่ใช่คำแนะนำให้ซื้อสลาก</p>
        </div>
        <img src="/portrait-b.webp" alt="เจ๊ฟองเบียร์ ภาพประกอบหน้าแนวทาง" width={576} height={1024} />
      </header>

      <aside className="fbv2-guides-notice" aria-label="ข้อควรทราบ">
        <p>ตัวเลขเป็นแนวทางตามความเชื่อส่วนบุคคล ไม่การันตีผลรางวัล และไม่ใช่ประกาศของสำนักงานสลากกินแบ่งรัฐบาล</p>
        <p>
          ผลรางวัลยืนยันได้ที่สำนักงานสลากกินแบ่งรัฐบาลเท่านั้น ตรวจผลได้ที่ <Link href="/results">ตรวจผลสลาก</Link>
        </p>
      </aside>

      {groups.length > 1 ? (
        <nav className="fbv2-guides-index" aria-labelledby="guides-index-heading">
          <h2 id="guides-index-heading">งวดที่มีบันทึก</h2>
          <ul>
            {groups.map((group) => (
              <li key={group.id}>
                <a href={`#${group.id}`}>
                  {group.drawLabel ? `งวด ${group.drawLabel}` : "ไม่ระบุงวด"}
                  <span>{group.entries.length} รายการ</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}

      <AdSlot slot="guides-top" size="inline" />

      {groups.length === 0 ? (
        <EmptyState
          title="ยังไม่มีแนวทางที่บันทึกไว้"
          description="เมื่อมีชุดตัวเลขที่สำนักข่าวบันทึกพร้อมแหล่งอ้างอิง รายการจะปรากฏที่นี่"
          action={<Link href="/">กลับหน้าแรก</Link>}
        />
      ) : (
        groups.map((group) => (
          <section key={group.id} id={group.id} className="fbv2-guides-group" aria-labelledby={`${group.id}-heading`}>
            <div className="fbv2-guides-group-head">
              <div>
                <h2 id={`${group.id}-heading`}>
                  {group.drawLabel ? (
                    <>
                      งวด <time dateTime={group.drawIso ?? undefined}>{group.drawLabel}</time>
                    </>
                  ) : (
                    "ไม่ระบุงวด"
                  )}
                </h2>
                <p>{group.entries.length} รายการที่สื่อบันทึกไว้</p>
              </div>
              {group.resultsHref ? <Link href={group.resultsHref}>ตรวจผลทางการงวดนี้</Link> : null}
            </div>
            <ul className="fbv2-guides-grid">
              {group.entries.map((entry, index) => (
                <li key={`${entry.title}-${index}`}>
                  <GuideCard entry={entry} drawLabel={group.drawLabel} drawIso={group.drawIso} />
                </li>
              ))}
            </ul>
          </section>
        ))
      )}

      <section className="fbv2-guides-official" aria-labelledby="guides-official-heading">
        <h2 id="guides-official-heading">ผลรางวัลทางการ</h2>
        <p>ตัวเลขในหน้านี้เป็นบันทึกจากสื่อ ส่วนผลรางวัลดูจากประกาศของสำนักงานสลากกินแบ่งรัฐบาล</p>
        <ul>
          <li>
            <Link href="/results">ตรวจผลสลาก</Link>
          </li>
          <li>
            <Link href="/archive">ผลย้อนหลัง</Link>
          </li>
          <li>
            <a href={site.gloUrl} target="_blank" rel="noopener noreferrer">
              สำนักงานสลากกินแบ่งรัฐบาล
              <span className="fbv2-sr-only"> (เปิดในแท็บใหม่)</span>
            </a>
          </li>
        </ul>
      </section>
    </main>
  );
}
