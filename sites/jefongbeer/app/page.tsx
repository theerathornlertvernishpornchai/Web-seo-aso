import type { Metadata } from "next";
import Link from "next/link";
import { HomeAdSlot } from "@/components/home-ad-slot";
import { HomePortrait } from "@/components/home-portrait";
import { Button, EmptyState, ErrorState, NewsCard, ResultCard } from "@/components/v2";
import { getFeedStoriesState } from "@/lib/feed";
import { isUnavailableSource, UNAVAILABLE_SOURCE_STATUS } from "@/lib/guides";
import { getLatestLottery } from "@/lib/lottery";
import { guides, principles, site } from "@/lib/site";
import "./v2/components.css";
import "./v2/home.css";

export const metadata: Metadata = {
  title: { absolute: `${site.name} | ข่าว แนวทางเลข และผลสลาก` },
  description: site.description,
  alternates: { canonical: "/" },
};

export default async function HomePage() {
  const news = await getFeedStoriesState();
  const official = await getLatestLottery();
  const featuredGuides = guides.slice(0, 2);

  return (
    <main className="fb-v2 fbv2-home">
      <section className="fbv2-home-hero" aria-labelledby="home-hero-heading">
        <div className="fbv2-home-wrap fbv2-home-hero-grid">
          <div className="fbv2-home-hero-copy">
            <p className="fbv2-kicker">{site.domain}</p>
            <h1 id="home-hero-heading">{site.name}</h1>
            <p className="fbv2-home-lede">
              คลังข่าวและแนวทางเลขที่สื่อบันทึกไว้ แยกจากผลรางวัลของสำนักงานสลากกินแบ่งรัฐบาล
            </p>
            <div className="fbv2-home-actions">
              <Button href="/news" variant="accent">
                ดูข่าวล่าสุด
              </Button>
              <Button href="/guides" variant="ghost">
                ดูแนวทางที่บันทึกไว้
              </Button>
              <Button href="/results" variant="ghost">
                ตรวจผลสลาก
              </Button>
            </div>
          </div>
          <HomePortrait />
        </div>
      </section>

      <section id="latest-results" className="fbv2-home-section fbv2-home-results" aria-labelledby="home-results-heading">
        <div className="fbv2-home-wrap">
          <div className="fbv2-home-section-head">
            <div>
              <p className="fbv2-kicker">ผลประกาศล่าสุด</p>
              <h2 id="home-results-heading">ผลสลากทางการ</h2>
            </div>
            <Link href="/results">ตรวจผลสลาก</Link>
          </div>
          {official ? (
            <ResultCard draw={official} />
          ) : (
            <EmptyState
              title="ยังแสดงผลประกาศล่าสุดไม่ได้"
              description="ยังดึงผลจากสำนักงานสลากกินแบ่งรัฐบาลไม่ได้ในขณะนี้ จึงไม่แสดงตัวเลขแทน"
              action={
                <a href={site.gloUrl} rel="noopener noreferrer">
                  ตรวจผลที่สำนักงานสลากกินแบ่งรัฐบาล
                </a>
              }
            />
          )}
          {official ? (
            <p className="fbv2-home-note">
              ตัวเลขชุดนี้มาจากประกาศของสำนักงานสลากกินแบ่งรัฐบาล ใช้เพื่อตรวจผลเท่านั้น{" "}
              <a href={official.pdfUrl || site.gloUrl} rel="noopener noreferrer">
                เปิดแหล่งยืนยันผลทางการ
              </a>
            </p>
          ) : null}
        </div>
      </section>

      <section className="fbv2-home-section fbv2-home-guides" aria-labelledby="home-guides-heading">
        <div className="fbv2-home-wrap">
          <div className="fbv2-home-section-head">
            <div>
              <p className="fbv2-kicker">แนวทางที่บันทึกไว้</p>
              <h2 id="home-guides-heading">ตัวเลขที่มีแหล่งให้ย้อน</h2>
            </div>
            <Link href="/guides">ดูทั้งหมด</Link>
          </div>
          <div className="fbv2-home-guide-grid">
            {featuredGuides.map((item) => (
              <article key={item.draw} className="fbv2-card fbv2-home-guide">
                <p className="fbv2-kicker">บันทึกจากสื่อ</p>
                <h3>{item.draw}</h3>
                <p>วันที่เผยแพร่ {item.published}</p>
                <p>{item.note}</p>
                <ul>
                  {item.chips.map((chip) => (
                    <li key={chip}>{chip}</li>
                  ))}
                </ul>
                {isUnavailableSource(item.href) ? (
                  <p>
                    <strong>{item.source}</strong>
                    <br />
                    {UNAVAILABLE_SOURCE_STATUS}
                  </p>
                ) : (
                  <p>
                    <a href={item.href} rel="noopener noreferrer">
                      {item.source}
                    </a>
                  </p>
                )}
              </article>
            ))}
          </div>
          <p className="fbv2-home-note">
            ตัวเลขเป็นแนวทางตามความเชื่อส่วนบุคคล ไม่การันตีผลรางวัล และไม่ใช่ประกาศของสำนักงานสลากกินแบ่งรัฐบาล
          </p>
        </div>
      </section>

      <section className="fbv2-home-section fbv2-home-news" aria-labelledby="home-news-heading">
        <div className="fbv2-home-wrap">
          <div className="fbv2-home-section-head">
            <div>
              <p className="fbv2-kicker">ข่าวล่าสุด</p>
              <h2 id="home-news-heading">ความเคลื่อนไหว</h2>
            </div>
            <Link href="/news">ดูข่าวทั้งหมด</Link>
          </div>
          {news.status === "ready" ? (
            <div className="fbv2-home-news-grid">
              {news.stories.slice(0, 4).map((item) => (
                <NewsCard
                  key={item.slug}
                  href={`/news/${item.slug}`}
                  title={item.title}
                  summary={item.summary}
                  publishedAt={item.publishedAt}
                  kicker={item.kicker}
                  imageUrl={item.images[0]?.url}
                  imageAlt=""
                  imageWidth={item.images[0]?.width}
                  imageHeight={item.images[0]?.height}
                  source={item.sources[0]?.name}
                />
              ))}
            </div>
          ) : news.status === "error" ? (
            <ErrorState
              title="ยังโหลดข่าวล่าสุดไม่ได้"
              description="ขณะนี้ยังแสดงรายการข่าวไม่ได้ ลองเปิดหน้าข่าวอีกครั้งในภายหลัง"
              action={<Link href="/news">ไปหน้าข่าวสาร</Link>}
            />
          ) : (
            <EmptyState
              title="ยังไม่มีข่าวล่าสุดให้แสดง"
              description="เมื่อมีข่าวที่เผยแพร่แล้ว รายการจะปรากฏที่นี่พร้อมวันที่และแหล่งที่มา"
              action={<Link href="/news">ไปหน้าข่าวสาร</Link>}
            />
          )}
        </div>
      </section>

      <div className="fbv2-home-wrap">
        <HomeAdSlot slot="home-leaderboard" />
      </div>

      <section className="fbv2-home-section fbv2-home-trust" aria-labelledby="home-trust-heading">
        <div className="fbv2-home-wrap">
          <p className="fbv2-kicker">ความโปร่งใส</p>
          <h2 id="home-trust-heading">แยกข่าว แนวทาง และผลรางวัล</h2>
          <ul className="fbv2-home-trust-list">
            {principles.map((item) => (
              <li key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
          <p className="fbv2-home-trust-links">
            <Link href="/about">อ่านประวัติสาธารณะ</Link>
            <Link href="/policy">นโยบายการเผยแพร่</Link>
          </p>
        </div>
      </section>
    </main>
  );
}
