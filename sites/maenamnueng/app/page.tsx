import Image from "next/image";
import Link from "next/link";
import { AdSlot, Container } from "@/components/ui";
import { DrawResult } from "@/components/draw-result";
import { SampleNotice } from "@/components/editorial";
import {
  articles,
  draws,
  faqs,
  guides,
  latestAnnouncedDraw,
  news,
  profile,
  sampleNotice,
  upcomingDraw,
} from "@/lib/content";
import { formatThaiDate } from "@/lib/format";
import { site } from "@/lib/site";

export default function HomePage() {
  const latest = latestAnnouncedDraw();
  const nextDraw = upcomingDraw();
  const leadGuide = guides[0];
  const leadNews = news[0];

  return (
    <>
      <section className="hero-stage">
        <div className="hero-orb hero-orb-a" aria-hidden />
        <div className="hero-orb hero-orb-b" aria-hidden />
        <Container className="relative grid items-center gap-12 py-14 lg:grid-cols-12 lg:py-20">
          <div className="order-2 lg:order-1 lg:col-span-7">
            <p className="hero-kicker rise-in">คลังข่าวที่ตรวจแหล่งได้</p>
            <h1 className="hero-title">{site.name}</h1>
            <div className="gold-rule" aria-hidden />
            <p className="rise-in delay-1 mt-6 max-w-xl text-lg leading-8 text-ivory/90 sm:text-xl">
              {site.tagline} แยกข่าว ความเคลื่อนไหว และตัวเลขให้อ่านในหน้าที่ตรวจย้อนได้
            </p>
            <p className="rise-in delay-2 mt-4 max-w-xl text-base leading-8 text-ivory/75">{profile.summary}</p>
            <div className="rise-in delay-3 mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/guides" className="btn-gold">
                ดูแนวทางเลขที่เผยแพร่
              </Link>
              <Link href="/results" className="btn-line">
                ตรวจผลสลาก
              </Link>
            </div>
            {nextDraw || latest ? (
              <div className="rise-in delay-3 mt-8 grid gap-3 sm:grid-cols-2">
                {nextDraw ? (
                  <p className="hero-chip text-sm">
                    <span className="block text-xs text-gold">งวดถัดไป</span>
                    <span className="mt-1 block text-base text-ivory">{nextDraw.label}</span>
                  </p>
                ) : null}
                {latest ? (
                  <p className="hero-chip text-sm">
                    <span className="block text-xs text-gold">ประกาศแล้ว</span>
                    <span className="mt-1 block text-base text-ivory">{latest.label}</span>
                  </p>
                ) : null}
              </div>
            ) : null}
          </div>
          <div className="order-1 lg:order-2 lg:col-span-5">
            <figure className="portrait-wrap relative mx-auto max-w-md">
              <span className="corner corner-tl" aria-hidden />
              <span className="corner corner-br" aria-hidden />
              <span className="portrait-ring" aria-hidden />
              <Image
                src={site.portrait}
                alt={site.portraitAlt}
                width={719}
                height={798}
                priority
                sizes="(min-width: 1024px) 380px, 100vw"
                className="relative h-auto w-full object-cover"
              />
              <figcaption className="relative mt-4 text-sm text-ivory/80">
                {latest ? (
                  <>
                    <span className="text-gold">งวดล่าสุดในคลัง</span>
                    <span className="mx-2 text-ivory/40">·</span>
                    {latest.label}
                  </>
                ) : (
                  "ภาพบุคคลสำหรับหน้าแรก"
                )}
              </figcaption>
            </figure>
          </div>
        </Container>
        <svg className="hero-river" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden>
          <path className="wave wave-a" d="M0 70 C 180 20, 320 110, 520 70 S 860 20, 1080 74 1320 120, 1440 60" />
          <path className="wave wave-b" d="M0 90 C 220 50, 380 120, 600 86 S 980 40, 1200 92 1500 70, 1600 80" />
        </svg>
      </section>

      <Container className="py-6">
        <AdSlot slot="home-leaderboard" />
      </Container>

      <Container className="grid gap-12 py-8 lg:grid-cols-12">
        <section className="lg:col-span-7">
          <div className="flex items-end justify-between gap-4 pb-3">
            <h2 className="text-2xl font-semibold text-burgundy">ข่าวสารล่าสุด</h2>
            <Link href="/news" className="text-sm text-ruby underline underline-offset-4">
              ทั้งหมด
            </Link>
          </div>
          <hr className="section-rule" />
          <article className="mt-6">
            <p className="text-xs tracking-[0.18em] text-gold uppercase">{leadNews.kicker}</p>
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
            {news.slice(1).map((item) => (
              <li key={item.slug} className="story-row grid gap-2 border-b border-gold/30 px-2 py-4 sm:grid-cols-[9rem_1fr] sm:gap-6">
                <time className="text-sm text-charcoal/60" dateTime={item.publishedAt}>
                  {formatThaiDate(item.publishedAt)}
                </time>
                <div>
                  <p className="text-xs tracking-[0.16em] text-gold uppercase">{item.kicker}</p>
                  <Link href={`/news/${item.slug}`} className="mt-1 block text-lg leading-7 hover:text-ruby">
                    {item.title}
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <aside className="lg:col-span-5">
          <div className="guide-panel border border-gold/40 p-5 sm:p-6">
            <p className="text-xs tracking-[0.18em] text-gold">แนวทางเลข</p>
            <h2 className="mt-2 text-2xl font-semibold text-burgundy">
              <Link href={`/guides/${leadGuide.slug}`} className="hover:text-ruby">
                {leadGuide.title}
              </Link>
            </h2>
            <p className="mt-3 text-sm leading-7 text-charcoal/75">{leadGuide.summary}</p>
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
        </aside>
      </Container>

      <section className="border-y border-gold/40 bg-white">
        <Container className="py-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs tracking-[0.22em] text-gold uppercase">ผลสลากกินแบ่งรัฐบาล</p>
              <h2 className="mt-2 text-3xl font-semibold text-burgundy">
                {latest ? `งวด ${latest.label}` : "ผลรางวัล"}
              </h2>
            </div>
            <Link href="/results" className="text-sm text-ruby underline underline-offset-4">
              หน้าผลสลาก
            </Link>
          </div>
          <div className="mt-6">
            <SampleNotice text={sampleNotice} />
          </div>
          {latest?.prizes ? (
            <div className="mt-6">
              <DrawResult prizes={latest.prizes} />
            </div>
          ) : null}
        </Container>
      </section>

      <Container className="py-14">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-2xl font-semibold text-burgundy">ย้อนหลังแยกตามงวด</h2>
          <Link href="/archive" className="text-sm text-ruby underline underline-offset-4">
            ทุกงวด
          </Link>
        </div>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {draws.map((draw) => (
            <li key={draw.id}>
              <Link href={`/archive/${draw.id}`} className="draw-card">
                <p className="text-xs tracking-[0.16em] text-gold uppercase">
                  {draw.status === "announced" ? "ประกาศแล้ว" : "รอประกาศ"}
                </p>
                <p className="mt-2 text-lg font-medium text-burgundy">{draw.label}</p>
                <p className="mt-3 text-sm text-charcoal/70">
                  {draw.prizes ? `รางวัลที่ 1 ${draw.prizes.first}` : "ยังไม่มีผลในคลัง"}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </Container>

      <section className="border-y border-gold/40 bg-white">
        <Container className="grid gap-8 py-14 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold text-burgundy">บทความ</h2>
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
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-burgundy">คำถามที่พบบ่อย</h2>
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
          </div>
        </Container>
      </section>

      <Container className="py-8">
        <AdSlot slot="home-footer" size="inline" />
      </Container>
    </>
  );
}
