import { Container } from "@/components/ui";
import { Breadcrumbs, JsonLd, PageIntro } from "@/components/editorial";
import { faqs } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

export const metadata = pageMetadata({
  title: "คำถามที่พบบ่อย",
  description:
    "คำตอบเรื่องแนวทางเลข ผลสลากกินแบ่งรัฐบาล แหล่งอ้างอิง การค้นหา และพื้นที่โฆษณาบนเว็บแม่น้ำหนึ่ง",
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
          lede="คำตอบสั้น ๆ เกี่ยวกับขอบเขตของเว็บ วิธีอ่านแนวทางเลข และที่มาของผลรางวัล"
        />
      </div>
      <div className="mt-10 divide-y divide-gold/40 border-y border-gold/40">
        {faqs.map((item) => (
          <details key={item.question} className="group py-5" open>
            <summary className="cursor-pointer text-lg font-medium text-burgundy">
              {item.question}
            </summary>
            <p className="mt-3 max-w-3xl leading-8 text-charcoal/80">{item.answer}</p>
          </details>
        ))}
      </div>
    </Container>
  );
}
