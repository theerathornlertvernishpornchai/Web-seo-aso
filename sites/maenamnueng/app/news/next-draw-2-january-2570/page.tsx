import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AdSlot, Container } from "@/components/ui";
import { Breadcrumbs, JsonLd } from "@/components/editorial";
import { ShareBar } from "@/components/share-bar";
import { TagList } from "@/components/tag-list";
import {
  nextDrawNewsCover,
  nextDrawNewsDescription,
  nextDrawNewsFaqs,
  nextDrawNewsInner,
  nextDrawNewsPath,
  nextDrawNewsPublishedAt,
  nextDrawNewsSeoTitle,
  nextDrawNewsSources,
  nextDrawNewsTags,
  nextDrawNewsTitle,
  nextDrawNewsUpdatedAt,
} from "@/lib/next-draw-news";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl, site } from "@/lib/site";
import styles from "./article.module.css";

const baseMetadata = pageMetadata({
  title: nextDrawNewsSeoTitle,
  description: nextDrawNewsDescription,
  path: nextDrawNewsPath,
  type: "article",
  publishedTime: nextDrawNewsPublishedAt,
});

export const metadata: Metadata = {
  ...baseMetadata,
  openGraph: {
    ...baseMetadata.openGraph,
    type: "article",
    images: [
      {
        url: nextDrawNewsCover.url,
        width: nextDrawNewsCover.width,
        height: nextDrawNewsCover.height,
        alt: nextDrawNewsCover.alt,
      },
    ],
  },
  twitter: {
    ...baseMetadata.twitter,
    images: [nextDrawNewsCover.url],
  },
};

