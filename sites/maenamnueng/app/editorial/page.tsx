import Link from "next/link";
import { Container } from "@/components/ui";
import { Breadcrumbs, JsonLd, PageIntro } from "@/components/editorial";
import { SiteFigure } from "@/components/site-figure";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl, site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "กองบรรณาธิการและหลักการตรวจแหล่ง",
  description:
    "หลักการทำงานของกองบรรณาธิการเว็บแม่น้ำหนึ่ง การแยกข่าว แนวทางเลข และผลสลาก รวมถึงวิธีตรวจแหล่งก่อนเผยแพร่",
  path: "/editorial",
});

const principles = [
  {
    title: "แยกประเภทเนื้อหา",
    text: "ข่าวคือความเคลื่อนไหว แนวทางเลขคือบันทึกสิ่งที่เผยแพร่ก่อนงวด และผลรางวัลคือข้อเท็จจริงตามประกาศสำนักงานสลากกินแบ่งรัฐบาล",
  },
  {
    title: "ไม่ขึ้นเลขที่ไม่มีแหล่ง",
    text: "แนวทางเลขต้องมีชื่อแหล่ง วันที่เผยแพร่ งวดที่อ้างถึง และข้อความที่ยกมาได้ รายการที่ยังไม่ผ่านเกณฑ์จะไม่แสดงตัวเลข",
  },
  {
    title: "ไม่เขียนทับของเดิมให้ตรงผล",
    text: "แนวทางเลขที่เผยแพร่แล้วจะไม่ถูกแก้ให้ตรงกับผลรางวัล หน้าย้อนหลังเก็บลำดับเวลาก่อนและหลังวันประกาศ",
  },
  {
    title: "โฆษณาไม่กำหนดเนื้อหา",
    text: "พื้นที่โฆษณามีป้ายกำกับและไม่เปลี่ยนลำดับข่าว แนวทางเลข หรือตัวเลขผลรางวัล",
  },
];

export default function EditorialPage() {
  return (
    <Container className="pb-12 sm:pb-16">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          name: `กองบรรณาธิการ${site.name}`,
          url: absoluteUrl("/editorial"),
          description: "หลักการตรวจแหล่งและขอบเขตการเผยแพร่ของเว็บแม่น้ำหนึ่ง",
        }}
      />
      <Breadcrumbs items={[{ href: "/", label: "หน้าแรก" }, { label: "กองบรรณาธิการ" }]} />
      <div className="mt-8">
        <PageIntro
          eyebrow="กองบรรณาธิการ"
          title="หลักการตรวจแหล่งก่อนเผยแพร่"
          lede="หน้านี้บอกวิธีทำงานของเว็บ เพื่อให้ผู้อ่านตรวจได้ว่าข่าว แนวทางเลข และผลรางวัลมาจากที่ใด และเว็บไม่รับแทงหรือการันตีผล"
        />
      </div>
      <div className="mt-10 grid items-start gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <SiteFigure
          src={site.art.sources.src}
          alt={site.art.sources.alt}
          caption="ภาพประกอบต้นฉบับ ใช้แทนการนำภาพข่าวมาตกแต่งหน้าหลักการ"
        />
        <p className="leading-8 text-charcoal/80">
          กองบรรณาธิการแยกภาพประกอบของเว็บออกจากภาพข่าว ภาพหลักสร้างขึ้นสำหรับเว็บนี้
          ส่วนข้อเท็จจริงยังต้องเปิดแหล่งต้นทาง รายการภาพอยู่ที่หน้า ที่มาของภาพ
        </p>
      </div>
      <ul className="mt-10 grid gap-5 md:grid-cols-2">
        {principles.map((item) => (
          <li key={item.title} className="border border-gold/50 bg-white p-5">
            <h2 className="text-xl font-semibold text-burgundy">{item.title}</h2>
            <p className="mt-3 leading-8 text-charcoal/80">{item.text}</p>
          </li>
        ))}
      </ul>
      <div className="mt-10 flex flex-col gap-3 sm:flex-row">
        <Link href="/policy" className="text-sm text-ruby underline underline-offset-4">
          อ่านนโยบายการเผยแพร่
        </Link>
        <Link href="/about" className="text-sm text-ruby underline underline-offset-4">
          ดูประวัติสาธารณะพร้อมแหล่งข่าว
        </Link>
        <Link href="/credits" className="text-sm text-ruby underline underline-offset-4">
          ดูที่มาของภาพ
        </Link>
      </div>
    </Container>
  );
}
