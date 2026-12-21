import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdSlot, Container } from "@/components/ui";
import { Breadcrumbs, JsonLd } from "@/components/editorial";
import { CopyButton } from "@/components/copy-button";
import { FetchStatus } from "@/components/fetch-loading";
import { ChevronLeftIcon, ChevronRightIcon } from "@/components/icons";
import { NewsCard } from "@/components/news-card";
import { NewsDrawResult } from "@/components/news-draw-result";
import { ShareBar } from "@/components/share-bar";
import { TagList } from "@/components/tag-list";
import { getDraw, getNewsItem, news } from "@/lib/content";
import { getFeedStory, isNewsFeedStory } from "@/lib/feed";
import { formatThaiDate, visibleKicker } from "@/lib/format";
import { getLotteryNewsItem, getLotteryNewsStories, getSiteNewsStories, lotteryNewsToStory } from "@/lib/lottery-news";
import { SeoNewsArticleView } from "@/components/seo-news-article";
import { getSeoNewsArticle, seoNewsArticles } from "@/lib/seo-news";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl, site } from "@/lib/site";
import { getRelatedItems, tagsForLocalStory } from "@/lib/tags";

export function generateStaticParams() {
  return [...seoNewsArticles, ...getLotteryNewsStories(), ...news].map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const seoArticle = getSeoNewsArticle(slug);
  if (seoArticle) {
    return pageMetadata({
      title: seoArticle.seoTitle,
      description: seoArticle.description,
      path: `/news/${seoArticle.slug}`,
      type: "article",
      publishedTime: seoArticle.publishedAt,
    });
  }
  const lotteryItem = getLotteryNewsItem(slug);
  const feedItem = lotteryItem ? null : await getFeedStory(slug);
  const item = lotteryItem
    ? lotteryNewsToStory(lotteryItem)
    : feedItem && isNewsFeedStory(feedItem)
      ? feedItem
      : getNewsItem(slug);
  if (!item) return {};
  return pageMetadata({
    title: "seoTitle" in item && item.seoTitle ? item.seoTitle : item.title,
    description: "metaDescription" in item && item.metaDescription ? item.metaDescription : item.summary,
    path: `/news/${item.slug}`,
    type: "article",
    publishedTime: item.publishedAt,
  });
}

