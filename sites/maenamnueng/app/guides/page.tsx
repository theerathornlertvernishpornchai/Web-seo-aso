import { Suspense } from "react";
import { AdSlot, Container } from "@/components/ui";
import { Breadcrumbs, PageIntro } from "@/components/editorial";
import { GuideReviewSkeleton } from "@/components/fetch-loading";
import { GuidesBoard } from "@/components/guide-draw-board";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "แนวทางเลขที่เคยเผยแพร่",
  description:
    "ดูแนวทางเลขที่สื่อรายงานในชื่อแม่น้ำหนึ่งย้อนหลัง 6 งวด เทียบกับผลประกาศของสำนักงานสลากกินแบ่งรัฐบาล และเลื่อนดูงวดก่อนหน้า งวดปัจจุบัน และงวดถัดไปได้ในหน้าเดียว",
  path: "/guides",
});

export default function GuidesPage({
  searchParams,
}: {
  searchParams: Promise<{ draw?: string }>;
}) {
  return (
    <Container className="pb-12 sm:pb-16">
      <Breadcrumbs items={[{ href: "/", label: "หน้าแรก" }, { label: "แนวทางเลข" }]} />
      <div className="mt-8">
        <PageIntro
          eyebrow="แนวทางเลข"
          title="แนวทางเลขที่เคยเผยแพร่"
          lede="รวมแนวทางที่สื่อภายนอกรายงานไว้ก่อนวันออกรางวัล แล้วเทียบกับผลจริงในหน้าเดียว เลือกงวดย้อนกลับ ปัจจุบัน หรือถัดไปได้ทันที"
        />
      </div>
      <Suspense fallback={<GuideReviewSkeleton />}>
        <GuidesBoard searchParams={searchParams} />
      </Suspense>
      <div className="mt-8">
        <AdSlot slot="guides-inline" size="inline" />
      </div>
    </Container>
  );
}
