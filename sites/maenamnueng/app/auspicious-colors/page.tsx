import { Suspense } from "react";
import Link from "next/link";
import { Breadcrumbs, JsonLd, PageIntro } from "@/components/editorial";
import { BirthColorFinder, ColorBoard } from "@/components/color-board";
import { BookIcon, CalendarIcon, CardsIcon, ImageIcon } from "@/components/icons";
import { Container } from "@/components/ui";
import { colorFaqs, colorGuides, colorSources, weekdayColorGuides } from "@/lib/colors";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

export const metadata = pageMetadata({
  title: "สีมงคลประจำวัน สีวันเกิด และสีกาลกิณี",
  description:
    "ดูสีมงคลประจำวันทั้ง 7 วัน สีวันเกิด พุธกลางคืน สีเดช ศรี กาลกิณี และวิธีใช้สีตามวัฒนธรรมไทย โดยไม่รับประกันโชคลาภ",
  path: "/auspicious-colors",
});

export default function AuspiciousColorsPage() {
  return (
    <Container className="pb-12 sm:pb-16">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          url: absoluteUrl("/auspicious-colors"),
          mainEntity: colorFaqs.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: { "@type": "Answer", text: item.answer },
          })),
        }}
      />
      <Breadcrumbs items={[{ href: "/", label: "หน้าแรก" }, { label: "สีมงคล" }]} />
      <div className="mt-8">
        <PageIntro
          eyebrow="สีมงคล"
          title="สีประจำวัน สีวันเกิด และสีกาลกิณี"
          lede="รวมสีที่ใช้บ่อยในปฏิทินไทย ทั้งสีของวันนี้ สีตามวันเกิด และสีที่ตำรานิยมเลี่ยง พร้อมวิธีใช้แบบของชิ้นเล็ก โดยไม่รับประกันโชคลาภ"
        />
      </div>

      <nav className="color-jump mt-6" aria-label="หัวข้อในหน้านี้">
        <a href="#today-color">สีวันนี้</a>
        <a href="#week-colors">สีทั้งสัปดาห์</a>
        <a href="#birth-color">สีวันเกิด</a>
        <a href="#kalakini">สีกาลกิณี</a>
        <a href="#how-to-use">วิธีใช้</a>
        <a href="#color-faq">คำถาม</a>
      </nav>

      <section id="today-color" className="mt-8">
        <Suspense fallback={<p className="text-sm text-charcoal/70">กำลังโหลดสีประจำวัน</p>}>
          <ColorBoard />
        </Suspense>
      </section>

      <section id="week-colors" className="mt-10">
        <h2 className="text-2xl font-semibold text-burgundy">สีประจำวันทั้งสัปดาห์</h2>
        <p className="mt-3 max-w-3xl leading-8 text-charcoal/80">
          ชุดนี้เป็นสีประจำวันที่ปฏิทินและสื่อไทยใช้กันทั่วไปในปัจจุบัน สีประจำวันดูจากวันที่จะใส่เสื้อ
          ไม่ได้ดูจากวันเกิด แหล่งเก่ายุครัตนโกสินทร์เคยใช้ชุดสีอื่น จึงไม่ควรยึดตารางเดียวเป็นกฎตายตัว
        </p>
        <div className="color-table-wrap mt-5">
          <table className="color-table">
            <thead>
              <tr>
                <th>วัน</th>
                <th>สีประจำวัน</th>
                <th>โทนที่ใช้แทนได้</th>
                <th>ดาวประจำวัน</th>
              </tr>
            </thead>
            <tbody>
              {weekdayColorGuides.map((item) => (
                <tr key={item.id}>
                  <td>วัน{item.day}</td>
                  <td>
                    <span className="color-swatch" style={{ background: item.hex }} aria-hidden="true" />
                    สี{item.name}
                  </td>
                  <td>{item.alsoCalled}</td>
                  <td>{item.planet}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="birth-color" className="mt-10">
        <Suspense fallback={<p className="text-sm text-charcoal/70">กำลังเตรียมตัวเลือกวันเกิด</p>}>
          <BirthColorFinder />
        </Suspense>
      </section>

      <section id="kalakini" className="mt-10">
        <h2 className="text-2xl font-semibold text-burgundy">สีวันเกิด เดช ศรี และกาลกิณี</h2>
        <p className="mt-3 max-w-3xl leading-8 text-charcoal/80">
          ตารางนี้ใช้ลำดับทักษา อาทิตย์ จันทร์ อังคาร พุธ เสาร์ พฤหัสบดี ราหู ศุกร์ แล้วอ่านสีเดช ศรี
          และกาลกิณีจากดาวในตำแหน่งนั้น คนเกิดพุธกลางคืนเริ่มนับที่ราหู จึงได้คนละชุดกับพุธกลางวัน
        </p>
        <div className="color-table-wrap mt-5">
          <table className="color-table">
            <thead>
              <tr>
                <th>วันเกิด</th>
                <th>สีประจำตัว</th>
                <th>สีเดช</th>
                <th>สีศรี</th>
                <th>สีกาลกิณี</th>
                <th>พระประจำวัน</th>
              </tr>
            </thead>
            <tbody>
              {colorGuides.map((item) => (
                <tr key={item.id}>
                  <td>
                    วัน{item.day}
                    {item.period ?? ""}
                  </td>
                  <td>
                    <span className="color-swatch" style={{ background: item.hex }} aria-hidden="true" />
                    สี{item.name}
                  </td>
                  <td>{item.decha}</td>
                  <td>{item.sri}</td>
                  <td>{item.kalakini}</td>
                  <td>{item.buddha}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="v3-callout mt-5 leading-7">
          สื่อบางเจ้าให้สีวันจันทร์เป็นขาวนวล สีกาลกิณีวันจันทร์เป็นส้ม หรือสีกาลกิณีวันศุกร์เป็นเขียวอ่อน
          ความต่างนี้เกิดจากตำราและการตีความคนละชุด หน้านี้จึงแสดงชุดที่ใช้บ่อย พร้อมบอกว่าแหล่งอื่นอาจไม่ตรงกัน
        </p>
      </section>

      <section id="how-to-use" className="mt-10">
        <h2 className="text-2xl font-semibold text-burgundy">ใช้สียังไงให้มีประโยชน์ในชีวิตจริง</h2>
        <ul className="mt-5 grid gap-4 md:grid-cols-2">
          <li className="v3-card">
            <h3 className="text-xl font-semibold text-burgundy">เริ่มจากของชิ้นเล็ก</h3>
            <p className="mt-3 leading-8 text-charcoal/80">
              ถ้าไม่อยากเปลี่ยนทั้งชุด ใช้ผ้าพันคอ กระเป๋า ถุงเท้า หรือเคสมือถือตามสีของวันได้
              วิธีนี้เข้ากับชุดทำงานและชุดนักเรียนได้ง่ายกว่า
            </p>
          </li>
          <li className="v3-card">
            <h3 className="text-xl font-semibold text-burgundy">แยกสีวันนี้กับสีวันเกิด</h3>
            <p className="mt-3 leading-8 text-charcoal/80">
              สีวันนี้ใช้กับวันในสัปดาห์ที่กำลังจะมาถึง ส่วนสีวันเกิดใช้กับตัวบุคคล
              คนเกิดวันอังคารจึงไม่จำเป็นต้องใส่สีชมพูทุกวัน เว้นแต่ต้องการใช้สีวันเกิดของตนเอง
            </p>
          </li>
          <li className="v3-card">
            <h3 className="text-xl font-semibold text-burgundy">ดูระเบียบสถานที่ก่อน</h3>
            <p className="mt-3 leading-8 text-charcoal/80">
              งานพิธี โรงเรียน ที่ทำงาน และวัดมีธรรมเนียมการแต่งกายของตัวเอง
              ความสุภาพและความปลอดภัยมาก่อนสีตามปฏิทิน
            </p>
          </li>
          <li className="v3-card">
            <h3 className="text-xl font-semibold text-burgundy">ใช้เป็นไอเดียแต่งตัว ไม่ใช่คำทำนาย</h3>
            <p className="mt-3 leading-8 text-charcoal/80">
              เลือกสีที่ใส่แล้วสบายใจและเข้ากับโอกาส สีไม่ได้รับประกันโชคลาภ การงาน หรือความสัมพันธ์
              หากแหล่งหนึ่งบอกให้เลี่ยงสีที่อีกแหล่งบอกว่าดี ให้ยึดความเหมาะสมของวันนั้นเป็นหลัก
            </p>
          </li>
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold text-burgundy">ที่มาของความเชื่อเรื่องสีมงคล</h2>
        <div className="mt-4 max-w-3xl space-y-4 leading-8 text-charcoal/80">
          <p>
            Thai PBS อธิบายว่าคนไทยคุ้นกับสีประจำวันเกิดมานาน และความเชื่อนี้ได้รับอิทธิพลจากศาสนาและโหราศาสตร์ที่รับมาจากอินเดีย
            ต่อมาสีเหลืองและสีทองเข้ามาเกี่ยวกับเครื่องนุ่งห่มของสงฆ์ ส่วนชื่อสีในภาษาไทยมีมากขึ้นในสมัยรัตนโกสินทร์
          </p>
          <p>
            ในกลอนสวัสดิรักษา สุนทรภู่แนะนำสีเครื่องแต่งกายยามออกรบคนละชุดกับปฏิทินปัจจุบัน เช่น วันจันทร์ใช้สีนวลข้าว
            และวันเสาร์ใช้สีดำ จึงเห็นได้ว่าสีมงคลไม่ใช่ชุดเดียวตลอดทุกยุค
          </p>
          <p>
            บทความเดียวกันยังชี้ว่าหลักธรรม เช่น อิทธิบาท 4 และสังคหวัตถุ 4 เป็นแนวปฏิบัติที่จับต้องได้กว่าการหวังผลจากสี
            หน้านี้จึงเก็บสีไว้เป็นข้อมูลวัฒนธรรมสำหรับเลือกใช้ตามความชอบ
          </p>
        </div>
      </section>

      <section id="color-faq" className="mt-10">
        <h2 className="text-2xl font-semibold text-burgundy">คำถามเรื่องสีมงคล</h2>
        <div className="mt-5 divide-y divide-gold/40 border-y border-gold/40">
          {colorFaqs.map((item) => (
            <details key={item.question} className="group py-5">
              <summary className="cursor-pointer text-lg font-medium text-burgundy">{item.question}</summary>
              <p className="mt-3 max-w-3xl leading-8 text-charcoal/80">{item.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold text-burgundy">แหล่งอ่านเพิ่มเติม</h2>
        <ul className="mt-4 grid gap-4">
          {colorSources.map((item) => (
            <li key={item.href} className="v3-card">
              <a href={item.href} className="text-ruby underline underline-offset-4" target="_blank" rel="noopener noreferrer">
                {item.label}
              </a>
              <p className="mt-2 leading-7 text-charcoal/75">{item.note}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold text-burgundy">ไปต่อเรื่องใกล้กัน</h2>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link href="/auspicious-calendar" className="btn-ghost">
            <CalendarIcon />
            ดูวันพระ
          </Link>
          <Link href="/wallpapers" className="btn-ghost">
            <ImageIcon />
            วอลเปเปอร์มงคล
          </Link>
          <Link href="/articles/enjoy-daily-colors" className="btn-ghost">
            <BookIcon />
            บทความเลือกสีประจำวัน
          </Link>
          <Link href="/horoscope" className="btn-ghost">
            <CardsIcon />
            ข้อคิดตามวันเกิด
          </Link>
        </div>
      </section>
    </Container>
  );
}
