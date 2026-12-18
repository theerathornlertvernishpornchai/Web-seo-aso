import Link from "next/link";
import { Suspense } from "react";
import { DrawResult } from "@/components/draw-result";
import { PortraitStage } from "@/components/portrait-stage";
import { Reveal } from "@/components/reveal";
import { AdSlot, Container } from "@/components/ui";
import {
  articles,
  faqs,
  guides,
  news,
  profile,
} from "@/lib/content";
import { getFeedStories } from "@/lib/feed";
import { getLatestLottery, getRecentDraws } from "@/lib/lottery";
import { pageMetadata } from "@/lib/seo";
import { formatThaiDate, visibleKicker } from "@/lib/format";
import { site } from "@/lib/site";

export async function generateMetadata() {
  const official = await getLatestLottery();
  const when = official ? `งวด ${official.label}` : "งวดล่าสุด";
  return pageMetadata({
    title: `แนวทางเลข ข่าวสาร และผลสลาก ${when}`,
    description: `อัปเดตข่าวสารแม่น้ำหนึ่งและผลสลากกินแบ่งรัฐบาล${official ? ` ${official.label}` : ""} จากประกาศทางการ พร้อมคลังข่าวที่ตรวจแหล่งได้`,
    path: "/",
  });
}

function HomeHero() {
  return (
      <section className="hero-stage">
        <div className="hero-orb hero-orb-a" aria-hidden />
        <div className="hero-orb hero-orb-b" aria-hidden />
        <Container className="relative grid items-center gap-8 pt-6 pb-8 lg:grid-cols-12 lg:pt-8 lg:pb-10">
          <div className="order-2 lg:order-1 lg:col-span-7">
            <p className="hero-kicker">
              <span className="sr-only">{site.nameEn.toUpperCase()}</span>
              {site.nameEn.toUpperCase().split("").map((letter, index) => (
                <span key={`${letter}-${index}`} style={{ animationDelay: `${index * 0.045}s` }} aria-hidden>
                  {letter}
                </span>
              ))}
            </p>
            <h1 className="hero-title" data-name={site.name}>
              <span>{site.name}</span>
            </h1>
            <div className="hero-fade-rule" aria-hidden />
            <p className="hero-line mt-6 max-w-xl text-lg leading-8 text-ivory/90 sm:text-xl">
              {"แยกข่าว ความเคลื่อนไหว และตัวเลขให้อ่านในหน้าที่ตรวจย้อนได้".split(" ").map((word, index) => (
                <span key={`${word}-${index}`} className="hero-word">
                  {word}
                </span>
              ))}
            </p>
            <p className="rise-in delay-2 mt-4 max-w-xl text-base leading-8 text-ivory/75">{profile.summary}</p>
            <div className="rise-in delay-3 mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/guides" className="btn-gold">
                ดูแนวทางเลขที่เผยแพร่
              </Link>
              <Link href="/results" className="btn-line">
                ตรวจผลสลาก
              </Link>
              <a href="#latest-results" className="btn-line">
                ผลหวยล่าสุด
              </a>
            </div>
            <Suspense fallback={null}>
              <HeroChip />
            </Suspense>
          </div>
          <div className="order-1 lg:order-2 lg:col-span-5">
            <PortraitStage />
          </div>
        </Container>
        <div className="hero-river" aria-hidden>
          <svg className="hero-river-shift" viewBox="-22 0 1546 120" preserveAspectRatio="none">
            <path
              className="wave wave-a"
              d="M-22 76 C -10 73, -4 71, 0 70 C 180 20, 320 110, 520 70 S 860 20, 1080 74 1320 120, 1440 60 C 1468 50, 1496 42, 1524 36"
            />
            <path className="wave wave-b" d="M0 90 C 220 50, 380 120, 600 86 S 980 40, 1200 92 1500 70, 1600 80" />
          </svg>
        </div>
      </section>
  );
}

async function HeroChip() {
  const official = await getLatestLottery();
  if (!official) return null;
  return (
    <p className="hero-chip rise-in delay-3 mt-8 text-sm">
      <span className="block text-xs text-gold">ผลประกาศล่าสุด</span>
      <span className="mt-1 block text-base text-ivory">
        {official.label} · รางวัลที่ 1 {official.prizes.first}
      </span>
    </p>
  );
}

