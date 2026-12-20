import { Breadcrumbs, PageIntro } from "@/components/editorial";
import { PrayerList } from "@/components/prayer-list";
import { Container } from "@/components/ui";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "บทสวดมนต์และความหมาย",
  description: "บทสวดมนต์ที่ใช้บ่อย 20 รายการ พร้อมคำอธิบาย แหล่งที่มา และปุ่มคัดลอก",
  path: "/prayers",
});

export default function PrayersPage() {
  return (
    <Container className="pb-12 sm:pb-16">
      <Breadcrumbs items={[{ href: "/", label: "หน้าแรก" }, { label: "บทสวดมนต์" }]} />
      <div className="mt-8">
        <PageIntro
          eyebrow="บทสวดมนต์"
          title="บทสวดและความหมาย"
          lede="มีบทสวดและข้อความตั้งใจ 20 รายการ คัดลอกได้ และแยกบทสวดดั้งเดิมออกจากข้อความที่เรียบเรียงใหม่"
        />
      </div>
      <div className="mt-8">
        <PrayerList />
      </div>
    </Container>
  );
}
