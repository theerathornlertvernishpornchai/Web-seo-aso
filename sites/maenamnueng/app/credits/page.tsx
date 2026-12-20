import Image from "next/image";
import { Container } from "@/components/ui";
import { Breadcrumbs, PageIntro } from "@/components/editorial";
import { SiteFigure } from "@/components/site-figure";
import { aiArtList } from "@/lib/ai-art";
import { wallpapers } from "@/lib/mongkol";
import { placePhotos } from "@/lib/place-photos";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "ที่มาของภาพประกอบ",
  description:
    "หน้าประวัติใช้ภาพถ่ายจากคลังเว็บ ภาพประกอบหลักเป็นงานต้นฉบับ และไม่นำภาพข่าวจากสื่อมาเผยแพร่ซ้ำ",
  path: "/credits",
});

const figures = [
  { ...site.art.hero, caption: "ภาพประกอบต้นฉบับของคลังแม่น้ำหนึ่ง ใช้เป็นโลโก้ประกอบของเว็บ" },
  { ...site.art.sources, caption: "ใช้ประกอบหน้ากองบรรณาธิการและบทความวิธีตรวจแหล่ง" },
  { ...site.art.results, caption: "ภาพประกอบต้นฉบับที่ไม่ได้ใช้บนหน้าผลสลาก ตัวเลขผลรางวัลมาจากประกาศทางการเท่านั้น" },
  { ...site.art.editorial, caption: "ใช้ประกอบหน้าข่าวและบทความหลักการอ่านคลัง" },
];

const portraits = [
  {
    src: "/portrait-b.webp",
    alt: "แม่น้ำหนึ่งในชุดสีแดง ยิ้มและวางมือข้างใบหน้า",
    caption: "ภาพถ่ายจากคลังเว็บ ใช้เป็นภาพหลักของหน้าประวัติ",
  },
  {
    src: "/portrait-a.webp",
    alt: "ภาพบุคคลแม่น้ำหนึ่งในชุดกำมะหยี่สีแดง",
    caption: "ภาพถ่ายจากคลังเว็บ ใช้ประกอบข้อมูลประวัติ",
  },
];

