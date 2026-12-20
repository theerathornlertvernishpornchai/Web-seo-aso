import { Breadcrumbs, PageIntro } from "@/components/editorial";
import { SymbolsBoard } from "@/components/symbols-board";
import { Container } from "@/components/ui";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "สารานุกรมสิ่งมงคล",
  description: "สารานุกรมสิ่งมงคล 20 รายการ นำเสนอเชิงวัฒนธรรม ไม่ประเมินอิทธิฤทธิ์",
  path: "/sacred-symbols",
});

export default function SacredSymbolsPage() {
  return (
    <Container className="pb-12 sm:pb-16">
      <Breadcrumbs items={[{ href: "/", label: "หน้าแรก" }, { label: "สิ่งมงคล" }]} />
      <div className="mt-8">
        <PageIntro
          eyebrow="สิ่งมงคล"
          title="สารานุกรมสิ่งมงคล"
          lede="รวมสิ่งมงคล 20 รายการ นำเสนอเชิงวัฒนธรรม ไม่ประเมินอิทธิฤทธิ์ และไม่รับรองความแท้หรือมูลค่าของพระเครื่อง"
        />
      </div>
      <div className="mt-8">
        <SymbolsBoard />
      </div>
    </Container>
  );
}
