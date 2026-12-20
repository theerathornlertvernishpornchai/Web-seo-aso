import Link from "next/link";
import { Container } from "@/components/ui";
import { Breadcrumbs, JsonLd, PageIntro } from "@/components/editorial";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl, site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "ติดต่อและช่องทางที่ตรวจสอบได้",
  description:
    "ช่องทางติดต่อเว็บแม่น้ำหนึ่ง ขอบเขตบริการ และแหล่งที่ควรใช้ตรวจผลสลากกับประวัติสาธารณะ",
  path: "/contact",
});

const channels = [
  {
    title: "ผลสลากกินแบ่งรัฐบาล",
    text: "ใช้ประกาศของสำนักงานสลากกินแบ่งรัฐบาลเป็นแหล่งผลรางวัล หน้าผลสลากของเว็บนี้สรุปช่องที่คนค้นบ่อยและลิงก์ไปยังหน่วยงาน",
    href: site.gloUrl,
    label: site.gloName,
    external: true,
  },
  {
    title: "ประวัติสาธารณะ",
    text: "ข้อมูลบุคคลบนเว็บนี้อ้างบทสัมภาษณ์และรายงานข่าว หน้าประวัติมีลิงก์ไปยังต้นฉบับ",
    href: "/about",
    label: "เปิดหน้าประวัติ",
    external: false,
  },
  {
    title: "ข้อสงสัยเรื่องแหล่งข่าวหรือแนวทางเลข",
    text: "หากพบรายการที่แหล่งไม่ตรง วันที่ไม่ชัด หรืองวดไม่ตรง ให้ใช้หน้าค้นหาและหน้านโยบายประกอบ เว็บจะไม่เติมเลขที่ไม่มีต้นทาง",
    href: "/policy",
    label: "อ่านนโยบายการเผยแพร่",
    external: false,
  },
];

export default function ContactPage() {
  return (
    <Container className="pb-12 sm:pb-16">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: `ติดต่อ${site.name}`,
          url: absoluteUrl("/contact"),
        }}
      />
      <Breadcrumbs items={[{ href: "/", label: "หน้าแรก" }, { label: "ติดต่อ" }]} />
      <div className="mt-8">
        <PageIntro
          eyebrow="ติดต่อ"
          title="ช่องทางที่ตรวจสอบได้"
          lede="เว็บนี้เป็นคลังข่าว แนวทางเลขที่เผยแพร่แล้ว และผลสลากกินแบ่งรัฐบาล ไม่มีหน้าสำหรับรับแทง ขายสลาก หรือรับชำระเงิน"
        />
      </div>
      <ul className="mt-10 grid gap-5">
        {channels.map((item) => (
          <li key={item.title} className="border border-gold/50 bg-white p-5">
            <h2 className="text-xl font-semibold text-burgundy">{item.title}</h2>
            <p className="mt-3 leading-8 text-charcoal/80">{item.text}</p>
            {item.external ? (
              <a
                href={item.href}
                className="mt-3 inline-block text-sm text-ruby underline underline-offset-4"
                rel="noopener noreferrer"
                target="_blank"
              >
                {item.label}
              </a>
            ) : (
              <Link href={item.href} className="mt-3 inline-block text-sm text-ruby underline underline-offset-4">
                {item.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </Container>
  );
}
