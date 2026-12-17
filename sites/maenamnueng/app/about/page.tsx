import Image from "next/image";
import { Breadcrumbs, JsonLd, PageIntro } from "@/components/editorial";
import { AdSlot, Container } from "@/components/ui";
import { profile } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl, site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "ประวัติและข้อมูล",
  description:
    "ประวัติสาธารณะของแม่น้ำหนึ่งตามที่ไทยเกอร์ ซานุก และสยามรัฐบันทึกไว้ รวมชื่อจริง จังหวัด และช่องทางที่สำนักข่าวอ้างถึง",
  path: "/about",
});

const facts = [
  { label: "ชื่อที่สำนักข่าวใช้", value: "ภิรดา ธนโชติจินดา" },
  { label: "ชื่อที่คนเรียก", value: "แม่น้ำหนึ่ง" },
  { label: "จังหวัด", value: "นครราชสีมา เคยอยู่ที่อำเภอด่านขุนทด" },
  { label: "วันเกิดตามไทยเกอร์", value: "19 ธันวาคม 2536" },
];

const chapters = [
  {
    title: "เป็นที่รู้จักจากการไลฟ์ให้เลข",
    text: "ซานุกแคมปัสวันที่ 10 มิถุนายน 2564 เขียนว่าเธอไลฟ์ผ่านเฟซบุ๊กเรื่องเลขเด็ดจนมีผู้ติดตามมากกว่า 4 แสนคน และเป็นที่พูดถึงในวันหวยออก ไทยเกอร์วันที่ 29 มีนาคม 2566 ระบุว่าจุดที่ทำให้ชื่อนี้ดังคือการให้แนวทางถูกถึง 8 งวดติด",
  },
  {
    title: "ทำบุญและเครื่องราง",
    text: "ทั้งซานุกและไทยเกอร์เขียนตรงกันว่าเธอโพสต์การทำบุญบ่อย ไทยเกอร์เสริมว่าก่อนเข้าวงการนี้ชีวิตค่อนข้างลำบาก และต่อมามีการขายเครื่องรางกับปี่เซียะ",
  },
  {
    title: "เพจและช่องทางที่ข่าวอ้าง",
    text: "ไทยเกอร์ระบุว่าเพจชื่อแม่น้ำหนึ่งถูกปิด แล้วช่วงที่เขียนข่าวใช้เพจภิรดา บุญนี้บารมีปู่ รวมถึงเฟซบุ๊กภิรดา ธนโชติจินดา และอินสตาแกรม @namnueng_prd สยามรัฐวันที่ 16 กุมภาพันธ์ 2565 ก็เรียกชื่อจริงชุดเดียวกัน",
  },
  {
    title: "ธุรกิจที่ไทยเกอร์ระบุชื่อ",
    text: "บทความเดียวกันระบุบริษัท 3 แห่ง คือ ภิรดา เครื่องรางความรวย 88, พี โคลทติ้ง ช็อป และแม่น้ำหนึ่ง 88 พร้อมตัวเลขมูลค่าทรัพย์สินปี 2564 มากกว่า 18.9 ล้านบาท ตามที่ไทยเกอร์เขียน",
  },
];

const sources = [
  { name: "ไทยเกอร์ เปิดประวัติ 29 มี.ค. 2566", href: "https://thethaiger.com/th/news/808638/" },
  { name: "ซานุกแคมปัส ทำความรู้จัก 10 มิ.ย. 2564", href: "https://www.sanook.com/campus/1405060/" },
  { name: "สยามรัฐ เปิดวาร์ป 16 ก.พ. 2565", href: "https://siamrath.co.th/variety/cbbc065d-caba-438c-aa68-323d68471d64" },
  { name: "คลิป แม่น้ำหนึ่งคือใคร", href: "https://www.youtube.com/watch?v=WO1WT34MyHA" },
];

export default function AboutPage() {
  return (
    <Container className="pb-12 sm:pb-16">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ProfilePage",
          name: `ประวัติ${site.name}`,
          url: absoluteUrl("/about"),
          mainEntity: {
            "@type": "Person",
            name: "ภิรดา ธนโชติจินดา",
            alternateName: [site.name, site.nameEn],
            description: profile.summary,
            image: absoluteUrl(site.portrait),
            homeLocation: "นครราชสีมา",
          },
        }}
      />
      <Breadcrumbs items={[{ href: "/", label: "หน้าแรก" }, { label: "ประวัติ" }]} />
      <div className="mt-8 grid items-start gap-10 lg:grid-cols-[0.72fr_1.28fr]">
        <figure>
          <Image
            src={site.portrait}
            alt={site.portraitAlt}
            width={840}
            height={840}
            sizes="(min-width: 1024px) 360px, 100vw"
            className="h-auto w-full border border-gold"
          />
          <figcaption className="mt-3 text-sm leading-6 text-charcoal/60">
            ภาพที่ใช้บนเว็บนี้เป็นภาพสาธารณะของแม่น้ำหนึ่ง ข้อเท็จจริงในหน้านี้ยกจากสำนักข่าว ไม่ได้กรอกจากคำบอกเล่าที่ไม่มีแหล่ง
          </figcaption>
        </figure>
        <div>
          <PageIntro eyebrow="สำนักข่าวบันทึกไว้" title="ภิรดา ธนโชติจินดา" lede={profile.summary} />
          <dl className="mt-8 grid gap-4 sm:grid-cols-2">
            {facts.map((item) => (
              <div key={item.label} className="border-t border-gold pt-3">
                <dt className="text-xs tracking-[0.16em] text-gold uppercase">{item.label}</dt>
                <dd className="mt-1 leading-7">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="mt-10">
        <AdSlot slot="about-inline" size="inline" />
      </div>

      <section className="mt-12 grid gap-8">
        {chapters.map((item) => (
          <article key={item.title} className="border-l-4 border-burgundy bg-ivory px-5 py-4">
            <h2 className="text-xl font-semibold text-burgundy">{item.title}</h2>
            <p className="mt-2 leading-8 text-charcoal/85">{item.text}</p>
          </article>
        ))}
      </section>

      <section className="mt-12 border border-gold/70 bg-white p-5">
        <h2 className="text-lg font-semibold">เรื่องที่ไทยเกอร์เขียนเพิ่ม และควรอ่านจากต้นฉบับ</h2>
        <p className="mt-2 leading-8 text-charcoal/80">
          บทความวันที่ 29 มีนาคม 2566 ยังเขียนถึงคดีโฆษณาลิงก์เว็บพนันที่ตำรวจเข้าตรวจค้นและการไปรับทราบข้อกล่าวหา รวมถึงชีวิตครอบครัวกับรุ่ง เชื้อแอบราช บุตร 3 คน และข่าวความสัมพันธ์กับฟิล์ม พงศธร คงเพชรศักดิ์ที่ไปออกรายการโหนกระแส หน้านี้ไม่ขยายความเรื่องส่วนตัวนั้นเอง อ่านลำดับเหตุการณ์ได้จากลิงก์ไทยเกอร์
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-lg font-semibold">แหล่งที่ใช้อ้าง</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {sources.map((item) => (
            <li key={item.href}>
              <a href={item.href} rel="noopener noreferrer" className="block border border-burgundy/20 px-4 py-3 hover:border-burgundy">
                {item.name}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </Container>
  );
}
