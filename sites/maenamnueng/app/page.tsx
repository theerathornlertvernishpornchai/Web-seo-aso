import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { DailyDashboard } from "@/components/daily-dashboard";
import {
  BookIcon,
  CalendarIcon,
  ChevronRightIcon,
  CompareIcon,
  ImageIcon,
  StatsIcon,
  TicketIcon,
} from "@/components/icons";
import { NewsCard } from "@/components/news-card";
import { WallpaperSlider } from "@/components/wallpaper-slider";
import { DeferredImage } from "@/components/deferred-image";
import { AdSlot, Container } from "@/components/ui";
import { aiArt } from "@/lib/ai-art";
import { dreams } from "@/lib/dreams";
import { getSiteNewsStories } from "@/lib/lottery-news";
import { DailySkeleton, NewsSkeleton } from "@/components/fetch-loading";
import { getArticleFeedStories } from "@/lib/feed";
import { mongkolArticles, mongkolTools, sacredPlaces } from "@/lib/mongkol";
import { coverForPlace } from "@/lib/place-photos";
import { pageMetadata } from "@/lib/seo";
import { popularTagLinks } from "@/lib/tags";

export const metadata = pageMetadata({
  title: "แม่น้ำหนึ่ง มงคลทุกวัน สีมงคล วันพระ พิกัดสายมู และวอลเปเปอร์มงคล",
  description:
    "รวมสีมงคลประจำวัน วันพระ พิกัดสายมู บทสวด และวอลเปเปอร์มงคลฟรี พร้อมประวัติแม่น้ำหนึ่ง ข่าวสาร และผลสลากจากแหล่งที่ตรวจสอบได้",
  path: "/",
});

