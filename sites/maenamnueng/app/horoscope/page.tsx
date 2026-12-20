import { Suspense } from "react";
import { Breadcrumbs, PageIntro } from "@/components/editorial";
import { HoroscopeBoard } from "@/components/horoscope-board";
import { ReflectionBoard } from "@/components/reflection-board";
import { Container } from "@/components/ui";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "ดวงและข้อคิดประจำวัน",
  description: "เลือกวันเกิดและหัวข้อที่สนใจ เพื่ออ่านข้อคิดประจำวันสำหรับทบทวนตัวเอง",
  path: "/horoscope",
});

export default function HoroscopePage() {
  return (
    <Container className="pb-12 sm:pb-16">
      <Breadcrumbs items={[{ href: "/", label: "หน้าแรก" }, { label: "ดวงและข้อคิด" }]} />
      <div className="mt-8">
        <PageIntro
          eyebrow="ดวงและข้อคิด"
          title="ข้อคิดประจำวัน"
          lede="เลือกวันในสัปดาห์และหัวข้อที่สนใจ แล้วอ่านคลังข้อคิด 20 รายการ ข้อความนี้ใช้ทบทวนตัวเอง ไม่ใช่คำทำนาย และไม่รับประกันผลลัพธ์"
        />
      </div>
      <div className="mt-8">
        <Suspense fallback={<p className="text-sm text-charcoal/70">กำลังโหลดข้อคิดประจำวัน</p>}>
          <HoroscopeBoard />
        </Suspense>
      </div>
      <ReflectionBoard />
    </Container>
  );
}
