import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { AdSlot, Container } from "@/components/ui";
import { Breadcrumbs, JsonLd } from "@/components/editorial";
import { ChevronLeftIcon, ChevronRightIcon } from "@/components/icons";
import { ShareBar } from "@/components/share-bar";
import { TagList } from "@/components/tag-list";
import { articles, getArticle } from "@/lib/content";
import { getArticleFeedStories, getFeedStory, isArticleFeedStory } from "@/lib/feed";
import { formatThaiDate } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl, site } from "@/lib/site";
import { getRelatedItems, tagsForLocalStory } from "@/lib/tags";

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (article) {
    return pageMetadata({
      title: article.title,
      description: article.summary,
      path: `/articles/${article.slug}`,
      type: "article",
      publishedTime: article.publishedAt,
    });
  }
  const feed = await getFeedStory(slug);
  if (!feed || !isArticleFeedStory(feed)) return {};
  return pageMetadata({
    title: feed.seoTitle || feed.title,
    description: feed.metaDescription || feed.summary,
    path: `/articles/${feed.slug}`,
    type: "article",
    publishedTime: feed.publishedAt,
  });
}

function readingMinutes(body: string[], summary: string) {
  const chars = `${summary} ${body.join(" ")}`.replace(/\s+/g, "").length;
  return Math.max(1, Math.ceil(chars / 400));
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) {
    const feed = await getFeedStory(slug);
    if (!feed || !isArticleFeedStory(feed)) notFound();
    const tags = feed.tags.length > 0 ? feed.tags : [feed.kicker];
    const related = await getRelatedItems(`/articles/${feed.slug}`, feed.kicker, tags, 3);
    const catalog = await getArticleFeedStories();
    const index = catalog.findIndex((item) => item.slug === feed.slug);
    const previous = index > 0 ? catalog[index - 1] : null;
    const next = index >= 0 && index < catalog.length - 1 ? catalog[index + 1] : null;
    const minutes = readingMinutes(feed.body, feed.summary);
    const pageUrl = absoluteUrl(`/articles/${feed.slug}`);
    const cover = feed.images[0];

    return (
      <Container className="pb-12 sm:pb-16">
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Article",
            headline: feed.title,
            description: feed.summary,
            datePublished: feed.publishedAt,
            dateModified: feed.updatedAt,
            inLanguage: "th",
            author: { "@type": "Person", name: feed.author },
            mainEntityOfPage: pageUrl,
            image: cover?.url ?? absoluteUrl(site.portrait),
          }}
        />
        <Breadcrumbs
          items={[
            { href: "/", label: "หน้าแรก" },
            { href: "/articles", label: "บทความ" },
            { label: feed.title },
          ]}
        />
        <article className="article-detail mx-auto mt-8 max-w-3xl">
          <p className="article-kicker">{feed.kicker}</p>
          <h1 className="mt-3 text-4xl leading-tight font-semibold text-burgundy">{feed.title}</h1>
          <div className="article-meta">
            <span>โดย {feed.author}</span>
            <time dateTime={feed.publishedAt}>เผยแพร่ {formatThaiDate(feed.publishedAt)}</time>
            {feed.updatedAt !== feed.publishedAt ? (
              <time dateTime={feed.updatedAt}>แก้ไข {formatThaiDate(feed.updatedAt)}</time>
            ) : null}
            <span>อ่านประมาณ {minutes} นาที</span>
          </div>
          <p className="mt-6 text-lg leading-8">{feed.summary}</p>
          <div className="mt-5">
            <ShareBar
              title={feed.title}
              text={feed.summary}
              url={pageUrl}
              bookmarkId={`article:${feed.slug}`}
              speakText={`${feed.title}\n${feed.summary}\n${feed.body.join("\n")}`}
            />
          </div>
          <div className="my-8">
            <AdSlot slot="article-inline" size="inline" />
          </div>
          {cover ? (
            <figure className="article-figure mt-8">
              <img
                src={cover.url}
                alt={cover.alt || feed.title}
                width={cover.width}
                height={cover.height}
                className="h-auto w-full"
              />
              {cover.alt ? <figcaption>{cover.alt}</figcaption> : null}
            </figure>
          ) : null}
          {feed.bodyHtml ? (
            <div className="mt-8 space-y-5 leading-8" dangerouslySetInnerHTML={{ __html: feed.bodyHtml }} />
          ) : (
            <div className="mt-8 space-y-5 leading-8">
              {feed.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          )}
          {feed.sources.length > 0 ? (
            <section className="mt-8">
              <h2 className="text-xl font-semibold text-burgundy">แหล่งอ้างอิง</h2>
              <ul className="mt-3 space-y-2">
                {feed.sources.map((source) => (
                  <li key={`${source.name}-${source.url ?? ""}`}>
                    {source.url ? (
                      <a href={source.url} rel="noopener noreferrer" target="_blank">
                        {source.name}
                      </a>
                    ) : (
                      source.name
                    )}
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
          <div className="mt-8">
            <TagList tags={tags} />
          </div>
          {previous || next ? (
            <nav className="article-pager" aria-label="บทความก่อนหน้าและถัดไป">
              {previous ? (
                <Link href={`/articles/${previous.slug}`}>
                  <ChevronLeftIcon />
                  <span>
                    บทความก่อนหน้า
                    <strong>{previous.title}</strong>
                  </span>
                </Link>
              ) : (
                <span />
              )}
              {next ? (
                <Link href={`/articles/${next.slug}`}>
                  <span>
                    บทความถัดไป
                    <strong>{next.title}</strong>
                  </span>
                  <ChevronRightIcon />
                </Link>
              ) : null}
            </nav>
          ) : null}
          {related.length > 0 ? (
            <section className="mt-10 border-t border-gold pt-6">
              <h2 className="text-xl font-semibold text-burgundy">บทความที่เกี่ยวข้อง</h2>
              <ul className="article-related mt-4">
                {related.map((entry) => (
                  <li key={entry.href}>
                    <Link href={entry.href} className="article-related-link">
                      {entry.image ? (
                        <Image
                          src={entry.image.src}
                          alt={entry.image.alt}
                          width={entry.image.width || 320}
                          height={entry.image.height || 180}
                          sizes="(min-width: 768px) 220px, 100vw"
                          className="article-related-img"
                          loading="lazy"
                        />
                      ) : null}
                      <span>
                        <strong>{entry.title}</strong>
                        <em>{entry.summary}</em>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </article>
      </Container>
    );
  }
  const tags = tagsForLocalStory(article.slug, "article");
  const related = await getRelatedItems(`/articles/${article.slug}`, article.kicker, tags, 3);
  const index = articles.findIndex((item) => item.slug === article.slug);
  const previous = index > 0 ? articles[index - 1] : null;
  const next = index >= 0 && index < articles.length - 1 ? articles[index + 1] : null;
  const minutes = readingMinutes(article.body, article.summary);
  const pageUrl = absoluteUrl(`/articles/${article.slug}`);

  return (
    <Container className="pb-12 sm:pb-16">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: article.title,
          description: article.summary,
          datePublished: article.publishedAt,
          dateModified: article.updatedAt,
          inLanguage: "th",
          author: { "@type": "Person", name: site.name },
          mainEntityOfPage: pageUrl,
          image: absoluteUrl(article.figures?.[0]?.src ?? site.portrait),
        }}
      />
      <Breadcrumbs
        items={[
          { href: "/", label: "หน้าแรก" },
          { href: "/articles", label: "บทความ" },
          { label: article.title },
        ]}
      />
      <article className="article-detail mx-auto mt-8 max-w-3xl">
        <p className="article-kicker">{article.kicker}</p>
        <h1 className="mt-3 text-4xl leading-tight font-semibold text-burgundy">{article.title}</h1>
        <div className="article-meta">
          <span>โดย กองบรรณาธิการ</span>
          <time dateTime={article.publishedAt}>เผยแพร่ {formatThaiDate(article.publishedAt)}</time>
          {article.updatedAt !== article.publishedAt ? (
            <time dateTime={article.updatedAt}>แก้ไข {formatThaiDate(article.updatedAt)}</time>
          ) : null}
          <span>อ่านประมาณ {minutes} นาที</span>
        </div>
        <p className="mt-6 text-lg leading-8">{article.summary}</p>
        <div className="mt-5">
          <ShareBar
            title={article.title}
            text={article.summary}
            url={pageUrl}
            bookmarkId={`article:${article.slug}`}
            speakText={`${article.title}\n${article.summary}\n${article.body.join("\n")}`}
          />
        </div>
        <div className="my-8">
          <AdSlot slot="article-inline" size="inline" />
        </div>
        {article.figures?.[0] ? (
          <figure className="article-figure mt-8">
            <Image
              src={article.figures[0].src}
              alt={article.figures[0].alt}
              width={article.figures[0].width}
              height={article.figures[0].height}
              sizes="(min-width: 768px) 720px, 100vw"
              className="h-auto w-full"
              preload
            />
            <figcaption>{article.figures[0].caption}</figcaption>
          </figure>
        ) : null}
        <div className="mt-8 space-y-5 leading-8">
          {article.body.map((paragraph, index) => {
            const figure = index === 2 ? article.figures?.[1] : index === 4 ? article.figures?.[2] : undefined;
            return (
              <div key={paragraph}>
                <p>{paragraph}</p>
                {figure ? (
                  <figure className="article-figure mt-6">
                    <Image
                      src={figure.src}
                      alt={figure.alt}
                      width={figure.width}
                      height={figure.height}
                      sizes="(min-width: 768px) 720px, 100vw"
                      className="h-auto w-full"
                      loading="lazy"
                    />
                    <figcaption>{figure.caption}</figcaption>
                  </figure>
                ) : null}
              </div>
            );
          })}
        </div>
        <div className="mt-8">
          <TagList tags={tags} />
        </div>
        {previous || next ? (
          <nav className="article-pager" aria-label="บทความก่อนหน้าและถัดไป">
            {previous ? (
              <Link href={`/articles/${previous.slug}`}>
                <ChevronLeftIcon />
                <span>
                  บทความก่อนหน้า
                  <strong>{previous.title}</strong>
                </span>
              </Link>
            ) : (
              <span />
            )}
            {next ? (
              <Link href={`/articles/${next.slug}`}>
                <span>
                  บทความถัดไป
                  <strong>{next.title}</strong>
                </span>
                <ChevronRightIcon />
              </Link>
            ) : null}
          </nav>
        ) : null}
        {related.length > 0 ? (
          <section className="mt-10 border-t border-gold pt-6">
            <h2 className="text-xl font-semibold text-burgundy">บทความที่เกี่ยวข้อง</h2>
            <ul className="article-related mt-4">
              {related.map((entry) => (
                <li key={entry.href}>
                  <Link href={entry.href} className="article-related-link">
                    {entry.image ? (
                      <Image
                        src={entry.image.src}
                        alt={entry.image.alt}
                        width={entry.image.width || 320}
                        height={entry.image.height || 180}
                        sizes="(min-width: 768px) 220px, 100vw"
                        className="article-related-img"
                        loading="lazy"
                      />
                    ) : null}
                    <span>
                      <strong>{entry.title}</strong>
                      <em>{entry.summary}</em>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </article>
    </Container>
  );
}
