import Link from "next/link";
import { getFeedStories } from "@/lib/feed";
import { formatThaiDate } from "@/lib/format";
import { site } from "@/lib/site";

export default async function HomePage() {
  const stories = await getFeedStories().catch(() => []);
  const lead = stories[0];
  const rest = stories.slice(1, 8);

  return (
    <main>
      <section className="banner">
        <div className="banner-inner">
          <p className="kicker">{site.domain}</p>
          <h1>{site.name}</h1>
          <hr className="rule" />
          <p className="lede">ข่าวสารและอัปเดตล่าสุดของ{site.name} ดึงจาก News Intake อัตโนมัติ</p>
          <p className="nav-links">
            <Link href="/news">ดูข่าวทั้งหมด</Link>
          </p>
        </div>
      </section>

      <section className="news-panel">
        <div className="news-panel-inner">
          <div className="section-head">
            <p className="kicker">ข่าวล่าสุด</p>
            <h2>จากฟีด News Intake</h2>
          </div>

          {lead ? (
            <>
              <article className="lead-card">
                {lead.images[0] ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={lead.images[0].url} alt="" className="lead-image" />
                ) : null}
                <div>
                  <p className="meta">
                    {lead.kicker} · {formatThaiDate(lead.publishedAt)}
                  </p>
                  <h3>
                    <Link href={`/news/${lead.slug}`}>{lead.title}</Link>
                  </h3>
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
                      <p className="summary">{item.summary}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <p className="empty">ยังไม่มีข่าวจากฟีด หรือยังไม่ได้ตั้ง NEWS_FEED_API_KEY</p>
          )}
        </div>
      </section>
    </main>
  );
}
