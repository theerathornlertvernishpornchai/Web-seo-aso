import { Container } from "@/components/ui";
import { ArticlesBoard } from "@/components/articles-board";
import { Breadcrumbs, PageIntro } from "@/components/editorial";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "บทความ",
  description:
    "บทความมงคล ไลฟ์สไตล์ และความรู้สลากกินแบ่งรัฐบาล รวมวิธีทำบุญ สีประจำวัน การตรวจแหล่งข้อมูล และวิธีตรวจผลรางวัลจากแหล่งทางการ",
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
          lede="คลังบทความต้นฉบับเรื่องทำบุญ สีประจำวัน การเดินทางไหว้พระ การดูแลใจ ความรู้สลากกินแบ่งรัฐบาล และวิธีอ่านข้อมูลอย่างมีวิจารณญาณ"
        />
      </div>
      <div className="mt-8">
        <ArticlesBoard />
      </div>
    </Container>
  );
}
