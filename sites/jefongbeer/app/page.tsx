import type { Metadata } from "next";
import Link from "next/link";
import { DeferredImage } from "@/components/deferred-image";
import { HomeAdSlot } from "@/components/home-ad-slot";
import { brandColors, muTools } from "@/lib/brand-colors";
import { sacredPlaces } from "@/lib/mongkol";
import { siteArticles } from "@/lib/stories";
import { muArt } from "@/lib/mu-art";
import { placePhoto } from "@/lib/place-photos";
import { daysUntilLabel, nextHolyDay } from "@/lib/calendar";
import { getFeedStoriesState } from "@/lib/feed";
import { formatThaiDate } from "@/lib/format";
import { getLatestLottery } from "@/lib/lottery";
import { formatThaiFullDate, todayColor } from "@/lib/mongkol";
import { guides, site } from "@/lib/site";
import { storyImage } from "@/lib/story-image";
import { connection } from "next/server";

export const metadata: Metadata = {
  title: { absolute: "เจ๊ฟองเบียร์ 888 | ข่าวหวย แนวทางเลข และผลสลาก" },
  description:
    "ข่าวหวยเจ๊ฟองเบียร์ แนวทางเลขที่สื่อบันทึก ผลสลากกินแบ่งรัฐบาล และสีมงคลประจำวัน",
  alternates: { canonical: "/" },
};

