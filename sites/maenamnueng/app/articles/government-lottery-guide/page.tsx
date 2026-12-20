import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AdSlot, Container } from "@/components/ui";
import { Breadcrumbs, JsonLd } from "@/components/editorial";
import { ShareBar } from "@/components/share-bar";
import {
  gloGuideCover,
  gloGuideDescription,
  gloGuideFaqs,
  gloGuideFigures,
  gloGuidePath,
  gloGuidePublishedAt,
  gloGuideRelated,
  gloGuideSources,
  gloGuideTitle,
  gloGuideToc,
  gloGuideUpdatedAt,
  gloGuideUpdatedLabel,
  l6PrizeRows,
  n3PrizeRows,
} from "@/lib/government-lottery-guide";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl, site } from "@/lib/site";
import styles from "./guide.module.css";

const baseMetadata = pageMetadata({
  title: gloGuideTitle,
  description: gloGuideDescription,
  path: gloGuidePath,
  type: "article",
  publishedTime: gloGuidePublishedAt,
});

export const metadata: Metadata = {
  ...baseMetadata,
  openGraph: {
    ...baseMetadata.openGraph,
    images: [
      {
        url: gloGuideCover.src,
        width: gloGuideCover.width,
        height: gloGuideCover.height,
        alt: gloGuideCover.alt,
      },
    ],
  },
  twitter: {
    ...baseMetadata.twitter,
    images: [gloGuideCover.src],
  },
};

function Ref({ id }: { id: string }) {
  const index = gloGuideSources.findIndex((item) => item.id === id) + 1;
  return (
    <a className={styles.ref} href={`#${id}`}>
      [{index}]
    </a>
  );
}

function TocNav({ label }: { label: string }) {
  return (
    <nav aria-label={label}>
      {gloGuideToc.map((item) => (
        <a key={item.href} href={item.href}>
          {item.label}
        </a>
      ))}
    </nav>
  );
}

