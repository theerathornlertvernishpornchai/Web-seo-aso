import { Container } from "@/components/ui";
import { ArticlesBoard } from "@/components/articles-board";
import { Breadcrumbs, PageIntro } from "@/components/editorial";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "บทความ",
  description:
    "บทความมงคลและไลฟ์สไตล์ 30 เรื่อง รวมวิธีทำบุญ สีประจำวัน การเดินทาง การดูแลใจ และหลักการตรวจแหล่งข้อมูล",
  path: "/articles",
});

export default function ArticlesPage() {
  return (
    <Container className="pb-12 sm:pb-16">
      <Breadcrumbs items={[{ href: "/", label: "หน้าแรก" }, { label: "บทความ" }]} />
      <div className="mt-8">
        <PageIntro
          eyebrow="บทความ"
          title="บทความมงคลและไลฟ์สไตล์"
          lede="คลังบทความต้นฉบับเรื่องทำบุญ สีประจำวัน การเดินทางไหว้พระ การดูแลใจ และวิธีอ่านข้อมูลอย่างมีวิจารณญาณ ค้นหาหรือเลือกหมวดเพื่ออ่านต่อได้"
        />
      </div>
      <div className="mt-8">
        <ArticlesBoard />
      </div>
    </Container>
  );
}