export default async function HomePage() {
  await connection();
  const [news, official] = await Promise.all([getFeedStoriesState(), getLatestLottery()]);
  const stories = news.status === "ready" ? news.stories.slice(0, 6) : [];
  const lead = stories[0];
  const color = todayColor();
  const holy = nextHolyDay();
  const guide = guides[0];

  return (
    <main className="news-desk">
      <link rel="preload" href="/portrait-a-mobile.webp" as="image" fetchPriority="high" media="(max-width: 767px)" />
      <link rel="preload" href="/portrait-a.webp" as="image" fetchPriority="high" media="(min-width: 768px)" />
      <section className="night-stage" aria-labelledby="brand-title">
        <img
          src="/portrait-a-mobile.webp"
          srcSet="/portrait-a-mobile.webp 720w, /portrait-a.webp 768w"
          sizes="(max-width: 767px) 92vw, 768px"
          alt={site.portraitAlt}
          width={768}
          height={1024}
          fetchPriority="high"
          decoding="async"
        />
        <div className="night-stage-shade" aria-hidden="true" />
        <div className="night-stage-bar">
          <div>
            <p className="desk-kicker">ข่าวหวยเจ๊ฟองเบียร์ 888</p>
            <h1 id="brand-title">เจ๊ฟองเบียร์ 888</h1>
            <p className="night-prize-label">รางวัลที่ 1 งวดล่าสุด</p>
            <p className="night-prize">{official ? official.prizes.first : "------"}</p>
            <p>
              {official
                ? `งวด ${official.label} จากประกาศของสำนักงานสลากกินแบ่งรัฐบาล`
                : "ยังดึงผลงวดล่าสุดไม่ได้ เปิดหน้าตรวจผล หรือดูเลขที่สื่อบันทึกไว้ก่อน"}
            </p>
          </div>
          <div className="night-actions">
            <Link href="/results">ตรวจผลสลาก</Link>
            <Link href="/guides">แนวทางเลขงวดนี้</Link>
          </div>
        </div>
      </section>

      <section className="night-meta" aria-label="ข้อมูลประจำวัน">
        <div>
          <small>ท้าย 2 ตัว</small>
          <strong>{official ? official.prizes.back2 : "—"}</strong>
          <em>{official ? `งวด ${official.label}` : "รอผลประกาศ"}</em>
        </div>
        <Link href="/auspicious-colors">
          <small>สีประจำวัน</small>
          <strong>
            วัน{color.day} สี{color.name}
          </strong>
          <em>{formatThaiFullDate()}</em>
        </Link>
        <Link href="/auspicious-calendar">
          <small>วันพระถัดไป</small>
          <strong>{holy ? holy.display : "เปิดปฏิทินมงคล"}</strong>
          <em>{holy ? daysUntilLabel(holy.daysUntil) : "ดูวันพระและวันหวยออก"}</em>
        </Link>
        <Link href="/guides">
          <small>แนวทางล่าสุด</small>
          <strong>{guide.chips.slice(0, 4).join(" ")}</strong>
          <em>{guide.draw}</em>
        </Link>
      </section>

      {official ? (
        <section className="desk-wrap night-results" aria-label="ผลสลากงวดล่าสุด">
          <p>
            หน้า 3 ตัว <strong>{official.prizes.front3.join(" ")}</strong>
            <span>ท้าย 3 ตัว <strong>{official.prizes.back3.join(" ")}</strong></span>
          </p>
        </section>
      ) : null}

      <div className="desk-wrap home-banner">
        <HomeAdSlot slot="home-leaderboard" />
      </div>

      <section className="desk-wrap desk-board">
        <div>
          <p className="desk-kicker">ข่าวล่าสุด</p>
          <h2>หัวข้อข่าวหวย</h2>
          {stories.length ? (
            <div className="dream-list">
              {stories.map((story, index) => (
                <Link className="news-row" href={`/news/${story.slug}`} key={story.slug}>
                  <DeferredImage src={storyImage(story.images, index)} alt="" width={296} height={192} />
                  <span>
                    <small>{formatThaiDate(story.publishedAt)}</small>
                    <h3>{story.title}</h3>
                    <p>{story.summary}</p>
                  </span>
                </Link>
              ))}
            </div>
          ) : (
            <p>ยังดึงข่าวจากระบบไม่ได้ในขณะนี้</p>
          )}
        </div>
        <aside>
          <p className="desk-kicker">ใบแนวทางล่าสุด</p>
          <article className="guide-slip">
            <h3>{guide.draw}</h3>
            <div className="chip-row">
              {guide.chips.map((chip) => (
                <span key={chip}>{chip}</span>
              ))}
            </div>
            <p>{guide.note}</p>
            <p>
              <Link href="/guides">เปิดบันทึกแนวทาง</Link>
            </p>
          </article>
          {lead ? (
            <p style={{ marginTop: "0.8rem" }}>
              ข่าวเด่น: <Link href={`/news/${lead.slug}`}>{lead.title}</Link>
            </p>
          ) : null}
        </aside>
      </section>

      <section className="desk-wrap desk-section">
        <p className="desk-kicker">สีประจำแบรนด์</p>
        <h2>{brandColors.headline}</h2>
        <p>{brandColors.note}</p>
        <div className="color-row" style={{ marginTop: "0.9rem" }}>
          {brandColors.swatches.map((item) => (
            <article className="color-chip" key={item.name}>
              <i style={{ background: item.hex }} />
              <strong>{item.name}</strong>
              <span>{item.use}</span>
              <small>{item.source}</small>
            </article>
          ))}
        </div>
      </section>

      <section className="desk-wrap desk-mu">
        <p className="desk-kicker">สายมูประจำวัน</p>
        <h2>สีมงคล ปฏิทิน และเครื่องมือประจำวัน</h2>
        <p>
          วันนี้สีประจำวันคือ{color.name} ตามปฏิทินไทยที่ใช้กันทั่วไป ชุดข้อมูลนี้ยืมจากคลังมงคลของแม่น้ำหนึ่ง
          เพื่อให้เปิดดูคู่กับข่าวหวยได้
        </p>
        <div className="tool-grid">
          {muTools.map((tool) => {
            const art = muArt[tool.href as keyof typeof muArt];
            return (
              <Link href={tool.href} key={tool.href}>
                {art ? <img src={art.src} alt={art.alt} width={1400} height={900} loading="lazy" decoding="async" /> : null}
                <strong>{tool.title}</strong>
                <p>{tool.text}</p>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="desk-wrap desk-section">
        <p className="desk-kicker">พิกัดสายมู</p>
        <h2>สถานที่ที่คนนิยมไปไหว้</h2>
        <div className="place-home">
          {sacredPlaces.filter((item) => ["wat-saman-rattanaram", "erawan-shrine", "wat-sothon"].includes(item.slug)).map((item) => {
            const photo = placePhoto(item.slug);
            return (
              <Link href={`/sacred-places#${item.slug}`} key={item.slug}>
                {photo ? <img src={photo.src} alt={photo.alt} width={1400} height={900} loading="lazy" decoding="async" /> : null}
                <small>{item.province}</small>
                <strong>{item.name}</strong>
                <p>{item.summary}</p>
              </Link>
            );
          })}
        </div>
        <p>
          <Link href="/sacred-places">ดูพิกัดทั้งหมด</Link>
        </p>
      </section>

      <section className="desk-wrap desk-section">
        <p className="desk-kicker">เรื่องราว</p>
        <h2>ความเชื่อและชีวิตประจำวัน</h2>
        <div className="story-grid">
          {siteArticles.slice(0, 3).map((item) => (
              <Link className="story-card" href={`/articles/${item.slug}`} key={item.slug}>
                {item.image ? <img src={item.image.src} alt={item.image.alt} width={1400} height={900} loading="lazy" decoding="async" /> : null}
                <span>
                  <small>{item.kicker}</small>
                  <strong>{item.title}</strong>
                  <em>{item.summary}</em>
                </span>
              </Link>
            ))}
        </div>
        <p>
          <Link href="/articles">อ่านเรื่องราวทั้งหมด</Link>
        </p>
      </section>

      <section className="desk-wrap about-teaser">
        <img src="/portrait-a.webp" alt={site.portraitAlt} width={768} height={1024} loading="lazy" decoding="async" />
        <div>
          <p className="desk-kicker">ประวัติ</p>
          <h2>เรื่องที่สื่อบันทึกเกี่ยวกับเจ๊ฟองเบียร์</h2>
          <p>
            หน้าประวัติเล่าเหตุการณ์ที่มีข่าวรองรับ ตั้งแต่ไลฟ์เดือนกันยายน 2564 งานไหว้ครูปี 2565
            และสถิติเลขที่สื่อรายงาน โดยไม่ใส่ชื่อจริงหรือวันเกิดที่สื่อหลักยังไม่ได้ยืนยัน
          </p>
          <p>
            <Link href="/about">อ่านประวัติแบบเต็ม</Link>
          </p>
        </div>
      </section>

      <p className="desk-wrap desk-disclaimer">
        แนวทางและสีมงคลเป็นความเชื่อส่วนบุคคล ผลรางวัลยืนยันได้ที่สำนักงานสลากกินแบ่งรัฐบาลเท่านั้น
      </p>
    </main>
  );
}