export default function GovernmentLotteryGuidePage() {
  const pageUrl = absoluteUrl(gloGuidePath);

  return (
    <Container className={styles.page}>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Article",
              "@id": `${pageUrl}#article`,
              headline: gloGuideTitle,
              description: gloGuideDescription,
              datePublished: gloGuidePublishedAt,
              dateModified: gloGuideUpdatedAt,
              inLanguage: "th-TH",
              image: absoluteUrl(gloGuideCover.src),
              author: { "@type": "Organization", name: site.name },
              publisher: { "@type": "Organization", name: site.name, url: absoluteUrl("/") },
              mainEntityOfPage: pageUrl,
              citation: gloGuideSources.map((source) => source.url),
            },
            {
              "@type": "FAQPage",
              "@id": `${pageUrl}#faq`,
              mainEntity: gloGuideFaqs.map((item) => ({
                "@type": "Question",
                name: item.question,
                acceptedAnswer: { "@type": "Answer", text: item.answer },
              })),
            },
          ],
        }}
      />
      <Breadcrumbs
        items={[
          { href: "/", label: "หน้าแรก" },
          { href: "/articles", label: "บทความ" },
          { label: gloGuideTitle },
        ]}
      />

      <section className={styles.hero} aria-labelledby="headline">
        <div className={styles.heroCopy}>
          <p className={styles.kicker}>ความรู้สลากกินแบ่งรัฐบาล</p>
          <h1 id="headline">{gloGuideTitle}</h1>
          <p className={styles.lede}>
            รวมความรู้พื้นฐานเรื่องประเภทสลาก โครงสร้างรางวัล วิธีอ่านหมายเลข และวิธีตรวจผลจากประกาศของสำนักงานสลากกินแบ่งรัฐบาล
            เพื่อให้อ่านข้อมูลได้ครบโดยไม่ต้องพึ่งแหล่งที่ไม่มีวันที่หรืองวด
          </p>
          <div className={styles.heroActions}>
            <a className={styles.button} href="#how-to-check">
              ดูวิธีตรวจผล
            </a>
            <a className={styles.buttonGhost} href="#ticket-types">
              ดูประเภทสลาก
            </a>
          </div>
        </div>
        <figure className={styles.heroMedia}>
          <Image
            src={gloGuideCover.src}
            alt={gloGuideCover.alt}
            width={gloGuideCover.width}
            height={gloGuideCover.height}
            sizes="(min-width: 768px) 42vw, 100vw"
            preload
          />
          <figcaption>{gloGuideCover.caption}</figcaption>
        </figure>
      </section>

      <p className={styles.meta}>
        <span>โดย กองบรรณาธิการ</span>
        <time dateTime={gloGuidePublishedAt}>เผยแพร่ {gloGuideUpdatedLabel}</time>
        <time dateTime={gloGuideUpdatedAt}>อัปเดต {gloGuideUpdatedLabel}</time>
        <a href="#sources">อ่านแหล่งอ้างอิง</a>
      </p>

      <p className={styles.notice}>
        บทความนี้ให้ความรู้เพื่อเข้าใจประเภทสลากและวิธีตรวจผลจากแหล่งทางการ ไม่ชักชวนให้ซื้อสลาก ไม่ทำนายเลข
        และไม่รับประกันรางวัล ผลที่ใช้อ้างอิงได้คือประกาศของสำนักงานสลากกินแบ่งรัฐบาลเท่านั้น
      </p>

      <div className="mt-5">
        <ShareBar
          title={gloGuideTitle}
          text={gloGuideDescription}
          url={pageUrl}
          bookmarkId="article:government-lottery-guide"
          speakText={`${gloGuideTitle}\n${gloGuideDescription}`}
        />
      </div>

      <div className="mt-6">
        <AdSlot slot="article-inline" size="inline" />
      </div>

      <details className={styles.mobileToc}>
        <summary>สารบัญบทความ</summary>
        <TocNav label="สารบัญมือถือ" />
      </details>

      <div className={styles.layout}>
        <aside className={styles.toc}>
          <strong>สารบัญ</strong>
          <TocNav label="สารบัญบทความ" />
        </aside>

        <article aria-label={gloGuideTitle}>
          <section className={styles.section} id="what-is">
            <h2>สลากกินแบ่งรัฐบาลคืออะไร</h2>
            <p>
              สลากกินแบ่งรัฐบาลเป็นสลากที่สำนักงานสลากกินแบ่งรัฐบาลออกและประกาศผลรางวัลอย่างเป็นทางการ
              ประชาชนใช้หมายเลขบนสลากเทียบกับผลที่หน่วยงานประกาศในแต่ละงวด
              บทความนี้จึงเริ่มจากชื่อหน่วยงาน วันงวด และประเภทสลาก ก่อนไปถึงวิธีตรวจ
              <Ref id="s1" /> <Ref id="s2" />
            </p>
            <p>
              สิ่งที่ควรแยกตั้งแต่ต้นมีสามชั้น ชั้นแรกคือประเภทสลาก ชั้นที่สองคือผลรางวัลที่ประกาศแล้ว
              และชั้นที่สามคือข่าวหรือความเห็นที่คนพูดถึงก่อนหรือหลังงวด
              ถ้าอ่านปนกัน จะตรวจไม่ได้ว่าข้อความนั้นเป็นผลจริงหรือเป็นเพียงการคาดเดา
            </p>
            <p>
              หน้านี้ไม่ใช่ช่องทางจำหน่ายสลาก และไม่ใช่คำแนะนำให้ซื้อ
              จุดประสงค์คือให้ผู้อ่านรู้ว่าต้องดูอะไร เมื่อมีคนส่งผลรางวัลมาให้ หรือเมื่อต้องการตรวจหมายเลขด้วยตนเอง
            </p>
          </section>

          <section className={styles.section} id="ticket-types">
            <h2>ประเภทสลากที่ควรรู้จัก</h2>
            <figure className={styles.figure}>
              <Image
                src={gloGuideFigures.types.src}
                alt={gloGuideFigures.types.alt}
                width={gloGuideFigures.types.width}
                height={gloGuideFigures.types.height}
                sizes="(min-width: 1024px) 720px, 100vw"
                className="h-auto w-full"
              />
              <figcaption>{gloGuideFigures.types.caption}</figcaption>
            </figure>
            <p>
              สำนักงานสลากกินแบ่งรัฐบาลมีผลิตภัณฑ์มากกว่าหนึ่งแบบ
              การตรวจผลจึงต้องรู้ก่อนว่าหมายเลขที่ถืออยู่เป็นสลากประเภทใด
              เพราะจำนวนหลัก วิธีจับคู่รางวัล และที่มาของเงินรางวัลไม่เหมือนกัน
              <Ref id="s5" />
            </p>

            <h3>สลากตัวเลข 6 หลัก</h3>
            <p>
              สลากแบบที่คนส่วนใหญ่เรียกว่าสลากกินแบ่งรัฐบาลใช้หมายเลข 6 หลัก ตั้งแต่ 000000 ถึง 999999
              จัดเป็นชุด ชุดละ 1 ล้านฉบับ ราคาจำหน่ายตามประกาศของหน่วยงานคือฉบับละ 80 บาท
              มีทั้งแบบใบและแบบดิจิทัลที่ใช้โครงสร้างรางวัลชุดเดียวกัน
              <Ref id="s1" /> <Ref id="s5" />
            </p>
            <p>
              สลากประเภทนี้เป็นแบบไม่สมทบเงินรางวัล หากงวดใดไม่มีผู้ถูกรางวัลในประเภทใด
              เงินรางวัลส่วนนั้นให้นำส่งเป็นรายได้แผ่นดินตามหลักเกณฑ์ที่ประกาศไว้
            </p>

            <h3>สลากตัวเลข 3 หลัก หรือ N3</h3>
            <p>
              สลาก N3 ใช้หมายเลข 3 หลัก ตั้งแต่ 000 ถึง 999 จำหน่ายในรูปแบบดิจิทัล
              ผู้ซื้อเลือกหมายเลขได้ และทุกการซื้อหนึ่งรายการจะมีหมายเลขรางวัลพิเศษกำกับอีกหนึ่งชุด
              เงินรางวัลคิดเป็นสัดส่วนของยอดจำหน่ายในงวดนั้น จึงไม่ใช่จำนวนเงินคงที่แบบสลาก 6 หลัก
              <Ref id="s5" />
            </p>
            <p>
              ผลของ N3 อ้างอิงจากการออกรางวัลสลาก 6 หลักในงวดเดียวกัน
              สามตรงและสามสลับหลักใช้เลขท้าย 3 ตัวของรางวัลที่ 1 ส่วนสองตรงใช้ผลเลขท้าย 2 ตัว
              รางวัลพิเศษออกภายหลังจากการออกรางวัลสลาก 6 หลักเสร็จ
            </p>

            <h3>สลากการกุศล</h3>
            <p>
              สลากการกุศลเป็นคนละประเภทกับสลากกินแบ่งรัฐบาล แม้จะมีการออกรางวัลและตรวจผลได้เช่นกัน
              จุดที่ต่างชัดคืออายุความรับเงิน 10 ปี และผู้รับเงินต้องชำระภาษีเงินได้หัก ณ ที่จ่ายร้อยละ 1
              ขณะที่สลากกินแบ่งรัฐบาลใช้อายุความ 2 ปี และคิดค่าอากรแสตมป์แทน
              <Ref id="s3" />
            </p>
          </section>

          <section className={styles.section} id="l6-prizes">
            <h2>โครงสร้างรางวัลของสลาก 6 หลัก</h2>
            <p>
              ตารางด้านล่างใช้ตั้งแต่งวดวันที่ 1 กันยายน 2560 เป็นต้นไป สำหรับสลาก 1 ชุดที่มี 1 ล้านฉบับ
              หากจำหน่ายหมด ทั้งชุดมี 14,168 รางวัล รวมเป็นเงิน 48,000,000 บาท
              ตัวเลขนี้เป็นเกณฑ์ของหน่วยงาน ไม่ใช่คำรับรองว่าทุกงวดจะจ่ายเต็มตามตาราง
              <Ref id="s1" />
            </p>
            <p className={styles.tableHint}>เลื่อนตารางไปด้านข้างเพื่อดูคอลัมน์ที่เหลือ</p>
            <div className={styles.tableWrap}>
              <table className={styles.table}>
                <caption>รางวัลสลากกินแบ่งรัฐบาลแบบ 6 หลัก เมื่อจำหน่ายหมดทั้งชุด</caption>
                <thead>
                  <tr>
                    <th scope="col">ประเภทรางวัล</th>
                    <th scope="col">จำนวน</th>
                    <th scope="col">เงินรางวัลต่อฉบับ</th>
                    <th scope="col">วิธีถูกโดยสรุป</th>
                  </tr>
                </thead>
                <tbody>
                  {l6PrizeRows.map((row) => (
                    <tr key={row.name}>
                      <th scope="row">{row.name}</th>
                      <td>{row.count}</td>
                      <td>{row.amount}</td>
                      <td>{row.match}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              ถ้าสลากในชุดจำหน่ายไม่หมด เงินรางวัลแต่ละประเภทจะลดลงตามส่วน
              ผู้ตรวจจึงต้องอ่านประกาศของงวดนั้น ไม่ใช้ตัวเลขในตารางนี้แทนผลที่จ่ายจริง
            </p>
            <p>
              รางวัลที่ 2 ถึงรางวัลที่ 5 มีหลายหมายเลขในงวดเดียว
              หน้าผลสลากของเว็บนี้สรุปช่องที่คนค้นบ่อย ส่วนรายการเต็มให้อ่านจากประกาศของสำนักงานสลากกินแบ่งรัฐบาล
            </p>
          </section>

          <section className={styles.section} id="n3-prizes">
            <h2>โครงสร้างรางวัลของสลาก N3</h2>
            <p>
              สลาก N3 จัดสรรเงินรางวัลร้อยละ 60 ของยอดจำหน่ายในแต่ละงวด แล้วแบ่งตามสัดส่วนของแต่ละประเภทรางวัล
              จำนวนเงินต่อรางวัลจึงเปลี่ยนได้ทุกงวด ขึ้นกับยอดจำหน่ายและจำนวนผู้ถูกรางวัล
              <Ref id="s5" />
            </p>
            <p className={styles.tableHint}>เลื่อนตารางไปด้านข้างเพื่อดูคอลัมน์ที่เหลือ</p>
            <div className={styles.tableWrap}>
              <table className={styles.table}>
                <caption>ประเภทรางวัลสลาก N3 และสัดส่วนเงินรางวัล</caption>
                <thead>
                  <tr>
                    <th scope="col">ประเภทรางวัล</th>
                    <th scope="col">สัดส่วนเงินรางวัล</th>
                    <th scope="col">หลักการจับคู่</th>
                  </tr>
                </thead>
                <tbody>
                  {n3PrizeRows.map((row) => (
                    <tr key={row.name}>
                      <th scope="row">{row.name}</th>
                      <td>{row.share}</td>
                      <td>{row.rule}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              หากงวดใดไม่มีผู้ถูกรางวัล N3 เงินรางวัลของงวดนั้นจะสมทบไปจ่ายในงวดถัดไปอีก 1 งวด
              หากยังไม่มีผู้ถูกรางวัลอีก จึงนำส่งเป็นรายได้แผ่นดินตามหลักเกณฑ์ที่ประกาศไว้
              <Ref id="s5" />
            </p>
            <p>
              เมื่ออ่านข่าวที่ระบุเงินรางวัล N3 ให้ดูวันที่งวดทุกครั้ง
              ตัวเลขของงวดหนึ่งใช้แทนอีกงวดไม่ได้ เพราะยอดจำหน่ายไม่เท่ากัน
            </p>
          </section>

          <section className={styles.section} id="draw-schedule">
            <h2>วันออกรางวัลและการเลื่อนงวด</h2>
            <p>
              สำนักงานสลากกินแบ่งรัฐบาลออกรางวัลเดือนละ 2 ครั้ง ตามปกติคือวันที่ 1 และวันที่ 16
              มีข้อยกเว้นที่หน่วยงานประกาศไว้ ได้แก่ วันขึ้นปีใหม่ออกวันที่ 30 ธันวาคม วันครูออกวันที่ 17 มกราคม
              และวันแรงงานออกวันที่ 2 พฤษภาคม หากวันออกรางวัลตรงกับวันสำคัญทางศาสนา หน่วยงานจะเลื่อนวันและประกาศให้ทราบ
              <Ref id="s2" />
            </p>
            <p>
              การถ่ายทอดผลเริ่มเวลา 14.30 น. และใช้เวลาประมาณถึง 16.00 น.
              ช่องทางที่หน่วยงานระบุ ได้แก่ สถานีโทรทัศน์ เว็บไซต์ glo.or.th แอป GLO Lottery official
              LINE TODAY และสถานีวิทยุกระจายเสียงแห่งประเทศไทย
              <Ref id="s2" />
            </p>
            <p>
              อุปกรณ์ออกรางวัลที่หน่วยงานระบุในปัจจุบันมีสามกลุ่ม คืออุปกรณ์นนทรี 1 สำหรับเลขหน้า 3 ตัว เลขท้าย 3 ตัว
              เลขท้าย 2 ตัว และรางวัลที่ 1 อุปกรณ์มัลติพิกสำหรับรางวัลที่ 2 และ 3 และวงล้อสำหรับรางวัลที่ 4 และ 5
              การออกรางวัลมีสักขีพยานจากหลายภาคส่วนร่วมในแต่ละงวด
              <Ref id="s2" />
            </p>
            <p>
              บนเว็บนี้ วันที่งวดยึดรายการของสำนักงานสลากกินแบ่งรัฐบาล
              หากงวดเลื่อนวัน หน้าผลและปฏิทินต้องตามวันที่ใหม่ ไม่ค้างวันที่เดิมไว้ข้างผลล่าสุด
            </p>
          </section>

          <section className={styles.section} id="how-to-check">
            <h2>วิธีตรวจผลรางวัลจากแหล่งทางการ</h2>
            <figure className={styles.figure}>
              <Image
                src={gloGuideFigures.check.src}
                alt={gloGuideFigures.check.alt}
                width={gloGuideFigures.check.width}
                height={gloGuideFigures.check.height}
                sizes="(min-width: 1024px) 720px, 100vw"
                className="h-auto w-full"
              />
              <figcaption>{gloGuideFigures.check.caption}</figcaption>
            </figure>
            <p>
              การตรวจที่ได้ผลคือการเทียบหมายเลขกับประกาศของงวดนั้น ไม่ใช่การเทียบกับโพสต์ที่ไม่มีวันที่
              สำนักงานสลากกินแบ่งรัฐบาลระบุช่องทางตรวจด้วยตนเองไว้ดังนี้
              <Ref id="s2" />
            </p>
            <ol className={styles.steps}>
              <li>
                <span>1</span>
                <div>
                  <strong>เลือกงวดให้ตรง</strong>
                  <p>ใช้วันที่ออกรางวัลของสลากฉบับนั้น ไม่ใช้คำว่า งวดนี้ โดยไม่มีวันที่</p>
                </div>
              </li>
              <li>
                <span>2</span>
                <div>
                  <strong>แยกประเภทสลาก</strong>
                  <p>สลาก 6 หลักกับสลาก N3 ใช้ช่องผลคนละชุด แม้จะออกในวันเดียวกัน</p>
                </div>
              </li>
              <li>
                <span>3</span>
                <div>
                  <strong>เปิดประกาศทางการ</strong>
                  <p>
                    ตรวจได้ที่{" "}
                    <a href="https://www.glo.or.th/mission/reward-payment/check-reward" rel="noopener noreferrer" target="_blank">
                      หน้าตรวจผลของสำนักงานสลากกินแบ่งรัฐบาล
                    </a>{" "}
                    แอป GLO Lottery official หรือ LINE Official Account ของหน่วยงาน
                  </p>
                </div>
              </li>
              <li>
                <span>4</span>
                <div>
                  <strong>เทียบให้ครบทุกช่องที่เกี่ยวข้อง</strong>
                  <p>สลาก 6 หลักต้องดูทั้งรางวัลเลขเต็ม เลขหน้า 3 ตัว เลขท้าย 3 ตัว และเลขท้าย 2 ตัว</p>
                </div>
              </li>
            </ol>

            <h3>ตรวจบนเว็บไซต์สำนักงานสลากกินแบ่งรัฐบาล</h3>
            <p>
              หน้าตรวจผลของหน่วยงานให้เลือกงวด แล้วกรอกหมายเลข 6 หลัก
              ระบบจะแสดงว่าหมายเลขนั้นตรงกับรางวัลใดหรือไม่
              หน่วยงานระบุด้วยว่าข้อมูลบนเว็บอาจคลาดเคลื่อนได้ จึงควรตรวจซ้ำกับประกาศที่สมบูรณ์อีกครั้ง
              <Ref id="s1" />
            </p>

            <h3>ตรวจบนหน้าผลสลากของเว็บนี้</h3>
            <p>
              หน้า <Link href="/results">ผลสลากกินแบ่งรัฐบาล</Link> ดึงผลจากระบบของสำนักงานสลากกินแบ่งรัฐบาล
              แล้วให้เลือกงวดและกรอกหมายเลขได้ในหน้าเดียว
              หากดึงประกาศไม่สำเร็จ หน้าจะแจ้งว่าไม่มีข้อมูล และจะไม่ใส่เลขแทน
            </p>
            <p>
              หน้านี้ใช้เพื่อความสะดวกในการอ่านช่องที่คนค้นบ่อย
              เมื่อต้องยืนยันรางวัลที่ 2 ถึงรางวัลที่ 5 หรือรายการเลขเต็ม ให้เปิดประกาศของหน่วยงานประกอบ
            </p>
          </section>

          <section className={styles.section} id="read-ticket">
            <h2>วิธีอ่านหมายเลขบนสลาก 6 หลัก</h2>
            <figure className={styles.figure}>
              <Image
                src={gloGuideFigures.fields.src}
                alt={gloGuideFigures.fields.alt}
                width={gloGuideFigures.fields.width}
                height={gloGuideFigures.fields.height}
                sizes="(min-width: 1024px) 720px, 100vw"
                className="h-auto w-full"
              />
              <figcaption>{gloGuideFigures.fields.caption}</figcaption>
            </figure>
            <p>
              หมายเลข 6 หลักอ่านจากซ้ายไปขวา สามหลักแรกใช้เทียบรางวัลเลขหน้า 3 ตัว
              สามหลักท้ายใช้เทียบรางวัลเลขท้าย 3 ตัว และสองหลักท้ายใช้เทียบรางวัลเลขท้าย 2 ตัว
              รางวัลที่ 1 ถึงรางวัลที่ 5 ต้องตรงครบทั้ง 6 หลัก
            </p>
            <div className={styles.example}>
              <p>
                <strong>ตัวอย่างสมมติเพื่อฝึกอ่านตำแหน่ง ไม่ใช่ผลรางวัลจริง</strong>
              </p>
              <p>
                สมมติหมายเลขบนสลากคือ 123456 สามหลักแรกคือ 123 สามหลักท้ายคือ 456 และสองหลักท้ายคือ 56
                ถ้าประกาศสมมติระบุเลขท้าย 2 ตัวเป็น 56 หมายเลขนี้จะตรงเฉพาะช่องเลขท้าย 2 ตัว
                แต่ยังไม่ตรงรางวัลที่ต้องใช้เลขครบ 6 หลัก
              </p>
            </div>
            <p>
              รางวัลข้างเคียงรางวัลที่ 1 คือหมายเลขที่อยู่ติดกันก่อนและหลังรางวัลที่ 1
              เช่น ถ้ารางวัลที่ 1 สมมติเป็น 123456 รางวัลข้างเคียงคือ 123455 และ 123457
              ตัวอย่างนี้ใช้เพื่ออธิบายตำแหน่งเท่านั้น
            </p>
            <p>
              สลากหนึ่งฉบับอาจตรงได้มากกว่าหนึ่งประเภทรางวัลในงวดเดียว
              เช่น ตรงทั้งเลขท้าย 3 ตัวและเลขท้าย 2 ตัว การตรวจจึงไม่ควรหยุดที่ช่องแรกที่เจอ
            </p>
          </section>

          <section className={styles.section} id="claim-prize">
            <h2>การรับเงินรางวัล เอกสาร และอายุความ</h2>
            <p>
              ผู้ถูกรางวัลสลากกินแบ่งรัฐบาลมีสิทธิเรียกร้องเงินรางวัลภายใน 2 ปีนับแต่วันออกรางวัล
              หากพ้นกำหนด เงินรางวัลจะนำส่งเป็นรายได้แผ่นดิน
              สลากการกุศลมีกำหนด 10 ปี ตามเงื่อนไขด้านหลังสลาก
              <Ref id="s1" /> <Ref id="s3" />
            </p>

            <h3>สถานที่รับเงิน</h3>
            <p>
              รับเงินได้ที่สำนักงานสลากกินแบ่งรัฐบาล จังหวัดนนทบุรี วันจันทร์ถึงวันศุกร์ เวลา 07.30-15.00 น.
              เว้นวันหยุดราชการ หรือรับที่ธนาคารเพื่อการเกษตรและสหกรณ์การเกษตร ธนาคารออมสิน และธนาคารกรุงไทยทุกสาขา
              หากขึ้นเงินกับธนาคาร จะขึ้นได้เฉพาะงวดปัจจุบัน ยกเว้นรางวัลที่ 1
              <Ref id="s3" />
            </p>

            <h3>เอกสารและข้อจำกัด</h3>
            <ul>
              <li>สลากที่ถูกรางวัลพร้อมลงชื่อด้านหลัง และบัตรประชาชน</li>
              <li>หากไปที่สำนักงาน ต้องจองคิวผ่านระบบจองคิวออนไลน์ของหน่วยงาน</li>
              <li>ผู้มีอายุต่ำกว่า 20 ปีบริบูรณ์ยื่นรับเงินรางวัลไม่ได้ เว้นแต่บรรลุนิติภาวะด้วยการสมรส</li>
              <li>ชาวต่างชาติใช้พาสปอร์ตหรือเอกสารที่ทางราชการออกให้ได้</li>
              <li>สลากขาดหรือชำรุดให้นำไปให้เจ้าหน้าที่พิสูจน์ที่สำนักงานก่อนเวลา 14.00 น.</li>
            </ul>
            <p>
              รายละเอียดเหล่านี้มาจากหน้าจ่ายรางวัลของสำนักงานสลากกินแบ่งรัฐบาล
              หากเงื่อนไขเปลี่ยน ให้ยึดประกาศล่าสุดของหน่วยงาน
              <Ref id="s3" /> <Ref id="s4" />
            </p>

            <h3>เงินที่ได้รับหลังหักค่าธรรมเนียมตามประเภทสลาก</h3>
            <p>
              สลากกินแบ่งรัฐบาลต้องชำระค่าอากรแสตมป์ 1 บาทต่อเงินรางวัลทุก 200 บาทหรือเศษของ 200 บาท
              สลากการกุศลต้องชำระภาษีเงินได้หัก ณ ที่จ่ายร้อยละ 1 ของเงินรางวัล
              ธนาคารอาจมีค่าธรรมเนียมบริการของตนเองเพิ่ม จึงควรอ่านเงื่อนไขของช่องทางที่เลือกใช้
              <Ref id="s3" />
            </p>
          </section>

          <section className={styles.section} id="cautions">
            <h2>ข้อควรรู้ก่อนเชื่อข้อมูลผลรางวัล</h2>
            <ul>
              <li>ภาพหน้าจอที่ไม่มีวันที่งวด ใช้ยืนยันผลไม่ได้</li>
              <li>ผลของงวดหนึ่งใช้แทนอีกงวดไม่ได้ แม้ตัวเลขบางช่องจะดูคล้ายกัน</li>
              <li>เงินรางวัลในตารางเป็นเกณฑ์เมื่อจำหน่ายหมด ต้องอ่านประกาศของงวดนั้นประกอบ</li>
              <li>เงินรางวัล N3 เปลี่ยนตามยอดจำหน่าย ห้ามจำตัวเลขงวดก่อนมาใช้กับงวดใหม่</li>
              <li>แนวทางเลข ข่าว และผลรางวัลเป็นคนละประเภท ผลรางวัลยึดประกาศทางการเท่านั้น</li>
              <li>เว็บนี้ไม่รับแทง ไม่ขายสลาก และไม่รับประกันว่าหมายเลขใดจะถูกรางวัล</li>
            </ul>
            <p>
              หากพบข้อความที่อ้างว่าการันตีผล หรือชวนให้โอนเงินเพื่อรับเลข ให้ถือว่าข้อความนั้นอยู่นอกขอบเขตของประกาศทางการ
              และไม่ควรใช้แทนการตรวจจากสำนักงานสลากกินแบ่งรัฐบาล
            </p>
          </section>

          <section className={`${styles.section} ${styles.faq}`} id="faq">
            <h2>คำถามที่พบบ่อย</h2>
            {gloGuideFaqs.map((item) => (
              <details key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </section>

          <section className={styles.section} id="sources">
            <h2>แหล่งอ้างอิง</h2>
            <p>
              ข้อมูลในบทความเรียบเรียงจากหน้าบริการของสำนักงานสลากกินแบ่งรัฐบาลและประกาศของหน่วยงานรัฐ
              หากตัวเลขหรือเงื่อนไขเปลี่ยน ให้ยึดแหล่งต้นทางเป็นหลัก
            </p>
            <ol className={styles.sources}>
              {gloGuideSources.map((source, index) => (
                <li key={source.id} id={source.id}>
                  <p>
                    [{index + 1}] {source.title}
                  </p>
                  <p>
                    {source.publisher}
                  </p>
                  <p>{source.note}</p>
                  <a href={source.url} rel="noopener noreferrer" target="_blank">
                    เปิดแหล่งต้นทาง
                  </a>
                </li>
              ))}
            </ol>
          </section>

          <section className={styles.section} id="related">
            <h2>บทความที่เกี่ยวข้อง</h2>
            <ul className={styles.related}>
              {gloGuideRelated.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>
                    <Image
                      src={item.image.src}
                      alt={item.image.alt}
                      width={item.image.width}
                      height={item.image.height}
                      sizes="(min-width: 640px) 120px, 100vw"
                    />
                    <span>
                      <strong>{item.title}</strong>
                      <em>{item.summary}</em>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </article>
      </div>
    </Container>
  );
}