function HomeHero() {
  return (
    <section className="hero-stage">
      <div className="hero-photo-wrap">
        <Image
          src={aiArt.hero.src}
          alt={aiArt.hero.alt}
          fill
          preload
          loading="eager"
          fetchPriority="high"
          quality={75}
          sizes="100vw"
          className="hero-photo"
        />
        <div className="hero-photo-shade" aria-hidden />
      </div>
      <Container className="hero-copy relative z-10 grid items-start gap-8 pb-10 lg:grid-cols-12 lg:items-center lg:pt-10 lg:pb-16">
        <div className="lg:col-span-7">
          <p className="hero-kicker">มงคลทุกวัน</p>
          <h1 className="mt-2 max-w-xl text-[1.55rem] font-semibold leading-snug text-ivory sm:text-[1.85rem]">
            แม่น้ำหนึ่ง มงคลทุกวัน
          </h1>
          <p className="hero-title">
            <span>
              เริ่มต้นวันใหม่
              <br />
              ด้วยพลังใจที่ดี
            </span>
          </p>
          <p className="hero-line mt-6 text-lg leading-8 text-ivory/90 sm:text-xl lg:max-w-xl">
            สีมงคล วันพระ แนวทางหวย และผลสลากจากประกาศทางการ รวมเรื่องที่คนนิยมดูไว้ในที่เดียว
          </p>
          <div className="hero-cta-row">
            <Link href="/guides" className="hero-cta is-gold">
              <span className="hero-cta-icon" aria-hidden>
                <CompareIcon />
              </span>
              <span className="hero-cta-copy">
                <strong>เทียบแนวทางกับผลจริง</strong>
                <small>ดูเลขที่สื่อรายงาน แล้วเทียบกับผลที่ออก</small>
              </span>
              <ChevronRightIcon />
            </Link>
            <Link href="/results" className="hero-cta is-check">
              <span className="hero-cta-icon" aria-hidden>
                <TicketIcon />
              </span>
              <span className="hero-cta-copy">
                <strong>ตรวจผลหวย</strong>
                <small>เช็กเลขกับประกาศทางการ</small>
              </span>
              <ChevronRightIcon />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}

function HomeLotteryEntry() {
  return (
    <section className="border-b border-gold/30 bg-ivory">
      <Container className="py-8">
        <h2 className="text-2xl font-semibold text-burgundy">ผลหวยและแนวทาง</h2>
        <p className="mt-2 max-w-2xl text-sm leading-7 text-charcoal/70">
          เลือกดูผลรางวัลจากประกาศทางการ หรือเทียบแนวทางกับผลที่ออกจริงในหน้ารายละเอียด
        </p>
        <div className="home-lottery-links mt-5">
          <Link href="/results">
            <TicketIcon />
            ผลหวยล่าสุด
          </Link>
          <Link href="/guides">
            <CompareIcon />
            เทียบแนวทางกับผลจริง
          </Link>
          <Link href="/lottery-stats">
            <StatsIcon />
            สถิติหวย
          </Link>
          <Link href="/archive">
            <CalendarIcon />
            ผลย้อนหลัง
          </Link>
        </div>
      </Container>
    </section>
  );
}

function HomeNews() {
  return (
    <section className="border-b border-gold/30 bg-white">
      <Container className="py-8">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-2xl font-semibold text-burgundy">ข่าวหวยล่าสุด</h2>
          <Link href="/news" className="text-sm text-ruby underline underline-offset-4">
            ทั้งหมด
          </Link>
        </div>
        <Suspense fallback={<NewsSkeleton />}>
          <HomeNewsList />
        </Suspense>
      </Container>
    </section>
  );
}

async function HomeNewsList() {
  const stories = await getSiteNewsStories();

  return (
    <>
        {stories.length === 0 ? (
          <p className="mt-6 text-charcoal/70">ยังไม่มีข่าวในขณะนี้</p>
        ) : (
          <ul className="news-grid mt-5">
            {stories.slice(0, 4).map((item) => (
              <li key={item.slug}>
                <NewsCard
                  href={`/news/${item.slug}`}
                  title={item.title}
                  summary={item.summary}
                  kicker={item.kicker}
                  publishedAt={item.publishedAt}
                  image={
                    "images" in item && item.images[0]
                      ? {
                          src: item.images[0].url,
                          alt: item.images[0].alt || item.title,
                          width: item.images[0].width,
                          height: item.images[0].height,
                        }
                      : undefined
                  }
                />
              </li>
            ))}
          </ul>
        )}
    </>
  );
}

function HomeTools() {
  return (
    <section className="border-b border-gold/30 bg-ivory">
      <Container className="py-8">
        <h2 className="text-2xl font-semibold text-burgundy">เลือกมงคลที่เหมาะกับคุณ</h2>
        <p className="mt-2 text-charcoal/70">เริ่มจากเรื่องที่ใช้ได้ทุกวัน</p>
        <ul className="v3-tools mt-5">
          {mongkolTools.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="v3-tool">
                <span className="v3-tool-art">
                  <DeferredImage
                    src={item.image.src}
                    alt={item.image.alt}
                    className="v3-tool-img"
                    style={{
                      position: "absolute",
                      inset: 0,
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      ...("imagePosition" in item ? { objectPosition: item.imagePosition } : {}),
                    }}
                  />
                </span>
                <span className="v3-tool-body">
                  <span className="v3-tool-title">{item.title}</span>
                  <span className="v3-tool-text">{item.text}</span>
                  <span className="v3-tool-action">
                    {item.action} <span aria-hidden="true">↗</span>
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

function HomePlaces() {
  return (
    <section className="home-later border-b border-gold/30 bg-white">
      <Container className="py-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-2xl font-semibold text-burgundy">พิกัดสายมูทั่วไทย</h2>
          <Link href="/sacred-places" className="text-sm text-ruby underline underline-offset-4">
            ดูทุกจังหวัด
          </Link>
        </div>
        <ul className="mt-5 grid gap-5 md:grid-cols-3">
          {sacredPlaces.slice(0, 3).map((item) => {
            const cover = coverForPlace(item.slug);
            return (
              <li key={item.slug} className="v3-card overflow-hidden p-0">
                {cover ? (
                  <Image
                    src={cover.src}
                    alt={cover.alt}
                    width={cover.width}
                    height={cover.height}
                    sizes="(min-width: 768px) 340px, 100vw"
                    className="place-home-img"
                    loading="lazy"
                  />
                ) : null}
                <div className="p-5">
                  <p className="text-xs font-semibold text-gold">{item.province}</p>
                  <h3 className="mt-2 text-xl font-semibold text-burgundy">{item.name}</h3>
                  <p className="mt-3 leading-7 text-charcoal/75">{item.summary}</p>
                  <Link href={`/sacred-places#${item.slug}`} className="mt-4 inline-block text-sm text-ruby underline underline-offset-4">
                    ดูสถานที่และแหล่งข้อมูล
                  </Link>
                </div>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}

function HomeWallpapers() {
  return (
    <section className="home-later border-b border-gold/30 bg-ivory">
      <Container className="py-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-2xl font-semibold text-burgundy">วอลเปเปอร์และภาพมงคล</h2>
          <Link href="/wallpapers" className="text-sm text-ruby underline underline-offset-4">
            ดูวอลเปเปอร์
          </Link>
        </div>
        <div className="mt-5">
          <WallpaperSlider />
        </div>
      </Container>
    </section>
  );
}

function HomeDreams() {
  return (
    <section className="home-later border-b border-gold/30 bg-white">
      <Container className="py-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold text-burgundy">ทำนายฝัน</h2>
            <p className="mt-2 text-charcoal/70">ความเชื่อส่วนบุคคล ไม่ใช่การทำนายผลสลาก</p>
          </div>
          <Link href="/dreams" className="text-sm text-ruby underline underline-offset-4">
            ดูทั้งหมด
          </Link>
        </div>
        <ul className="dream-grid mt-5">
          {dreams.slice(0, 3).map((item) => (
            <li key={item.slug}>
              <Link href={`/dreams/${item.slug}`} className="dream-card">
                {item.image ? (
                  <Image
                    src={item.image.src}
                    alt={item.image.alt}
                    width={item.image.width}
                    height={item.image.height}
                    sizes="(min-width: 1024px) 280px, 46vw"
                    className="dream-card-img"
                    loading="lazy"
                  />
                ) : (
                  <span className="dream-card-fallback" aria-hidden="true" />
                )}
                <span className="dream-card-body">
                  <h3 className="dream-card-title">{item.title}</h3>
                  <span className="dream-card-text">{item.summary}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

async function HomeArticles() {
  const feedArticles = await getArticleFeedStories();
  const cards = [
    ...feedArticles.map((item) => ({
      slug: item.slug,
      kicker: item.kicker,
      title: item.title,
      summary: item.summary,
    })),
    ...mongkolArticles,
  ].slice(0, 3);

  return (
    <section className="home-later border-b border-gold/30 bg-ivory">
      <Container className="py-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-2xl font-semibold text-burgundy">เรื่องราวความเชื่อและชีวิตประจำวัน</h2>
          <Link href="/articles" className="text-sm text-ruby underline underline-offset-4">
            บทความทั้งหมด
          </Link>
        </div>
        <ul className="mt-5 grid gap-5 md:grid-cols-3">
          {cards.map((item) => (
            <li key={item.slug} className="v3-card">
              <p className="text-xs font-semibold text-gold">{item.kicker}</p>
              <h3 className="mt-2 text-xl font-semibold text-burgundy">
                <Link href={`/articles/${item.slug}`} className="hover:text-ruby">
                  {item.title}
                </Link>
              </h3>
              <p className="mt-3 leading-7 text-charcoal/75">{item.summary}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

function HomeTags() {
  return (
    <section className="home-later border-b border-gold/30 bg-white">
      <Container className="py-8">
        <h2 className="text-2xl font-semibold text-burgundy">แท็กยอดนิยม</h2>
        <ul className="tag-list mt-4">
          {popularTagLinks.slice(0, 10).map((item) => (
            <li key={item.name}>
              <Link href={item.href}>#{item.name}</Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

function HomeAbout() {
  return (
    <section className="home-later border-b border-gold/30 bg-ivory">
      <Container className="grid items-center gap-8 py-8 lg:grid-cols-2">
        <Image
          src={aiArt.portrait.src}
          alt={aiArt.portrait.alt}
          width={aiArt.portrait.width}
          height={aiArt.portrait.height}
          sizes="(min-width: 1024px) 420px, 100vw"
          className="h-auto w-full border border-gold/40"
          loading="lazy"
        />
        <div>
          <p className="text-xs tracking-[0.18em] text-gold uppercase">ประวัติและข่าวสาร</p>
          <h2 className="mt-2 text-3xl font-semibold text-burgundy">รู้จักแม่น้ำหนึ่ง</h2>
          <p className="mt-4 leading-8 text-charcoal/80">
            อ่านเรื่องราวจากแหล่งอ้างอิง และติดตามข่าวสารที่ตรวจสอบได้ เว็บไซต์จัดทำในลักษณะเว็บไซต์ข้อมูล
            ไม่อ้างว่าได้รับการรับรองจากเจ้าตัว
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/about" className="btn-gold">
              <BookIcon />
              อ่านประวัติ
            </Link>
            <Link href="/gallery" className="btn-ghost">
              <ImageIcon />
              คลังภาพ
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <Container>
        <Suspense fallback={<DailySkeleton />}>
          <DailyDashboard />
        </Suspense>
      </Container>
      <HomeLotteryEntry />
      <Container className="py-6">
        <Suspense fallback={null}>
          <AdSlot slot="home-lottery" size="inline" />
        </Suspense>
      </Container>
      <HomeNews />
      <HomeTools />
      <HomePlaces />
      <HomeWallpapers />
      <HomeDreams />
      <HomeArticles />
      <HomeTags />
      <HomeAbout />
    </>
  );
}
