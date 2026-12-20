import { Breadcrumbs, JsonLd, PageIntro } from "@/components/editorial";
import { DreamsBoard } from "@/components/dreams-board";
import { AdSlot, Container } from "@/components/ui";
import { dreamNotice, dreams } from "@/lib/dreams";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

export const metadata = pageMetadata({
  title: "ทำนายฝันตามความเชื่อ",
  description: "อ่านความหมายฝันยอดนิยม 40 เรื่อง พร้อมแนวทางตัวเลขตามความเชื่อส่วนบุคคล ไม่ใช่การทำนายผลสลากและไม่รับประกันโชคลาภ",
  path: "/dreams",
});

export default function DreamsPage() {
  return (
    <Container className="pb-12 sm:pb-16">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "ทำนายฝันตามความเชื่อ",
          url: absoluteUrl("/dreams"),
          description: dreamNotice,
          inLanguage: "th",
          mainEntity: {
            "@type": "ItemList",
            numberOfItems: dreams.length,
            itemListElement: dreams.map((item, index) => ({
              "@type": "ListItem",
              position: index + 1,
              url: absoluteUrl(`/dreams/${item.slug}`),
              name: item.title,
            })),
          },
        }}
      />
      <Breadcrumbs items={[{ href: "/", label: "หน้าแรก" }, { label: "ทำนายฝัน" }]} />
      <div className="mt-8">
        <PageIntro eyebrow="ทำนายฝัน" title="ความหมายฝันตามความเชื่อ" lede={dreamNotice} />
      </div>
      <div className="mt-8">
        <DreamsBoard />
      </div>
      <div className="mt-8">
        <AdSlot slot="dreams-inline" size="inline" />
      </div>
    </Container>
  );
}