function readingMinutes(body: string[], summary: string) {
  const chars = `${summary} ${body.join(" ")}`.replace(/\s+/g, "").length;
  return Math.max(1, Math.ceil(chars / 400));
}

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const seoArticle = getSeoNewsArticle(slug);
  if (seoArticle) return <SeoNewsArticleView article={seoArticle} />;
  const lotteryItem = getLotteryNewsItem(slug);
  const feedItem = lotteryItem ? null : await getFeedStory(slug);
  const item = lotteryItem
    ? lotteryNewsToStory(lotteryItem)
    : feedItem && isNewsFeedStory(feedItem)
      ? feedItem
      : getNewsItem(slug);
  if (!item) notFound();
  const draw = lotteryItem
    ? { id: lotteryItem.drawId, label: lotteryItem.drawLabel }
    : "drawId" in item && item.drawId
      ? getDraw(item.drawId)
      : undefined;
  const images = "images" in item ? item.images : [];
  const sources = lotteryItem
    ? lotteryItem.sources
    : "sources" in item
      ? item.sources
      : [];
  const tags =
    "tags" in item && Array.isArray(item.tags) && item.tags.length > 0
      ? item.tags
      : tagsForLocalStory(item.slug, "news");
  const related = await getRelatedItems(`/news/${item.slug}`, item.kicker, tags, 4);
  const catalog = (await getSiteNewsStories()).sort((left, right) => right.publishedAt.localeCompare(left.publishedAt));
  const index = catalog.findIndex((story) => story.slug === item.slug);
  const newer = index > 0 ? catalog[index - 1] : null;
  const older = index >= 0 && index < catalog.length - 1 ? catalog[index + 1] : null;
  const category = visibleKicker(item.kicker) || "ข่าวสาร";
  const author = "author" in item && item.author ? item.author : "กองบรรณาธิการ";
  const pageUrl = absoluteUrl(`/news/${item.slug}`);
  const minutes = readingMinutes(item.body, item.summary);
  const numberText = lotteryItem
    ? [
        lotteryItem.featured.length ? `เลขเด่น ${lotteryItem.featured.join(" ")}` : "",
        lotteryItem.upperTwo.length ? `บน ${lotteryItem.upperTwo.join(" ")}` : "",
        lotteryItem.lowerTwo.length ? `ล่าง ${lotteryItem.lowerTwo.join(" ")}` : "",
        lotteryItem.twoDigit.length ? `2 ตัว ${lotteryItem.twoDigit.join(" ")}` : "",
        lotteryItem.threeDigit.length ? `3 ตัว ${lotteryItem.threeDigit.join(" ")}` : "",
        lotteryItem.fourDigit.length ? `4 ตัว ${lotteryItem.fourDigit.join(" ")}` : "",
      ]
        .filter(Boolean)
        .join(" · ")
    : "";

  return (
    <Container className="pb-12 sm:pb-16">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "NewsArticle",
          headline: item.title,
          description: item.summary,
          datePublished: item.publishedAt,
          dateModified: item.updatedAt,
          inLanguage: "th",
          articleSection: category,
          keywords: tags.join(", "),
          mainEntityOfPage: pageUrl,
          author: { "@type": "Person", name: author },
          publisher: { "@type": "Organization", name: site.name },
          image: images[0]?.url ?? absoluteUrl(site.portrait),
        }}
      />
      <Breadcrumbs
        items={[
          { href: "/", label: "หน้าแรก" },
          { href: "/news", label: "ข่าวสาร" },
          { href: `/news?category=${encodeURIComponent(category)}`, label: category },
          { label: item.title },
        ]}
      />
      <article className="news-article mx-auto mt-8 max-w-3xl">
        <p className={`news-category${category === "หวย AI" ? " is-ai" : ""}`}>
          <Link href={`/news?category=${encodeURIComponent(category)}`}>{category}</Link>
        </p>
        <h1 className="mt-3 text-4xl leading-tight font-semibold text-burgundy">{item.title}</h1>
        <div className="news-meta">
          <span>โดย {author}</span>
          <time dateTime={item.publishedAt}>เผยแพร่ {formatThaiDate(item.publishedAt)}</time>
          {item.updatedAt !== item.publishedAt ? (
            <time dateTime={item.updatedAt}>แก้ไข {formatThaiDate(item.updatedAt)}</time>
          ) : null}
          <span>อ่านประมาณ {minutes} นาที</span>
        </div>
        <p className="mt-6 text-lg leading-8 text-charcoal/80">{item.summary}</p>
        <div className="mt-5">
          <ShareBar
            title={item.title}
            text={item.summary}
            url={pageUrl}
            bookmarkId={`news:${item.slug}`}
            speakText={`${item.title}\n${item.summary}\n${item.body.join("\n")}`}
          />
        </div>
        {lotteryItem ? (
          <section className="news-number-box">
            <h2>{lotteryItem.kicker === "หวย AI" ? "เลขที่สรุปจากแนวทางปี 2569" : "เลขที่สื่อรายงานในงวดนี้"}</h2>
            <p>{lotteryItem.summaryLine}</p>
            <dl>
              {lotteryItem.featured.length > 0 ? (
                <div>
                  <dt>เลขเด่น</dt>
                  <dd>{lotteryItem.featured.join("  ")}</dd>
                </div>
              ) : null}
              {lotteryItem.upperTwo.length > 0 ? (
                <div>
                  <dt>เลขท้าย 2 ตัวบน</dt>
                  <dd>{lotteryItem.upperTwo.join("  ")}</dd>
                </div>
              ) : null}
              {lotteryItem.lowerTwo.length > 0 ? (
                <div>
                  <dt>เลขท้าย 2 ตัวล่าง</dt>
                  <dd>{lotteryItem.lowerTwo.join("  ")}</dd>
                </div>
              ) : null}
              {lotteryItem.twoDigit.length > 0 ? (
                <div>
                  <dt>เลข 2 ตัว</dt>
                  <dd>{lotteryItem.twoDigit.join("  ")}</dd>
                </div>
              ) : null}
              {lotteryItem.threeDigit.length > 0 ? (
                <div>
                  <dt>เลข 3 ตัว</dt>
                  <dd>{lotteryItem.threeDigit.join("  ")}</dd>
                </div>
              ) : null}
              {lotteryItem.fourDigit.length > 0 ? (
                <div>
                  <dt>เลข 4 ตัว</dt>
                  <dd>{lotteryItem.fourDigit.join("  ")}</dd>
                </div>
              ) : null}
            </dl>
            {numberText ? (
              <CopyButton
                text={numberText}
                label={lotteryItem.kicker === "หวย AI" ? "คัดลอกเลขหวย AI" : "คัดลอกเลขในข่าวนี้"}
              />
            ) : null}
          </section>
        ) : null}
        <div className="my-8">
          <AdSlot slot="news-article" size="inline" />
        </div>
        {images.length > 0 ? (
          <div className="mt-6 space-y-4">
            {images.map((image) => (
              <figure key={image.url}>
                <img
                  src={image.url}
                  alt={image.alt || item.title}
                  width={image.width}
                  height={image.height}
                  className="w-full"
                />
                {image.alt ? <figcaption>{image.alt}</figcaption> : null}
              </figure>
            ))}
          </div>
        ) : null}
        {"bodyHtml" in item && item.bodyHtml ? (
          <div className="mt-6 space-y-5 text-base leading-8" dangerouslySetInnerHTML={{ __html: item.bodyHtml }} />
        ) : (
          <div className="mt-6 space-y-5 text-base leading-8">
            {item.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        )}
        {lotteryItem ? (
          <div className="mt-10">
            <Suspense fallback={<FetchStatus label="กำลังดึงผลสลากของงวดนี้จากสำนักงานสลากกินแบ่งรัฐบาล" />}>
              <NewsDrawResult item={lotteryItem} />
            </Suspense>
          </div>
        ) : null}
        {sources.length > 0 ? (
          <section className="news-sources">
            <h2>แหล่งที่มา</h2>
            <ul>
              {sources.map((source) => (
                <li key={`${source.name}-${source.url ?? ""}`}>
                  {source.url ? (
                    source.url.startsWith("/") ? (
                      <Link href={source.url} className="text-ruby underline underline-offset-4">
                        {source.name}
                      </Link>
                    ) : (
                      <a href={source.url} className="text-ruby underline underline-offset-4" rel="noreferrer" target="_blank">
                        {source.name}
                      </a>
                    )
                  ) : (
                    source.name
                  )}
                  {"note" in source && typeof source.note === "string" && source.note ? (
                    <span> — {source.note}</span>
                  ) : null}
                </li>
              ))}
            </ul>
          </section>
        ) : null}
        {draw ? (
          <p className="mt-8 border-t border-gold pt-4 text-sm">
            งวดที่เกี่ยวข้อง{" "}
            <Link href={`/archive/${draw.id}`} className="text-ruby underline underline-offset-4">
              {draw.label}
            </Link>
          </p>
        ) : null}
        {lotteryItem ? (
          <p className="news-disclaimer">
            แนวทางเลขเป็นความเชื่อส่วนบุคคล ไม่ใช่คำรับรองผล ผลรางวัลให้ยึดประกาศของสำนักงานสลากกินแบ่งรัฐบาล
          </p>
        ) : null}
        <div className="mt-8">
          <TagList tags={tags} />
        </div>
        {newer || older ? (
          <nav className="news-pager" aria-label="ข่าวก่อนหน้าและถัดไป">
            {older ? (
              <Link href={`/news/${older.slug}`}>
                <ChevronLeftIcon />
                <span>
                  ข่าวก่อนหน้า
                  <strong>{older.title}</strong>
                </span>
              </Link>
            ) : (
              <span />
            )}
            {newer ? (
              <Link href={`/news/${newer.slug}`}>
                <span>
                  ข่าวถัดไป
                  <strong>{newer.title}</strong>
                </span>
                <ChevronRightIcon />
              </Link>
            ) : null}
          </nav>
        ) : null}
        {related.length > 0 ? (
          <section className="mt-10 border-t border-gold pt-4">
            <h2 className="text-lg font-semibold text-burgundy">ข่าวและบทความที่เกี่ยวข้อง</h2>
            <ul className="news-related-grid">
              {related.slice(0, 4).map((story) => (
                <li key={story.href}>
                  <NewsCard
                    href={story.href}
                    title={story.title}
                    summary={story.summary}
                    kicker={story.category}
                    publishedAt={story.publishedAt}
                    image={story.image}
                  />
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </article>
    </Container>
  );
}
