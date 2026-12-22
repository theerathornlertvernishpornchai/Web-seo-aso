import type { Metadata } from "next";
import Link from "next/link";
import { AdSlot } from "@/components/ad-slot";
import { brandColors, muTools } from "@/lib/brand-colors";
import { sacredPlaces } from "@/lib/mongkol";
import { siteArticles } from "@/lib/stories";
import { muArt } from "@/lib/mu-art";
import { placePhoto } from "@/lib/place-photos";
import { daysUntilLabel, nextHolyDay } from "@/lib/calendar";
import { getFeedStories } from "@/lib/feed";
import { formatThaiDate } from "@/lib/format";
import { getLatestLottery } from "@/lib/lottery";
import { formatThaiFullDate, todayColor } from "@/lib/mongkol";
import { guides, site } from "@/lib/site";
import { storyImage } from "@/lib/story-image";
import { connection } from "next/server";

export const metadata: Metadata = {
  title: { absolute: "เจ๊นุ๊ก บารมีมหาเฮง | ข่าวหวย ใบเขียว และผลสลาก" },
  description:
    "ข่าวหวยเจ๊นุ๊กบารมีมหาเฮง ใบเขียวแนวทางเลข ผลสลากกินแบ่งรัฐบาล และสีมงคลประจำวัน",
  alternates: { canonical: "/" },
};