export default function CreditsPage() {
  return (
    <Container className="pb-12 sm:pb-16">
      <Breadcrumbs items={[{ href: "/", label: "หน้าแรก" }, { label: "ที่มาของภาพ" }]} />
      <div className="mt-8">
        <PageIntro
          eyebrow="ที่มาของภาพ"
          title="ที่มาของภาพบนเว็บ"
          lede="หน้าประวัติใช้ภาพถ่ายจากคลังเว็บ หน้าพิกัดสายมูใช้ภาพถ่ายจริงจาก Wikimedia Commons พร้อมเครดิต และไม่นำภาพข่าวจากสำนักข่าวมาเผยแพร่ซ้ำ"
        />
      </div>
      <div className="mt-8 max-w-3xl space-y-4 leading-8 text-charcoal/80">
        <p>
          ประวัติสาธารณะยังอ้างสำนักข่าวตามหน้าประวัติ ภาพบุคคลบนหน้านั้นมาจากคลังเว็บ
          ไม่ได้นำภาพจากบทความข่าวมาใช้แทน การแยกภาพถ่ายและภาพประกอบออกจากข้อเท็จจริงช่วยให้ผู้อ่านไม่สับสนระหว่างภาพกับแหล่งข้อมูล
        </p>
        <p>ภาพประกอบบนเว็บไม่ได้หมายความว่าเจ้าตัวรับรองเว็บไซต์นี้</p>        <p>
          ถ้าข่าวจากฟีดมีภาพต้นทาง หน้านั้นจะแสดงภาพตามแหล่งข่าวและระบุชื่อแหล่งเมื่อมีข้อมูล
          ภาพประกอบของกองบรรณาธิการจะไม่ถูกใช้แทนภาพข่าว
        </p>
        <p>
          หน้าคลังภาพแสดงเฉพาะไฟล์ที่สถานะสิทธิ์เป็น APPROVED ภาพที่ยังไม่ได้รับสิทธิ์จะไม่ถูกนำขึ้นคลังภาพ
        </p>
      </div>
      <h2 className="mt-12 text-2xl font-semibold text-burgundy">ภาพถ่ายจากคลังเว็บ</h2>
      <ul className="mt-6 grid gap-8 md:grid-cols-2">
        {portraits.map((item) => (
          <li key={item.src}>
            <figure>
              <Image
                src={item.src}
                alt={item.alt}
                width={840}
                height={840}
                sizes="(min-width: 768px) 420px, 100vw"
                className="h-auto w-full border border-gold/50 bg-white"
              />
              <figcaption className="mt-3 text-sm leading-6 text-charcoal/60">{item.caption}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <h2 className="mt-12 text-2xl font-semibold text-burgundy">ภาพประกอบ</h2>
      <ul className="mt-6 grid gap-8 md:grid-cols-2">
        {aiArtList.map((item) => (
          <li key={item.src}>
            <figure>
              <Image
                src={item.src}
                alt={item.alt}
                width={item.width}
                height={item.height}
                sizes="(min-width: 768px) 420px, 100vw"
                className="h-auto w-full border border-gold/50 bg-white"
              />
              <figcaption className="mt-3 text-sm leading-6 text-charcoal/60">
                {item.caption}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <h2 className="mt-12 text-2xl font-semibold text-burgundy">ภาพถ่ายสถานที่จาก Wikimedia Commons</h2>
      <p className="mt-3 max-w-3xl leading-8 text-charcoal/80">
        ภาพพิกัดสายมูเป็นภาพถ่ายจริงจาก Wikimedia Commons ไม่ใช่ภาพสร้างด้วยระบบอัตโนมัติ
        ไฟล์ WebP ถูกย่อและแปลงจากต้นฉบับโดยไม่เพิ่มงานศิลปะ ภาพบางส่วนถ่ายในอดีต จึงไม่ใช้ยืนยันสภาพสถานที่ปัจจุบัน
      </p>
      <ul className="mt-6 grid gap-8 md:grid-cols-2">
        {placePhotos.map((item) => (
          <li key={item.id}>
            <figure>
              <Image
                src={item.src}
                alt={item.alt}
                width={item.width}
                height={item.height}
                sizes="(min-width: 768px) 420px, 100vw"
                className="h-auto w-full border border-gold/50 bg-white"
                loading="lazy"
              />
              <figcaption className="mt-3 text-sm leading-6 text-charcoal/60">
                {item.alt}
                <br />
                ภาพ: {item.photographer} ·{" "}
                <a href={item.licenseUrl} className="underline underline-offset-4" target="_blank" rel="noopener noreferrer">
                  {item.license}
                </a>
                {" · "}
                <a href={item.sourcePage} className="underline underline-offset-4" target="_blank" rel="noopener noreferrer">
                  หน้าภาพต้นฉบับ
                </a>
                {item.dateTaken ? ` · ${item.dateTaken}` : ""}
                <br />
                {item.modification}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <h2 className="mt-12 text-2xl font-semibold text-burgundy">วอลเปเปอร์</h2>
      <ul className="mt-6 grid gap-8 md:grid-cols-2">
        {wallpapers.map((item) => (
          <li key={item.src}>
            <figure>
              <Image
                src={item.src}
                alt={item.alt}
                width={item.width}
                height={item.height}
                sizes="(min-width: 768px) 420px, 100vw"
                className="h-auto w-full border border-gold/50 bg-white"
              />
              <figcaption className="mt-3 text-sm leading-6 text-charcoal/60">
                {item.title}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <h2 className="mt-12 text-2xl font-semibold text-burgundy">ภาพประกอบต้นฉบับของเว็บ</h2>
      <ul className="mt-6 grid gap-8 md:grid-cols-2">
        {figures.map((item) => (
          <li key={item.src}>
            <SiteFigure src={item.src} alt={item.alt} caption={item.caption} />
          </li>
        ))}
      </ul>
    </Container>
  );
}
