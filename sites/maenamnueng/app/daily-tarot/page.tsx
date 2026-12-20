import { Suspense } from "react";
import { Breadcrumbs, PageIntro } from "@/components/editorial";
import { TarotBoard } from "@/components/tarot-board";
import { Container } from "@/components/ui";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "ไพ่ประจำวันเพื่อทบทวนตัวเอง",
  description: "เปิดไพ่ประจำวันเพื่ออ่านข้อคิดและทบทวนตัวเอง ไม่ใช่การทำนายอนาคต",
  path: "/daily-tarot",
});

export default function DailyTarotPage() {
  return (
    <Container className="pb-12 sm:pb-16">
      <Breadcrumbs items={[{ href: "/", label: "หน้าแรก" }, { label: "ไพ่ประจำวัน" }]} />
      <div className="mt-8">
        <PageIntro
          eyebrow="ไพ่ประจำวัน"
          title="เปิดไพ่เพื่อข้อคิด"
          lede="ไพ่ประจำวันเลือกจากวันที่ปัจจุบัน จากชุด 22 ใบ เพื่อความบันเทิงและการทบทวนตัวเอง ไม่ทำนายอนาคต"
        />
      </div>
      <div className="mt-8">
        <Suspense fallback={<p className="text-sm text-charcoal/70">กำลังโหลดไพ่ประจำวัน</p>}>
          <TarotBoard />
        </Suspense>
      </div>
    </Container>
  );
}