export default async function HomePage() {
  await connection();
  const [storiesAll, official] = await Promise.all([getFeedStories(), getLatestLottery()]);
  const stories = storiesAll.slice(0, 6);
  const lead = stories[0];
  const rest = stories.slice(1);
  const color = todayColor();
  const holy = nextHolyDay();
  const guide = guides[0];

  return (
    <main className="news-desk">
      <link rel="preload" href="/portrait.webp" as="image" fetchPriority="high" />
      <section className="jade-hero" aria-labelledby="brand-title">
        <div className="jade-hero-copy">
          <p className="jade-hero-draw">{guide.draw}</p>
          <h1 id="brand-title">เจ๊นุ๊ก บารมีมหาเฮง</h1>
          <p className="jade-prize-label">รางวัลที่ 1 งวดล่าสุด</p>
          <p className="jade-prize">{official ? official.prizes.first : "รอผลประกาศ"}</p>
          <p className="jade-hero-source">
            {official
              ? `งวด ${official.label} จากประกาศของสำนักงานสลากกินแบ่งรัฐบาล`
              : "ยังดึงผลงวดล่าสุดไม่ได้ เปิดหน้าตรวจผล หรือดูเลขที่สื่อบันทึกไว้ก่อน"}
          </p>
          {official ? (
            <dl className="jade-prize-row">
              <div>
                <dt>ท้าย 2 ตัว</dt>
                <dd>{official.prizes.back2}</dd>
              </div>
              <div>
                <dt>หน้า 3 ตัว</dt>
                <dd>{official.prizes.front3.join(" ")}</dd>
              </div>
              <div>
                <dt>ท้าย 3 ตัว</dt>
                <dd>{official.prizes.back3.join(" ")}</dd>
              </div>
            </dl>
          ) : null}
          <div className="jade-guide">
            <p>เลขที่สื่อบันทึกในใบเขียว</p>
            <div className="jade-nums">
              {guide.chips.map((chip) => (
                <span key={chip}>{chip}</span>
              ))}
            </div>
            <p className="jade-guide-note">{guide.note}</p>
          </div>
          <div className="jade-actions">
            <Link href="/results">ตรวจผลสลาก</Link>
            <Link href="/guides">เปิดใบเขียว</Link>
          </div>
        </div>
        <figure className="jade-hero-photo">
          <img src={site.portrait} alt={site.portraitAlt} width={768} height={768} fetchPriority="high" decoding="async" />
        </figure>
      </section>

      <div className="desk-wrap home-banner">
        <AdSlot slot="home-leaderboard" size="inline" />
      </div>

      <section className="day-rail" aria-label="ข้อมูลประจำวัน">
        <Link href="/auspicious-colors">
          <small>สีประจำวัน</small>
          <strong>
            วัน{color.day} สี{color.name}
          </strong>
          <em>{formatThaiFullDate()}</em>
        </Link>
        <Link href="/guides">
          <small>ใบเขียวล่าสุด</small>
          <strong>{guide.chips.slice(0, 4).join(" ")}</strong>
          <em>{guide.draw}</em>
        </Link>
        <Link href="/auspicious-calendar">
          <small>วันพระถัดไป</small>
          <strong>{holy ? holy.display : "เปิดปฏิทินมงคล"}</strong>
          <em>{holy ? daysUntilLabel(holy.daysUntil) : "ดูวันพระและวันหวยออก"}</em>
        </Link>
      </section>

      <section className="desk-wrap desk-section">
        <div className="section-bar">
          <h2>ข่าวล่าสุด</h2>
          <Link href="/news">ดูข่าวทั้งหมด</Link>
        </div>
        {lead ? (
          <div className="news-front">
            <Link className="news-lead" href={`/news/${lead.slug}`}>
              <img src={storyImage(lead.images, 0)} alt="" width={960} height={640} loading="lazy" decoding="async" />
              <span>
                <small>{formatThaiDate(lead.publishedAt)}</small>
                <h3>{lead.title}</h3>
                <p>{lead.summary}</p>
              </span>
            </Link>
            {rest.length ? (
              <div className="news-rest">
                {rest.map((story, index) => (
                  <Link href={`/news/${story.slug}`} key={story.slug}>
                    <img src={storyImage(story.images, index + 1)} alt="" width={240} height={168} loading="lazy" decoding="async" />
                    <span>
                      <small>{formatThaiDate(story.publishedAt)}</small>
                      <strong>{story.title}</strong>
                    </span>
                  </Link>
                ))}
              </div>
            ) : null}
          </div>
        ) : (
          <p>ยังดึงข่าวจากระบบไม่ได้ในขณะนี้</p>
        )}
      </section>

      <section className="desk-wrap desk-section">
        <h2>{brandColors.headline}</h2>
        <p className="section-note">{brandColors.note}</p>
        <div className="swatch-strip">
          {brandColors.swatches.map((item) => (
            <article key={item.name}>
              <i style={{ background: item.hex }} />
              <strong>{item.name}</strong>
              <span>{item.use}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="desk-wrap desk-section">
        <div className="section-bar">
          <h2>สีวันนี้ {color.name} และเครื่องมือประจำวัน</h2>
          <Link href="/mu">เปิดชุดสายมู</Link>
        </div>
        <p className="section-note">สีมงคล ปฏิทิน ทำนายฝัน บทสวด และพิกัดสายมู ใช้ประกอบความเชื่อส่วนบุคคล</p>
        <div className="tool-gallery">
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
        <div className="section-bar">
          <h2>สถานที่ที่คนนิยมไปไหว้</h2>
          <Link href="/sacred-places">ดูพิกัดทั้งหมด</Link>
        </div>
        <div className="place-gallery">
          {sacredPlaces.filter((item) => ["kham-chanod", "wat-phra-that-phanom", "doi-suthep"].includes(item.slug)).map((item) => {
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
      </section>

      <section className="desk-wrap desk-section">
        <div className="section-bar">
          <h2>ความเชื่อและชีวิตประจำวัน</h2>
          <Link href="/articles">อ่านเรื่องราวทั้งหมด</Link>
        </div>
        <div className="story-gallery">
          {siteArticles.slice(0, 3).map((item) => (
            <Link href={`/articles/${item.slug}`} key={item.slug}>
              {item.image ? <img src={item.image.src} alt={item.image.alt} width={1400} height={900} loading="lazy" decoding="async" /> : null}
              <small>{item.kicker}</small>
              <strong>{item.title}</strong>
              <em>{item.summary}</em>
            </Link>
          ))}
        </div>
      </section>

      <section className="desk-wrap about-teaser">
        <img src={site.portrait} alt={site.portraitAlt} width={640} height={800} loading="lazy" decoding="async" />
        <div>
          <h2>เรื่องที่สื่อบันทึกเกี่ยวกับเจ๊นุ๊ก</h2>
          <p>
            หน้าประวัติเล่าเหตุการณ์ที่มีข่าวรองรับ ตั้งแต่ชื่อเริ่มเป็นที่พูดถึงในปี 2565 การซื้อสลาก 534 ใบ
            กฐินที่เชียงราย พิธีที่บ้านดุง และใบเขียวที่สื่อเผยแพร่ โดยไม่ใส่ชื่อจริงหรือวันเกิดที่สื่อหลักยังไม่ได้ยืนยัน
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
