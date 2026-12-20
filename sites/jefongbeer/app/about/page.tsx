import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { AdSlot } from "@/components/ad-slot";
import { Badge, Card, Skeleton } from "@/components/v2";
import {
  aboutFacts,
  aboutSources,
  aboutTimeline,
  aboutVerifiedIso,
  aboutVerifiedLabel,
  aboutWithheld,
  findAboutSources,
  type AboutSource,
} from "@/lib/about";
import { getAds, pickBanner } from "@/lib/ads";
import { site } from "@/lib/site";
import { AboutRelatedNews } from "./related-news";

export const metadata: Metadata = {
  title: "ประวัติ",
  description: "เรื่องสาธารณะของเจ๊ฟองเบียร์จากโพสต์จัง ไทยรัฐ คมชัดลึก สยามรัฐ และเมขลา",
  alternates: { canonical: "/about" },
};

const stats = [
  { value: "116", label: "งวดที่มีข่าวระบุเลขของเจ๊ฟองเบียร์" },
  { value: "12", label: "เลขที่ตรงกับผลรางวัล" },
  { value: "8.0", label: "เลขที่คาดว่าจะตรงถ้าเลือกแบบสุ่ม" },
  { value: "11%", label: "โอกาสที่การสุ่มล้วน ๆ จะได้ผลเท่านี้หรือดีกว่า" },
];

function SourceLinks({ ids }: { ids: string[] }) {
  const sources = findAboutSources(ids);
  if (sources.length === 0) return null;

  return (
    <p className="fbv2-about-cite">
      <span>แหล่งที่มา</span>
      {sources.map((source) => (
        <ExternalSource key={source.id} source={source} />
      ))}
    </p>
  );
}

function ExternalSource({ source }: { source: AboutSource }) {
  return (
    <a href={source.url} target="_blank" rel="noopener noreferrer">
      {source.outlet} · {source.dateLabel}
      <span className="fbv2-sr-only"> (เปิดในแท็บใหม่)</span>
    </a>
  );
}

