import Link from "next/link";
import { AdSlot } from "@/components/ad-slot";
import { FoamStage } from "@/components/foam-stage";
import { getFeedStories } from "@/lib/feed";
import { getLatestLottery } from "@/lib/lottery";
import { formatThaiDate } from "@/lib/format";
import { guides, principles, site } from "@/lib/site";

export default async function HomePage() {
  const stories = await getFeedStories();
  const official = await getLatestLottery();

  return (
    <main>
      <section className="stage">
        <div className="shell stage-grid">
          <div className="stage-copy">
            <p className="kicker">{site.domain}</p>
            <h1>{site.name}</h1>
            <p className="lede">{site.description}</p>
            <p className="stage-links">
              <Link href="/guides" className="btn gold">
                ดูแนวทางที่บันทึกไว้
              </Link>
              <Link href="/about" className="btn line">
                อ่านประวัติสาธารณะ
              </Link>
              <a href="#latest-results" className="btn line">
                ผลหวยล่าสุด
              </a>
            </p>
          </div>
          <FoamStage />
        </div>
      </section>

      <section id="latest-results" className="band">
        <div className="shell">
          <p className="kicker">ผลประกาศล่าสุด</p>
          {official ? (
            <>
              <h2>งวด {official.label}</h2>
              <p className="foam-first">{official.prizes.first}</p>
              <p>
                ท้าย 2 ตัว {official.prizes.back2} · หน้า 3 ตัว {official.prizes.front3.join(" ")} · ท้าย 3 ตัว{" "}
                {official.prizes.back3.join(" ")}
              </p>
              <p>
                <Link href="/results">ตรวจเลขกับผลนี้</Link>
              </p>
            </>
          ) : (
            <p>ยังดึงผลประกาศจากสำนักงานสลากกินแบ่งรัฐบาลไม่ได้</p>
          )}
        </div>
      </section>

      <section className="band">
        <div className="shell">
          <AdSlot slot="home-leaderboard" />
        </div>
      </section>

      <section className="band band-ice">
        <div className="shell principles">
          {principles.map((item) => (
            <article key={item.title}>
              <h2>{item.title}</h2>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="band band-white">
        <div className="shell">
          <div className="section-head">
            <p className="kicker">แนวทางที่บันทึกไว้</p>
            <h2>ตัวเลขที่มีแหล่งให้ย้อน</h2>
            <Link href="/guides">ทั้งหมด</Link>
          </div>
          <div className="rail">
            {guides.slice(0, 2).map((item) => (
              <article key={item.draw} className="guide-card">
                <h3>{item.draw}</h3>
                <p>{item.note}</p>
                <ul>
                  {item.chips.map((chip) => (
                    <li key={chip}>{chip}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="disclaimer">
            ตัวเลขเป็นแนวทางตามความเชื่อส่วนบุคคล ไม่การันตีผลรางวัล และไม่ใช่ประกาศของสำนักงานสลากกินแบ่งรัฐบาล
          </p>
        </div>
      </section>

      <section className="band band-mist">
        <div className="shell">
          <div className="section-head">
            <p className="kicker">ข่าวล่าสุด</p>
            <h2>ความเคลื่อนไหว</h2>
            <Link href="/news">ดูข่าวทั้งหมด</Link>
          </div>
          {stories.length > 0 ? (
            <ul className="story-stack">
              {stories.slice(0, 4).map((item) => (
                <li key={item.slug}>
                  <time dateTime={item.publishedAt}>{formatThaiDate(item.publishedAt)}</time>
                  <h3>
                    <Link href={`/news/${item.slug}`}>{item.title}</Link>
                  </h3>
                  <p>{item.summary}</p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="empty">ข่าวจากฟีดจะแสดงเมื่อเซิร์ฟเวอร์มีคีย์ของเจ๊ฟองเบียร์</p>
          )}
        </div>
      </section>
    </main>
  );
}
