import type { Metadata } from "next";
import { Breadcrumbs, PageIntro } from "@/components/editorial";
import { PlacesBoard } from "@/components/places-board";
import { Container } from "@/components/ui";
import { coverForPlace } from "@/lib/place-photos";
import { pageMetadata } from "@/lib/seo";

const cover = coverForPlace("wat-saman-rattanaram");
const baseMetadata = pageMetadata({
  title: "พิกัดสายมูและสถานที่ศักดิ์สิทธิ์",
  description: "ค้นหาวัดและสถานที่ขอพรตามจังหวัดและหมวดหมู่ พร้อมภาพถ่ายจริง แผนที่ และแหล่งข้อมูลจาก ททท.",
  path: "/sacred-places",
});

export const metadata: Metadata = {
  ...baseMetadata,
  openGraph: {
    ...baseMetadata.openGraph,
    images: cover
      ? [{ url: cover.src, width: cover.width, height: cover.height, alt: cover.alt }]
      : baseMetadata.openGraph?.images,
  },
};

export default function SacredPlacesPage() {
  return (
    <Container className="pb-12 sm:pb-16">
      <Breadcrumbs items={[{ href: "/", label: "หน้าแรก" }, { label: "พิกัดสายมู" }]} />
      <div className="mt-8">
        <PageIntro
          eyebrow="พิกัดสายมู"
          title="สถานที่ทำบุญและขอพร"
          lede="ค้นหาตามชื่อ จังหวัด หรือหมวดหมู่ แล้วเปิดแผนที่เพื่อวางแผนเดินทาง ภาพถ่ายจริงมีเครดิตผู้ถ่ายและสัญญาอนุญาต ภาพบางส่วนถ่ายในอดีต จึงไม่ใช้ยืนยันสภาพสถานที่หรือเวลาเปิดทำการปัจจุบัน"
        />
      </div>
      <div className="mt-8">
        <PlacesBoard />
      </div>
    </Container>
  );
}