export default async function AboutPage() {
  const { banners } = await getAds();
  const hasAd = Boolean(pickBanner(banners, "about-inline")?.image_url);

  return (
    <main className="fbv2-about-main">
      <div className="fbv2-about-top">
        <div className="fbv2-about-intro">
          <header className="fbv2-about-head">
            <p className="fbv2-kicker">ประวัติจากข่าว ไม่ใช่คำบอกเล่า</p>
            <h1>{site.name}</h1>
            <p>
              เจ๊ฟองเบียร์ 888 เป็นที่รู้จักจากการให้แนวทางเลขทางเฟซบุ๊กและไลฟ์สด โดยเฉพาะตั้งแต่ปี 2564
              หน้านี้เล่าเฉพาะสิ่งที่สำนักข่าวและข้อมูลทะเบียนสาธารณะบันทึกไว้ พร้อมวันที่และลิงก์แหล่งที่มาทุกข้อ
            </p>
            <p className="fbv2-about-verified">
              <Badge tone="accent">ตรวจสอบข้อมูลล่าสุด</Badge>
              <time dateTime={aboutVerifiedIso}>{aboutVerifiedLabel}</time>
              <a href="#about-sources-heading">ดูแหล่งอ้างอิง {aboutSources.length} รายการ</a>
            </p>
          </header>

          <aside className="fbv2-about-notice" aria-label="ข้อควรทราบ">
            <p>หน้านี้ไม่ลิงก์ไปยังเพจหรือบัญชีโซเชียลใดในชื่อเจ๊ฟองเบียร์ เพราะเคยมีเพจที่ใช้ชื่อคล้ายกันและยังไม่มีหลักฐานยืนยันว่าบัญชีใดเป็นของเจ้าตัว</p>
            <p>
              แนวทางเลขไม่ใช่ผลรางวัล ผลที่ใช้ขึ้นเงินได้ยืนยันจากสำนักงานสลากกินแบ่งรัฐบาลเท่านั้น ตรวจได้ที่ <Link href="/results">ตรวจผลสลาก</Link>
            </p>
          </aside>
        </div>

        <Card className="fbv2-about-profile">
          <div className="fbv2-about-profile-top">
            <span className="fbv2-about-monogram" aria-hidden="true">
              ฟ
            </span>
            <div>
              <Badge tone="primary">ข้อมูลจากสื่อ</Badge>
              <h2>ข้อมูลโดยสรุป</h2>
            </div>
          </div>
          <dl className="fbv2-about-facts">
            {aboutFacts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
            <div>
              <dt>สิ่งที่หน้านี้ไม่เผยแพร่</dt>
              <dd>{aboutWithheld} เพราะไม่จำเป็นต่อการเล่าเรื่องแนวทางเลข</dd>
            </div>
          </dl>
        </Card>
      </div>

      <div className="fbv2-about-body">
        <section className="fbv2-about-section" aria-labelledby="about-who-heading">
          <h2 id="about-who-heading">เจ๊ฟองเบียร์คือใคร</h2>
          <p>
            สื่อหลายสำนักรายงานชื่อเจ๊ฟองเบียร์แทบทุกงวดในฐานะผู้ให้แนวทางเลขสลากกินแบ่งรัฐบาล ที่ให้เลขผ่านเพจเฟซบุ๊กและไลฟ์สด
            มักประกาศเลขเด่นหนึ่งตัวแล้วตามด้วยชุดเลข 2 ตัวและ 3 ตัวก่อนวันออกรางวัล บางงวดมีเลขธูปด้วย
          </p>
          <p>ข้อมูลชีวิตส่วนตัวที่เผยแพร่ในสื่อหลักมีไม่มาก หน้านี้จึงเล่าเฉพาะเรื่องการให้เลขและกิจกรรมที่เป็นข่าวสาธารณะ</p>
          <SourceLinks ids={["mekkhala-profile", "postjung-1745489"]} />
        </section>

        <section className="fbv2-about-section" aria-labelledby="about-rise-heading">
          <h2 id="about-rise-heading">ชื่อนี้เป็นที่รู้จักได้อย่างไร</h2>
          <p>
            งวด 16 กันยายน 2564 รางวัลที่ 1 คือ 070935 สามตัวท้ายและสองตัวท้ายตรงกับเลข 935 และ 35 ที่เธอให้ไว้
            เจ้าตัวชี้แจงว่าให้เลขชุดนี้ในไลฟ์สดตั้งแต่วันที่ 8 กันยายน 2564 คมชัดลึกรายงานในวันรุ่งขึ้นและชื่อนี้ถูกแชร์ต่อจำนวนมาก
          </p>
          <p>
            งวด 17 มกราคม 2565 ไทยรัฐรายงานว่าเลขท้ายสองตัวออก 92 ตรงกับเลขที่แนะไว้ ขณะที่เธอไลฟ์ระหว่างการออกรางวัล
            และสยามรัฐย้อนถึงงวดนี้อีกครั้งในต้นเดือนกุมภาพันธ์ 2565
          </p>
          <SourceLinks ids={["komchadluek-484096", "thairath-2289974", "siamrath-2565"]} />
        </section>

        <section className="fbv2-about-section" aria-labelledby="about-business-heading">
          <h2 id="about-business-heading">ธุรกิจและกิจกรรมที่เป็นข่าว</h2>
          <p>
            ข้อมูลทะเบียนนิติบุคคลพบบริษัท เจ้ฟองเบียร์ 888 จำกัด จดทะเบียนวันที่ 11 ตุลาคม 2564 ทุนจดทะเบียน 2,000,000 บาท
            วัตถุประสงค์คือผลิตและขายสินค้าอุปโภคบริโภคทางออนไลน์
          </p>
          <p>
            Thaiger รายงานว่าบริษัทนี้จัดงานไหว้ครูบวงสรวงประจำปีวันที่ 20–21 พฤศจิกายน 2565
            คืนแรกมีศิลปินลูกทุ่งขึ้นแสดง คืนที่สองเป็นพิธีบวงสรวง
          </p>
          <SourceLinks ids={["dbd-0725564002109", "thaiger-712689"]} />
        </section>

        <section className="fbv2-about-section" aria-labelledby="about-fake-heading">
          <h2 id="about-fake-heading">เพจปลอมและการแอบอ้างชื่อ</h2>
          <p>
            ไม่กี่วันหลังงวด 16 กันยายน 2564 เธอโพสต์คลิปเตือนว่าเลขที่แพร่ในโซเชียลก่อนหน้านั้นเป็นของปลอม
            ต่อมาคมชัดลึกพบเพจที่หน้าตาแทบเหมือนกันสองเพจ เพจหนึ่งมีหมื่นกว่าไลค์ อีกเพจมี 7 แสนกว่าไลค์ในตอนนั้น
          </p>
          <p>
            ปี 2568 ยังมีรายงานว่ามีใบเลขปลอมที่อ้างชื่อเจ๊ฟองเบียร์ หากพบใบเลขหรือกลุ่มที่ขอให้โอนเงิน สมัครสมาชิก หรือกดลิงก์ ควรระวังว่าอาจเป็นการแอบอ้าง
          </p>
          <SourceLinks ids={["brighttv-warning", "komchadluek-485078", "mekkhala-profile"]} />
        </section>

        <section className="fbv2-about-section" aria-labelledby="about-down-heading">
          <h2 id="about-down-heading">ช่วงที่แนวทางไม่เข้า</h2>
          <p>
            วันที่ 19 พฤษภาคม 2565 เธอโพสต์ในเพจว่าแนวทางไม่เข้าหลายงวดติดต่อกัน ขอโทษผู้ที่ตามเลขแล้วผิดหวัง
            และบอกว่าช่วงนั้นยังไม่ต้องตามเลข ผู้ติดตามจำนวนมากเข้ามาให้กำลังใจในคอมเมนต์
          </p>
          <SourceLinks ids={["komchadluek-515605"]} />
        </section>

        <section className="fbv2-about-section" aria-labelledby="about-stats-heading">
          <h2 id="about-stats-heading">สถิติจากข่าว 116 งวด</h2>
          <p>
            เมขลานับเลขที่สื่อรายงานในชื่อเจ๊ฟองเบียร์ก่อนออกรางวัล ตั้งแต่งวด 16 พฤศจิกายน 2564 ถึง 16 ตุลาคม 2569
            แล้วเทียบกับผลสลากกินแบ่งรัฐบาลจริง
          </p>
          <ul className="fbv2-about-stats">
            {stats.map((stat) => (
              <li key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </li>
            ))}
          </ul>
          <p>
            ผลรวมสูงกว่าการสุ่ม 1.50 เท่า แต่ยังอยู่ในช่วง 3–14 เลขที่การเลือกแบบสุ่มล้วน ๆ ให้ได้ 95%
            จึงยังสรุปไม่ได้ว่าดีกว่าการเลือกเลขแบบสุ่ม และเลขที่เคยถูกไม่ได้ทำให้งวดต่อไปมีโอกาสมากขึ้น
          </p>
          <SourceLinks ids={["mekkhala-profile"]} />
        </section>

        <section className="fbv2-about-section" aria-labelledby="about-timeline-heading">
          <h2 id="about-timeline-heading">ลำดับเหตุการณ์ที่มีหลักฐาน</h2>
          <p>เฉพาะเหตุการณ์ที่มีแหล่งข่าวหรือข้อมูลทะเบียนรองรับ เรียงจากเก่าไปใหม่</p>
          <ol className="fbv2-about-timeline">
            {aboutTimeline.map((event) => (
              <li key={`${event.dateIso}-${event.title}`}>
                <time dateTime={event.dateIso}>{event.dateLabel}</time>
                <h3>{event.title}</h3>
                <p>{event.detail}</p>
                <SourceLinks ids={event.sourceIds} />
              </li>
            ))}
          </ol>
        </section>
      </div>

      {hasAd ? <AdSlot slot="about-inline" /> : null}

      <section className="fbv2-about-section fbv2-about-related" aria-labelledby="about-news-heading">
        <h2 id="about-news-heading">ข่าวที่เกี่ยวข้อง</h2>
        <Suspense fallback={<Skeleton label="กำลังโหลดข่าวที่เกี่ยวข้อง" />}>
          <AboutRelatedNews />
        </Suspense>
      </section>

      <section className="fbv2-about-section fbv2-about-sources" aria-labelledby="about-sources-heading">
        <h2 id="about-sources-heading">แหล่งอ้างอิงและการตรวจสอบ</h2>
        <p>
          ตรวจลิงก์ทุกรายการและเทียบเลขรางวัลกับสำนักงานสลากกินแบ่งรัฐบาลเมื่อวันที่{" "}
          <time dateTime={aboutVerifiedIso}>{aboutVerifiedLabel}</time> ข้อมูลทะเบียนบริษัทแสดงเฉพาะชื่อ เลขทะเบียน วันจดทะเบียน ทุน และวัตถุประสงค์
        </p>
        <ol className="fbv2-about-source-list">
          {aboutSources.map((source) => (
            <li key={source.id}>
              <ExternalSource source={source} />
              <span>{source.topic}</span>
            </li>
          ))}
        </ol>
      </section>

      <nav className="fbv2-about-next" aria-labelledby="about-next-heading">
        <h2 id="about-next-heading">อ่านต่อ</h2>
        <ul>
          <li>
            <Link href="/guides">แนวทางที่สื่อบันทึกไว้</Link>
          </li>
          <li>
            <Link href="/news">ข่าวทั้งหมด</Link>
          </li>
          <li>
            <Link href="/results">ตรวจผลสลาก</Link>
          </li>
          <li>
            <a href={site.gloUrl} target="_blank" rel="noopener noreferrer">
              สำนักงานสลากกินแบ่งรัฐบาล
              <span className="fbv2-sr-only"> (เปิดในแท็บใหม่)</span>
            </a>
          </li>
        </ul>
      </nav>
    </main>
  );
}