async function HomeRest() {
  const official = await getLatestLottery();
  const recent = await getRecentDraws();
  const leadGuide = guides[0];
  const feed = await getFeedStories();
  const stories = feed.length > 0 ? feed : news;
  const leadNews = stories[0];

  return (
    <>
      <section className="border-b border-gold/30 bg-white">
        <Container className="py-6">
          <AdSlot slot="home-leaderboard" />
        </Container>

        <Container className="grid gap-12 py-10 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <div className="flex items-end justify-between gap-4 pb-3">
            <h2 className="ink-sheen text-2xl font-semibold" data-name="ข่าวสารล่าสุด">
              <span>ข่าวสารล่าสุด</span>
            </h2>
            <Link href="/news" className="text-sm text-ruby underline underline-offset-4">
              ทั้งหมด
            </Link>
          </div>
          <hr className="section-rule" />
          <article className="mt-6">
            {visibleKicker(leadNews.kicker) ? (
              <p className="text-xs tracking-[0.18em] text-gold uppercase">{visibleKicker(leadNews.kicker)}</p>
            ) : null}
            <h3 className="mt-2 text-3xl leading-snug font-semibold text-charcoal">
              <Link href={`/news/${leadNews.slug}`} className="hover:text-ruby">
                {leadNews.title}
              </Link>
            </h3>
            <p className="mt-3 text-sm text-charcoal/60">{formatThaiDate(leadNews.publishedAt)}</p>
            <p className="mt-4 leading-8 text-charcoal/80">{leadNews.summary}</p>
          </article>
          <hr className="section-rule mt-8" />
          <ul>
            {stories.slice(1, 5).map((item) => (
              <li key={item.slug} className="story-row grid gap-2 border-b border-gold/30 px-2 py-4 sm:grid-cols-[9rem_1fr] sm:gap-6">
                <time className="text-sm text-charcoal/60" dateTime={item.publishedAt}>
                  {formatThaiDate(item.publishedAt)}
                </time>
                <div>
                  {visibleKicker(item.kicker) ? (
                    <p className="text-xs tracking-[0.16em] text-gold uppercase">{visibleKicker(item.kicker)}</p>
                  ) : null}
                  <Link href={`/news/${item.slug}`} className="block text-lg leading-7 hover:text-ruby">
                    {item.title}
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="lg:col-span-5" delay={120}>
          <div className="guide-panel border border-gold/40 p-5 sm:p-6">
            <p className="text-xs tracking-[0.18em] text-gold">แนวทางเลข</p>
            <h2 className="mt-2 text-2xl font-semibold text-burgundy">
              <Link href={`/guides/${leadGuide.slug}`} className="hover:text-ruby">
                {leadGuide.title}
              </Link>
            </h2>
            <p className="mt-3 text-sm leading-7 text-charcoal/75">{leadGuide.summary}</p>
            {leadGuide.twoDigit.length > 0 || leadGuide.threeDigit.length > 0 ? (
            <div className="mt-5 grid gap-3">
              <div>
                <p className="text-xs text-charcoal/50">เลขท้าย 2 ตัว</p>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {leadGuide.twoDigit.map((digit) => (
                    <div key={digit} className="digit-tile">
                      <span className="text-[0.65rem] text-gold">2 ตัว</span>
                      <strong>{digit}</strong>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-xs text-charcoal/50">เลข 3 ตัว</p>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {leadGuide.threeDigit.map((digit) => (
                    <div key={digit} className="digit-tile">
                      <span className="text-[0.65rem] text-gold">3 ตัว</span>
                      <strong>{digit}</strong>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            ) : null}
            <p className="mt-4 text-xs leading-6 text-charcoal/60">
              เผยแพร่ {formatThaiDate(leadGuide.publishedAt)} · {leadGuide.sources.length} แหล่งอ้างอิง
            </p>
            <Link href="/guides" className="mt-4 inline-block text-sm text-ruby underline underline-offset-4">
              ดูคลังแนวทางเลข
            </Link>
          </div>
          <div className="mt-6">
            <AdSlot slot="home-sidebar" size="rectangle" />
          </div>
        </Reveal>
      </Container>
      </section>

      <section className="border-b border-gold/30 bg-ivory">
        <Container className="py-12">
          <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p id="latest-results" className="text-xs tracking-[0.22em] text-gold uppercase">ผลสลากกินแบ่งรัฐบาล</p>
              <h2
                className="ink-sheen mt-2 text-3xl font-semibold"
                data-name={official ? `งวด ${official.label}` : "ผลรางวัล"}
              >
                <span>{official ? `งวด ${official.label}` : "ผลรางวัล"}</span>
              </h2>
            </div>
            <Link href="/results" className="text-sm text-ruby underline underline-offset-4">
              ตรวจเลขกับผลจริง
            </Link>
          </div>
          </Reveal>
          {official ? (
            <div className="mt-6">
              <DrawResult prizes={official.prizes} />
            </div>
          ) : (
            <p className="mt-6 text-sm text-charcoal/70">ยังดึงผลประกาศจากสำนักงานสลากกินแบ่งรัฐบาลไม่ได้</p>
          )}
        </Container>
      </section>

      <section className="border-b border-gold/30 bg-white">
      <Container className="py-14">
        <Reveal>
        <div className="flex items-end justify-between gap-4">
          <h2 className="ink-sheen text-2xl font-semibold" data-name="ย้อนหลังแยกตามงวด">
            <span>ย้อนหลังแยกตามงวด</span>
          </h2>
          <Link href="/archive" className="text-sm text-ruby underline underline-offset-4">
            ทุกงวด
          </Link>
        </div>
        </Reveal>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {recent.map((draw, index) => {
            const [year, month, day] = draw.date.split("-");
            const id = `${Number(year) + 543}-${month}-${day}`;
            return (
            <li key={draw.date}>
              <Reveal className="h-full" delay={index * 90}>
              <Link href={`/archive/${id}`} className="draw-card">
                <p className="text-xs tracking-[0.16em] text-gold uppercase">ประกาศแล้ว</p>
                <p className="mt-2 text-lg font-medium text-burgundy">{draw.label}</p>
                <p className="mt-3 text-sm text-charcoal/70">รางวัลที่ 1 {draw.prizes.first}</p>
              </Link>
              </Reveal>
            </li>
            );
          })}
        </ul>
      </Container>
      </section>

      <section className="border-b border-gold/30 bg-ivory">
        <Container className="grid gap-8 py-14 lg:grid-cols-2">
          <Reveal>
            <h2 className="ink-sheen text-2xl font-semibold" data-name="บทความ">
              <span>บทความ</span>
            </h2>
            <ul className="mt-6 grid gap-6">
              {articles.map((article) => (
                <li key={article.slug}>
                  <p className="text-xs tracking-[0.16em] text-gold uppercase">{article.kicker}</p>
                  <h3 className="mt-1 text-xl leading-8 font-medium">
                    <Link href={`/articles/${article.slug}`} className="hover:text-ruby">
                      {article.title}
                    </Link>
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-charcoal/70">{article.summary}</p>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={140}>
            <h2 className="ink-sheen text-2xl font-semibold" data-name="คำถามที่พบบ่อย">
              <span>คำถามที่พบบ่อย</span>
            </h2>
            <div className="mt-6 divide-y divide-gold/40 border-y border-gold/40">
              {faqs.slice(0, 4).map((item) => (
                <details key={item.question} className="faq-item py-4">
                  <summary className="cursor-pointer text-base font-medium text-charcoal">
                    {item.question}
                  </summary>
                  <p className="mt-3 text-sm leading-7 text-charcoal/75">{item.answer}</p>
                </details>
              ))}
            </div>
            <Link href="/faq" className="mt-4 inline-block text-sm text-ruby underline underline-offset-4">
              อ่านทุกคำถาม
            </Link>
          </Reveal>
        </Container>
      </section>

      <Container className="py-8">
        <AdSlot slot="home-footer" size="inline" />
      </Container>
    </>
  );
}

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <Suspense fallback={null}>
        <HomeRest />
      </Suspense>
    </>
  );
}
