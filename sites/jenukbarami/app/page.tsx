import Link from "next/link";
import { AdSlot } from "@/components/ad-slot";
import { PortraitCard } from "@/components/portrait-card";
import { getFeedStories } from "@/lib/feed";
import { formatThaiDate, formatThaiDateTime } from "@/lib/format";
import { guides, principles, site } from "@/lib/site";

export default async function HomePage() {
  const stories = await getFeedStories();
  const lead = stories[0];
  const rest = stories.slice(1, 4);

  return (
    <main>
      <section className="stage">
        <div className="shell stage-grid">
          <PortraitCard />
          <div className="stage-copy">
            <p className="kicker">{site.domain}</p>
            <h1>{site.name}</h1>
            <p className="lede">{site.description}</p>
            <p className="stage-links">
              <Link href="/guides" className="btn gold">
                ดูแนวทางที่เผยแพร่
              </Link>
              <Link href="/news" className="btn line">
                อ่านข่าวจากฟีด
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section className="band band-paper">
        <div className="shell">
          <AdSlot slot="home-leaderboard" />
          <div className="principles">
            {principles.map((item) => (
              <article key={item.title}>
                <h2>{item.title}</h2>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band band-leaf">
        <div className="shell">
        <div className="section-head">
          <p className="kicker">แนวทางที่เผยแพร่</p>
          <h2>ตัวเลขที่มีแหล่งให้ย้อน</h2>
          <Link href="/guides">ทั้งหมด</Link>
        </div>
        <div className="rail">
          {guides.map((item) => (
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

      <section className="band band-white">
        <div className="shell">
          <div className="section-head">
            <p className="kicker">ข่าวล่าสุด</p>
            <h2>จากฟีด News Intake</h2>
            <Link href="/news">ดูข่าวทั้งหมด</Link>
          </div>
          {lead ? (
            <>
              <article className="lead-card">
                {lead.images[0] ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={lead.images[0].url} alt="" className="lead-image" width={lead.images[0].width} height={lead.images[0].height} />
                ) : null}
                <div>
                  <p className="meta">
                    {lead.kicker} · {formatThaiDate(lead.publishedAt)}
                  </p>
                  <h3>
                    <Link href={`/news/${lead.slug}`}>{lead.title}</Link>
                  </h3>
                  <p className="published">{formatThaiDateTime(lead.publishedAt)}</p>
                  <p>{lead.summary}</p>
                </div>
              </article>
              <ul className="news-list">
                {rest.map((item) => (
                  <li key={item.slug}>
                    <time dateTime={item.publishedAt}>{formatThaiDate(item.publishedAt)}</time>
                    <div>
                      <p className="meta">{item.kicker}</p>
                      <Link href={`/news/${item.slug}`}>{item.title}</Link>
                    </div>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <p className="empty">ข่าวจากฟีดจะแสดงเมื่อเซิร์ฟเวอร์มีคีย์ของเจ๊นุ๊ก</p>
          )}
        </div>
      </section>
    </main>
  );
}
