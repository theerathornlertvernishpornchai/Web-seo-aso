import { Container } from "@/components/ui";
import { Breadcrumbs, JsonLd, PageIntro } from "@/components/editorial";
import { FaqBoard } from "@/components/faq-board";
import { faqs } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

export const metadata = pageMetadata({
  title: "คำถามที่พบบ่อย",
  description:
    "คำตอบเรื่องข้อมูลเว็บไซต์ ความเชื่อ วันพระ การดาวน์โหลด แนวทางเลข และผลสลากกินแบ่งรัฐบาล",
  path: "/faq",
});

export default function FaqPage() {
  return (
    <Container className="pb-12 sm:pb-16">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          url: absoluteUrl("/faq"),
          mainEntity: faqs.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: { "@type": "Answer", text: item.answer },
          })),
        }}
      />
      <Breadcrumbs items={[{ href: "/", label: "หน้าแรก" }, { label: "คำถามที่พบบ่อย" }]} />
      <div className="mt-8">
        <PageIntro
          eyebrow="คำถามที่พบบ่อย"
          title="คำถามที่พบบ่อย"
          lede="คำตอบสั้น ๆ เกี่ยวกับขอบเขตของเว็บ เครื่องมือมงคล วิธีอ่านแนวทางเลข และที่มาของผลรางวัล"
        />
      </div>
      <div className="mt-8">
        <FaqBoard />
      </div>
    </Container>
  );
}
