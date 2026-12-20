import type { Metadata } from "next";
import Image from "next/image";
import { Breadcrumbs, JsonLd } from "@/components/editorial";
import { AdSlot, Container } from "@/components/ui";
import {
  aboutAge,
  aboutBirthDate,
  aboutCompanies,
  aboutFacts,
  aboutFaqs,
  aboutSources,
  aboutStats,
  aboutTimeline,
  aboutToc,
  aboutUpdatedAt,
  aboutUpdatedLabel,
} from "@/lib/about";
import { aiArt } from "@/lib/ai-art";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";
import styles from "./about.module.css";

const title = "ประวัติแม่น้ำหนึ่ง วรัญญภัทร์ คือใคร ชื่อจริง อายุ และเส้นทางชีวิต";
const description =
  "รู้จักประวัติแม่น้ำหนึ่ง วรัญญภัทร์ อธิโชติสุรนันท์ หรือ ภิรดา ชื่อเดิม วันเกิด เส้นทางธุรกิจ ความเชื่อ ผลงานเพลง และเหตุการณ์สำคัญ พร้อมแหล่งอ้างอิง";

const baseMetadata = pageMetadata({
  title,
  description,
  path: "/about",
});

export const metadata: Metadata = {
  ...baseMetadata,
  openGraph: {
    ...baseMetadata.openGraph,
    title,
    description:
      "จากแม่ค้าออนไลน์สู่บุคคลที่มีชื่อเสียงบนโลกโซเชียล รวมข้อมูลประวัติ ธุรกิจ ความเชื่อ และผลงาน พร้อมแหล่งอ้างอิง",
    images: [
      {
        url: "/portrait-b.webp",
        width: 840,
        height: 840,
        alt: "แม่น้ำหนึ่งในชุดสีแดง ยิ้มและวางมือข้างใบหน้า",
      },
    ],
  },
  twitter: {
    ...baseMetadata.twitter,
    images: ["/portrait-b.webp"],
  },
};

function Ref({ id }: { id: string }) {
  const index = aboutSources.findIndex((item) => item.id === id) + 1;
  return (
    <a className={styles.ref} href={`#${id}`}>
      [{index}]
    </a>
  );
}

function TocNav({ label }: { label: string }) {
  return (
    <nav aria-label={label}>
      {aboutToc.map((item) => (
        <a key={item.href} href={item.href}>
          {item.label}
        </a>
      ))}
    </nav>
  );
}