export default function NextDrawNewsPage() {
  const pageUrl = absoluteUrl(nextDrawNewsPath);

  return (
    <Container className={styles.page}>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "NewsArticle",
              headline: nextDrawNewsTitle,
              description: nextDrawNewsDescription,
              datePublished: nextDrawNewsPublishedAt,
              dateModified: nextDrawNewsUpdatedAt,
              inLanguage: "th-TH",
              image: absoluteUrl(nextDrawNewsCover.url),
              author: { "@type": "Organization", name: site.name },
              publisher: { "@type": "Organization", name: site.name, url: absoluteUrl("/") },
              mainEntityOfPage: pageUrl,
              articleSection: "ปฏิทินงวด",
              keywords: nextDrawNewsTags.join(", "),
            },
            {
              "@type": "FAQPage",
              mainEntity: nextDrawNewsFaqs.map((item) => ({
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
          { href: "/news", label: "ข่าวสาร" },
          { href: "/news?category=%E0%B8%9B%E0%B8%8F%E0%B8%B4%E0%B8%97%E0%B8%B4%E0%B8%99%E0%B8%87%E0%B8%A7%E0%B8%94", label: "ปฏิทินงวด" },
          { label: nextDrawNewsTitle },
        ]}
      />

      <article>
        <header className={styles.hero}>
          <div className={styles.heroCopy}>
            <p className={styles.kicker}>ปฏิทินงวด</p>
            <h1>{nextDrawNewsTitle}</h1>
            <p className={styles.lede}>
              วันที่ 30 ธันวาคม 2569 ไม่มีหวยออก งวดถัดไปคือวันเสาร์ที่ 2 มกราคม 2570 หลังงวด 17 ธันวาคม 2569 ประกาศผลแล้ว
            </p>
          </div>
          <div className={styles.heroMedia}>
            <Image
              src={nextDrawNewsCover.url}
              alt={nextDrawNewsCover.alt}
              width={nextDrawNewsCover.width}
              height={nextDrawNewsCover.height}
              sizes="(min-width: 768px) 46vw, 100vw"
              preload
            />
          </div>
        </header>

        <p className={styles.meta}>
          <span>โดย กองบรรณาธิการ</span>
          <time dateTime={nextDrawNewsPublishedAt}>เผยแพร่ 20 ธันวาคม 2569</time>
          <time dateTime={nextDrawNewsUpdatedAt}>อัปเดต 20 ธันวาคม 2569</time>
        </p>

        <div className={styles.answer}>
          <strong>คำตอบสั้น</strong>
          <p>วันที่ 30 ธันวาคม 2569 ไม่มีหวยออก งวดถัดไปคือ 2 มกราคม 2570 ตามรายการงวดของสำนักงานสลากกินแบ่งรัฐบาล</p>
        </div>

        <div className="mt-5">
          <ShareBar
            title={nextDrawNewsTitle}
            text={nextDrawNewsDescription}
            url={pageUrl}
            bookmarkId="news:next-draw-2-january-2570"
            speakText={`${nextDrawNewsTitle}\n${nextDrawNewsDescription}`}
          />
        </div>

        <div className="mt-6">
          <AdSlot slot="news-article" size="inline" />
        </div>

        <section className={styles.section}>
          <h2>งวดถัดไปออกวันไหน</h2>
          <p>
            รายการงวดปี 2027 จากระบบของสำนักงานสลากกินแบ่งรัฐบาลมีวันที่ 2 มกราคม 2027 ซึ่งตรงกับวันเสาร์ที่ 2 มกราคม 2570
            ส่วนงวดล่าสุดที่ประกาศผลแล้วคือวันพฤหัสบดีที่ 17 ธันวาคม 2569 ซึ่งเลื่อนมาจากวันที่ 16 ธันวาคม
          </p>
          <p>
            วันนี้คือวันที่ 20 ธันวาคม 2569 จึงยังไม่ถึงวันออกรางวัลงวดถัดไป ผู้ที่ถือสลากงวดปีใหม่ควรจำวันที่ 2 มกราคม
            ไม่ใช่วันที่บนปฏิทินเก่า
          </p>
          <p>
            การถ่ายทอดผลตามที่หน่วยงานระบุเริ่มเวลา 14.30 น. และใช้เวลาประมาณถึง 16.00 น. ของวันออกรางวัล
            รับชมได้ทางเว็บไซต์สำนักงานสลากกินแบ่งรัฐบาล แอป GLO Lottery official และช่องทางสื่อที่ร่วมถ่ายทอด
          </p>
        </section>

        <section className={styles.section}>
          <h2>30 ธันวาคม 2569 มีหวยออกไหม</h2>
          <p>
            ไม่มี รายการงวดปี 2026 ของสำนักงานสลากกินแบ่งรัฐบาลจบที่วันที่ 17 ธันวาคม 2569 และรายการปี 2027 เริ่มที่วันที่ 2
            มกราคม 2027 จึงไม่มีงวดวันที่ 30 ธันวาคม 2569 และไม่มีงวดวันที่ 1 มกราคม 2570
          </p>
          <p>
            หลายปีก่อนหน้านี้ งวดต้อนรับปีใหม่ออกวันที่ 30 ธันวาคม ตามหลักทั่วไปในหน้าถามตอบของหน่วยงาน
            แต่ปีนี้รายการงวดจริงใช้วันที่ 2 มกราคม 2570 หากภาพปฏิทินหรือโพสต์ยังเขียนว่า 30 ธันวาคม หรือ 1 มกราคม
            ให้ถือว่าเป็นข้อมูลเก่า
          </p>
          <p>
            การเลื่อนวันไม่ได้ยกเลิกงวด สลากงวดปีใหม่ยังใช้ตรวจกับผลวันที่ 2 มกราคม 2570 และอายุขึ้นเงิน 2 ปีนับจากวันออกรางวัลจริง
          </p>
        </section>

        <section className={styles.section}>
          <h2>ทำไมงวดปีใหม่ไม่ใช่วันที่ 1 มกราคม</h2>
          <figure className={styles.figure}>
            <Image
              src={nextDrawNewsInner.url}
              alt={nextDrawNewsInner.alt}
              width={nextDrawNewsInner.width}
              height={nextDrawNewsInner.height}
              sizes="(min-width: 768px) 720px, 100vw"
            />
            <figcaption>ภาพจำลองบรรยากาศปีใหม่ ใช้ประกอบข่าววันงวด ไม่ใช่ภาพเหตุการณ์จริง</figcaption>
          </figure>
          <p>
            วันที่ 1 มกราคม 2570 ตรงกับวันขึ้นปีใหม่ สื่อรายงานว่าสำนักงานสลากกินแบ่งรัฐบาลเลื่อนการออกรางวัลไปเป็นวันที่ 2
            มกราคม 2570 ทั้งสลาก 6 หลักและสลาก N3 การเลื่อนวันไม่ได้ยกเลิกงวด และสถานที่ออกรางวัลยังเป็นอาคารของหน่วยงานที่จังหวัดนนทบุรี
          </p>
          <p>
            หน้าถามตอบของหน่วยงานยังระบุหลักทั่วไปว่า หากวันขึ้นปีใหม่ตรงกับวันออกรางวัล จะออกวันที่ 30 ธันวาคม
            แต่รายการงวดปีนี้ใช้วันที่ 2 มกราคม 2570 จึงต้องยึดรายการงวดล่าสุด ไม่ยึดหลักทั่วไปเพียงอย่างเดียว
          </p>
          <p>
            รายงานของสื่อระบุเหตุผลของการเลื่อนงวด 16 ธันวาคม 2569 ว่าเกี่ยวกับหมายกำหนดการพระราชพิธีสำคัญ
            ส่วนงวดปีใหม่เลื่อนเพื่อไม่ให้ออกตรงวันขึ้นปีใหม่ รายละเอียดวันที่ยืนยันได้จากรายการงวดของหน่วยงาน
          </p>
        </section>

        <section className={styles.section}>
          <h2>ช่วงปลายปี 2569 ถึงต้นปี 2570</h2>
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th scope="col">งวด</th>
                  <th scope="col">วันออกรางวัล</th>
                  <th scope="col">สถานะ ณ 20 ธันวาคม 2569</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">กลางเดือนธันวาคม</th>
                  <td>17 ธันวาคม 2569</td>
                  <td>ประกาศผลแล้ว</td>
                </tr>
                <tr>
                  <th scope="row">ต้อนรับปีใหม่</th>
                  <td>2 มกราคม 2570</td>
                  <td>งวดถัดไป</td>
                </tr>
                <tr>
                  <th scope="row">กลางเดือนมกราคม</th>
                  <td>รอรายการงวดเพิ่มจากหน่วยงาน</td>
                  <td>ยังไม่ยืนยันในรายการปี 2027 ที่ดึงได้วันนี้</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            งวด 17 ธันวาคม 2569 รางวัลที่ 1 คือ 605203 รางวัลข้างเคียงคือ 605202 และ 605204 เลขหน้า 3 ตัวคือ 766 กับ 062
            เลขท้าย 3 ตัวคือ 747 กับ 703 และเลขท้าย 2 ตัวคือ 01 ตรวจผลเต็มได้ที่หน้าผลสลากหรือไฟล์ประกาศของหน่วยงาน
          </p>
          <p>
            งวดกลางเดือนมกราคม 2570 ยังไม่โผล่ในรายการปี 2027 ที่ดึงได้วันนี้ หลักทั่วไปของหน่วยงานคือวันครูออกวันที่ 17 มกราคม
            แต่จะยังไม่ยืนยันจนกว่ารายการงวดจะมีวันที่นั้น
          </p>
        </section>

        <section className={styles.section}>
          <h2>ตรวจวันงวดได้จากที่ไหน</h2>
          <div className={styles.links}>
            <Link href="/auspicious-calendar">เปิดปฏิทินวันหวยออก</Link>
            <Link href="/results">เปิดหน้าผลสลาก</Link>
            <Link href="/archive/2569-12-17">ดูงวด 17 ธันวาคม 2569</Link>
            <Link href="/articles/government-lottery-guide">อ่านความรู้สลากกินแบ่งรัฐบาล</Link>
          </div>
          <h3>สิ่งที่ยังใช้ยืนยันวันงวดไม่ได้</h3>
          <ul>
            <li>ภาพปฏิทินเก่าที่ยังระบุวันที่ 30 ธันวาคม หรือ 1 มกราคม</li>
            <li>โพสต์ที่ไม่มีวันที่หรือไม่มีชื่องวด</li>
            <li>ข้อความว่า งวดนี้ โดยไม่ระบุวันออกรางวัล</li>
            <li>ตารางทั้งปี 2570 ที่ยังไม่มีในรายการงวดของหน่วยงาน</li>
          </ul>
          <p>
            หากต้องการตรวจผลงวดที่ออกแล้ว ให้เปิดหน้าผลสลาก หากต้องการอ่านวิธีตรวจและขึ้นเงิน ให้อ่านบทความความรู้สลากกินแบ่งรัฐบาล
          </p>
        </section>

        <section className={`${styles.section} ${styles.faq}`}>
          <h2>คำถามที่พบบ่อย</h2>
          {nextDrawNewsFaqs.map((item) => (
            <details key={item.question}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </section>

        <section className={styles.section}>
          <h2>แหล่งอ้างอิง</h2>
          <ul className={styles.sources}>
            {nextDrawNewsSources.map((source) => (
              <li key={source.url}>
                <p>{source.name}</p>
                <p>{source.note}</p>
                <a href={source.url} rel="noopener noreferrer" target="_blank">
                  เปิดแหล่งต้นทาง
                </a>
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-8">
          <TagList tags={nextDrawNewsTags} />
        </div>
      </article>
    </Container>
  );
}