export default function AboutPage() {
  const pageUrl = absoluteUrl("/about");

  return (
    <Container className={styles.page}>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebPage",
              "@id": `${pageUrl}#webpage`,
              url: pageUrl,
              name: title,
              inLanguage: "th-TH",
              dateModified: aboutUpdatedAt,
              mainEntity: { "@id": `${pageUrl}#person` },
              breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
            },
            {
              "@type": "Person",
              "@id": `${pageUrl}#person`,
              name: "วรัญญภัทร์ อธิโชติสุรนันท์",
              alternateName: ["แม่น้ำหนึ่ง", "ภิรดา ธนโชติจินดา"],
              birthDate: aboutBirthDate,
              image: absoluteUrl("/portrait-b.webp"),
              jobTitle: "ผู้ประกอบการค้าออนไลน์และอินฟลูเอนเซอร์",
              description:
                "บุคคลที่เป็นที่รู้จักจากการค้าออนไลน์และการเผยแพร่เรื่องราวความเชื่อผ่านสื่อสังคมออนไลน์",
            },
            {
              "@type": "BreadcrumbList",
              "@id": `${pageUrl}#breadcrumb`,
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "หน้าแรก", item: absoluteUrl("/") },
                { "@type": "ListItem", position: 2, name: "ประวัติแม่น้ำหนึ่ง", item: pageUrl },
              ],
            },
          ],
        }}
      />
      <Breadcrumbs items={[{ href: "/", label: "หน้าแรก" }, { label: "ประวัติแม่น้ำหนึ่ง" }]} />

      <section className={styles.hero} aria-labelledby="headline">
        <div className={styles.heroCopy}>
          <p className={styles.overline}>ประวัติและเส้นทางชีวิต</p>
          <h1 id="headline">ประวัติแม่น้ำหนึ่ง</h1>
          <p className={styles.heroName}>วรัญญภัทร์ อธิโชติสุรนันท์</p>
          <p>
            จากแม่ค้าออนไลน์ชาวนครราชสีมา สู่ผู้ประกอบการและอินฟลูเอนเซอร์ที่ได้รับความสนใจจากสื่อไทย
            รู้จักเรื่องราวเบื้องหลังชื่อแม่น้ำหนึ่ง ทั้งธุรกิจ ความเชื่อและผลงาน
            หน้านี้เรียบเรียงจากแหล่งสาธารณะ ไม่อ้างว่าเป็นเว็บไซต์ทางการหรือได้รับการรับรองจากเจ้าตัว
          </p>
          <div className={styles.heroActions}>
            <a className={styles.button} href="#profile">
              รู้จักแม่น้ำหนึ่ง
            </a>
            <a className={styles.buttonSecondary} href="#timeline">
              ดูเส้นทางชีวิต
            </a>
          </div>
        </div>
        <figure className={styles.heroMedia}>
          <Image
            src="/portrait-b.webp"
            alt="แม่น้ำหนึ่งในชุดสีแดง ยิ้มและวางมือข้างใบหน้า"
            width={840}
            height={840}
            sizes="(min-width: 768px) 42vw, 100vw"
            preload
          />
          <figcaption>ภาพถ่ายจากคลังเว็บแม่น้ำหนึ่ง.com</figcaption>
        </figure>
      </section>

      <p className={styles.meta}>
        <span>
          อัปเดต <time dateTime={aboutUpdatedAt}>{aboutUpdatedLabel}</time>
        </span>
        <span aria-hidden="true">•</span>
        <a href="#sources">อ่านแหล่งข้อมูลอ้างอิง</a>
      </p>

      <div className="mt-6">
        <AdSlot slot="about-inline" size="inline" />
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

        <article aria-label="บทความประวัติแม่น้ำหนึ่ง">
          <section className={styles.section} id="profile">
            <h2>แม่น้ำหนึ่งคือใคร?</h2>
            <p className={styles.intro}>
              แม่น้ำหนึ่งเป็นผู้ประกอบการค้าออนไลน์และบุคคลที่มีชื่อเสียงบนสื่อสังคมออนไลน์ มีพื้นเพจากจังหวัดนครราชสีมา
              เริ่มทำธุรกิจขายสินค้า ก่อนเป็นที่รู้จักจากการไลฟ์สดและเรื่องราวความเชื่อส่วนบุคคล
              ชื่อเสียงของเธอขยายตัวอย่างมากในปี 2564 <Ref id="s2" /> <Ref id="s3" />
            </p>
            <div className={styles.profileGrid}>
              <dl className={styles.facts}>
                {aboutFacts.map((item) => (
                  <div key={item.label}>
                    <dt>{item.label}</dt>
                    <dd>
                      {item.value}
                      {"ref" in item ? <Ref id={item.ref} /> : null}
                    </dd>
                  </div>
                ))}
              </dl>
              <figure className={styles.profilePhoto}>
                <Image
                  src="/portrait-a.webp"
                  alt="ภาพบุคคลแม่น้ำหนึ่งในชุดกำมะหยี่สีแดง"
                  width={840}
                  height={840}
                  sizes="(min-width: 768px) 280px, 100vw"
                />
                <figcaption>ภาพถ่ายจากคลังเว็บแม่น้ำหนึ่ง.com</figcaption>
              </figure>
            </div>
            <p className={styles.sourceNote}>ชื่อปัจจุบันอ้างอิงจากรายงานข่าวปี 2569 ไม่ใช่การตรวจทะเบียนราษฎร</p>
          </section>

          <section className={styles.section} id="origin">
            <h2>จุดเริ่มต้นของชื่อแม่น้ำหนึ่ง</h2>
            <div className={styles.split}>
              <div>
                <p>ก่อนมีชื่อเสียง เธอทำอาชีพค้าขายสินค้าผ่านอินเทอร์เน็ต เริ่มจากเสื้อชั้นในแบบติดผิวและต่อยอดสู่การจำหน่ายเครื่องรางปี่เซียะ</p>
                <p>
                  ในรายการโหนกระแส วันที่ 17 มิถุนายน 2564 เธอเล่าว่าผู้ติดตามเริ่มเรียกเธอว่าแม่ในช่วงตั้งครรภ์และไลฟ์ขายสินค้า
                  เมื่อเริ่มโพสต์เรื่องความฝันและตัวเลข ชื่อแม่น้ำหนึ่งจึงกลายเป็นชื่อที่คนจดจำได้
                  โดยเลข 8 ในชื่อเพจเป็นเลขที่เธอเชื่อว่ามีความหมายดีสำหรับตนเอง <Ref id="s2" />
                </p>
                <p>
                  ความนิยมในปี 2564 เกิดขึ้นจากการสื่อสารโดยตรงกับผู้ติดตามและการนำเสนอข่าวจากสื่อหลายแห่ง
                  อย่างไรก็ตาม คำกล่าวอ้างเกี่ยวกับความแม่นยำไม่ใช่หลักฐานว่าทำนายผลสลากในอนาคตได้
                </p>
              </div>
              <figure className={styles.splitPhoto}>
                <Image
                  src={aiArt.lifestyle.src}
                  alt={aiArt.lifestyle.alt}
                  width={aiArt.lifestyle.width}
                  height={aiArt.lifestyle.height}
                  sizes="(min-width: 768px) 320px, 100vw"
                />
                <figcaption>
                  {aiArt.lifestyle.caption} ไม่ได้นำภาพจากบทความแนวหน้าปี 2564 มาเผยแพร่ซ้ำ{" "}
                  <Ref id="s3" />
                </figcaption>
              </figure>
            </div>
          </section>

          <section className={styles.section} id="business">
            <h2>เส้นทางธุรกิจของแม่น้ำหนึ่ง</h2>
            <p>
              สำนักข่าวอิศรารายงานเมื่อ 19 มิถุนายน 2564 ว่าเธอเป็นกรรมการของบริษัทที่จดทะเบียนในปี 2563 จำนวนสามแห่ง
              ซึ่งทำกิจการค้าปลีกออนไลน์ <Ref id="s5" />
            </p>
            <ul className={styles.companies}>
              {aboutCompanies.map((item) => (
                <li key={item.name}>
                  <strong>{item.name}</strong>
                  <small>{item.date}</small>
                </li>
              ))}
            </ul>
            <h3>ผลประกอบการที่สื่อรายงาน</h3>
            <p>บริษัท ภิรดา เครื่องรางความรวย 88 จำกัด • รอบบัญชีปี 2563</p>
            <div className={styles.stats}>
              {aboutStats.map((item) => (
                <div key={item.label} className={styles.stat}>
                  <span>{item.label}</span>
                  <strong>{item.value}</strong>
                </div>
              ))}
            </div>
            <p className={styles.sourceNote}>ตัวเลขเป็นข้อมูลย้อนหลังของนิติบุคคลเดียว ไม่ใช่ทรัพย์สินส่วนบุคคลหรือผลประกอบการปัจจุบัน</p>
          </section>

          <section className={styles.section} id="faith">
            <h2>ความศรัทธาและพญานาค</h2>
            <figure className={`${styles.widePhoto} ${styles.faithPhoto}`}>
              <Image
                src={aiArt.thaiStyle.src}
                alt={aiArt.thaiStyle.alt}
                width={aiArt.thaiStyle.width}
                height={aiArt.thaiStyle.height}
                sizes="(min-width: 1024px) 420px, 100vw"
              />
              <figcaption>
                {aiArt.thaiStyle.caption} ไม่ได้นำภาพข่าวรูปปั้นพญานาคจากสื่อมาเผยแพร่ซ้ำ{" "}
                <Ref id="s3" /> <Ref id="s10" />
              </figcaption>
            </figure>
            <p>
              เธอเคยให้สัมภาษณ์ถึงการสร้างรูปปั้นพญานาคในอำเภอด่านขุนทด จังหวัดนครราชสีมา จากความตั้งใจส่วนบุคคล
              นอกจากนี้ยังเผยแพร่ภาพกิจกรรมทางศาสนาและการทำบุญผ่านช่องทางสังคมออนไลน์ <Ref id="s2" /> <Ref id="s6" />
            </p>
            <p className={styles.sourceNote}>นำเสนอในฐานะเรื่องราวความเชื่อและวัฒนธรรม ไม่ใช่หลักฐานทำนายผลรางวัล</p>
          </section>

          <section className={styles.section} id="music">
            <h2>ผลงานในวงการบันเทิง</h2>
            <h3>หวย — Getsunova feat. แม่น้ำหนึ่ง</h3>
            <p>
              แม่น้ำหนึ่งร่วมร้องท่อนแรปในเพลงของวง Getsunova ซึ่งเผยแพร่มิวสิกวิดีโอวันที่ 12 มกราคม 2565
              นอกจากนั้นยังเคยให้สัมภาษณ์ในรายการโหนกระแสและแฉ <Ref id="s7" />
            </p>
            <a
              className={styles.button}
              href="https://www.youtube.com/watch?v=OiYefM4fDhw"
              target="_blank"
              rel="noopener noreferrer"
            >
              รับชมมิวสิกวิดีโอทางการ
            </a>
          </section>

          <section className={styles.section} id="family">
            <h2>ชีวิตครอบครัว</h2>
            <p>
              จากข้อมูลที่เธอเปิดเผยผ่านรายการโหนกระแสในปี 2564 เธอมีบุตรสามคน ต่อมาได้ประกาศแยกทางกับอดีตสามี
              และมีรายงานข่าวการจดทะเบียนหย่าเมื่อวันที่ 14 กุมภาพันธ์ 2565 <Ref id="s2" /> <Ref id="s8" />
            </p>
            <p className={styles.sourceNote}>ไม่มีการระบุข้อมูลส่วนตัวของบุตรหรือสถานะความสัมพันธ์ล่าสุดที่ยังไม่ได้รับการยืนยัน</p>
          </section>

          <section className={styles.section} id="legal">
            <h2>เหตุการณ์สำคัญในปี 2564</h2>
            <p>
              เมื่อวันที่ 15 มิถุนายน 2564 ศาลอาญามีนบุรีมีคำพิพากษาคดีโฆษณาชักชวนเล่นการพนันออนไลน์ ภายหลังการรับสารภาพ
              มีโทษจำคุก 1 ปี 6 เดือน ปรับ 2,500 บาท รอการลงโทษจำคุก 2 ปี และคุมประพฤติ 1 ปี
              ต่อมาเดือนตุลาคม 2564 ศาลไต่สวนและตักเตือนไม่ให้กลับไปกระทำความผิดลักษณะเดิม <Ref id="s9" /> <Ref id="s11" />
            </p>
            <p className={styles.sourceNote}>เป็นข้อมูลเหตุการณ์ในอดีต ไม่ใช่การระบุสถานะคดีในปัจจุบัน</p>
          </section>

          <section className={styles.section} id="timeline">
            <h2>ไทม์ไลน์เส้นทางชีวิต</h2>
            <ol className={styles.timeline}>
              {aboutTimeline.map((item) => (
                <li key={item.title}>
                  {"datetime" in item ? <time dateTime={item.datetime}>{item.when}</time> : <time>{item.when}</time>}
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </li>
              ))}
            </ol>
          </section>

          <section className={styles.section} id="channels">
            <h2>ช่องทางออนไลน์ที่ปรากฏในสื่อ</h2>
            <p>
              ชื่อบัญชีหรือเพจที่เคยถูกกล่าวถึง ได้แก่ วรัญญภัทร์ อธิโชติสุรนันท์, แม่น้ำหนึ่ง 88, ภิรดาบารมีปู่ 519 และ
              ภิรดา บุญนี้บารมีปู่ <Ref id="s1" /> <Ref id="s6" /> <Ref id="s12" />
            </p>
            <ul className={styles.channelList}>
              <li>
                <a href="https://www.facebook.com/namwaran519/" target="_blank" rel="noopener noreferrer">
                  Facebook วรัญญภัทร์ อธิโชติสุรนันท์
                </a>
              </li>
              <li>
                <a href="https://www.instagram.com/namnueng_prd/" target="_blank" rel="noopener noreferrer">
                  Instagram @namnueng_prd
                </a>
              </li>
            </ul>
            <p className={styles.sourceNote}>
              ชื่อบัญชีอาจเปลี่ยนตามช่วงเวลา หน้านี้ไม่ยืนยันว่าเป็นช่องทางทางการของบุคคล และไม่ได้ดึงรูปจากบัญชีเหล่านั้นมาเก็บบนเว็บ
            </p>
          </section>

          <section className={`${styles.section} ${styles.faq}`} id="faq">
            <h2>คำถามที่พบบ่อยเกี่ยวกับแม่น้ำหนึ่ง</h2>
            {aboutFaqs.map((item) => (
              <details key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </section>

          <section className={styles.section} id="sources">
            <h2>แหล่งข้อมูลอ้างอิง</h2>
            <p>รวบรวมจากบทสัมภาษณ์และรายงานข่าวที่เผยแพร่สาธารณะ โดยเรียบเรียงใหม่และแยกข้อเท็จจริงกับความเชื่อส่วนบุคคล</p>
            <ol className={styles.sources}>
              {aboutSources.map((item) => (
                <li key={item.id} id={item.id}>
                  <a href={item.href} target="_blank" rel="noopener noreferrer">
                    {item.label}
                  </a>
                </li>
              ))}
            </ol>
            <p className={styles.sourceNote}>
              ตรวจทานข้อมูล ณ {aboutUpdatedLabel} หากพบความคลาดเคลื่อนควรตรวจสอบกับแหล่งต้นทางก่อนอัปเดต
              อายุ {aboutAge} ปี คำนวณจากวันเกิด 19 ธันวาคม 2536
            </p>
          </section>
        </article>
      </div>
    </Container>
  );
}
