import Image from "next/image";
import Link from "next/link";
import { AdSlot, Container } from "@/components/ui";
import { Breadcrumbs, JsonLd } from "@/components/editorial";
import { ShareBar } from "@/components/share-bar";
import { TagList } from "@/components/tag-list";
import { formatThaiDate } from "@/lib/format";
import type { SeoNewsArticle } from "@/lib/seo-news";
import { absoluteUrl, site } from "@/lib/site";
import styles from "./seo-news-article.module.css";

export function SeoNewsArticleView({ article }: { article: SeoNewsArticle }) {
  const pageUrl = absoluteUrl(`/news/${article.slug}`);

  return (
    <Container className={styles.page}>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": article.schemaType,
              headline: article.title,
              description: article.description,
              datePublished: article.publishedAt,
              dateModified: article.updatedAt,
              inLanguage: "th-TH",
              image: absoluteUrl(article.cover.url),
              author: { "@type": "Organization", name: site.name },
              publisher: { "@type": "Organization", name: site.name, url: absoluteUrl("/") },
              mainEntityOfPage: pageUrl,
              articleSection: article.kicker,
              keywords: article.tags.join(", "),
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "หน้าแรก", item: absoluteUrl("/") },
                { "@type": "ListItem", position: 2, name: "ข่าวสาร", item: absoluteUrl("/news") },
                { "@type": "ListItem", position: 3, name: article.title, item: pageUrl },
              ],
            },
            {
              "@type": "FAQPage",
              mainEntity: article.faqs.map((item) => ({
                "@type": "Question",
                name: item.question,
                acceptedAnswer: { "@type": "Answer", text: item.answer },
              })),
            },
          ],
        }}
      />
      <Breadcrumbs
        items={[
          { href: "/", label: "หน้าแรก" },
          { href: "/news", label: "ข่าวสาร" },
          { href: `/news?category=${encodeURIComponent(article.kicker)}`, label: article.kicker },
          { label: article.title },
        ]}
      />

      <article>
        <header className={styles.hero}>
          <div className={styles.heroCopy}>
            <p className={styles.kicker}>{article.kicker}</p>
            <h1>{article.title}</h1>
            <p className={styles.lede}>{article.lede}</p>
          </div>
          <div className={styles.heroMedia}>
            <Image
              src={article.cover.url}
              alt={article.cover.alt}
              width={article.cover.width}
              height={article.cover.height}
              sizes="(min-width: 768px) 46vw, 100vw"
              preload
            />
          </div>
        </header>

        <p className={styles.meta}>
          <span>โดย กองบรรณาธิการ</span>
          <time dateTime={article.publishedAt}>เผยแพร่ {formatThaiDate(article.publishedAt)}</time>
          <time dateTime={article.updatedAt}>อัปเดต {formatThaiDate(article.updatedAt)}</time>
        </p>

        <div className={styles.answer}>
          <strong>คำตอบสั้น</strong>
          <p>{article.answer}</p>
        </div>

        <div className="mt-5">
          <ShareBar
            title={article.title}
            text={article.description}
            url={pageUrl}
            bookmarkId={`news:${article.slug}`}
            speakText={`${article.title}\n${article.answer}`}
          />
        </div>

        <div className="mt-6">
          <AdSlot slot="news-article" size="inline" />
        </div>

        {article.sections.map((section) => (
          <section className={styles.section} key={section.heading}>
            <h2>{section.heading}</h2>
            {section.image ? (
              <figure className={styles.figure}>
                <Image
                  src={section.image.url}
                  alt={section.image.alt}
                  width={section.image.width}
                  height={section.image.height}
                  sizes="(min-width: 768px) 720px, 100vw"
                />
                {section.image.caption ? <figcaption>{section.image.caption}</figcaption> : null}
              </figure>
            ) : null}
            {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            {section.table ? (
              <div className={styles.tableWrap}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      {section.table.headers.map((header) => (
                        <th key={header} scope="col">
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {section.table.rows.map((row) => (
                      <tr key={row.join("-")}>
                        {row.map((cell, index) =>
                          index === 0 ? (
                            <th key={cell} scope="row">
                              {cell}
                            </th>
                          ) : (
                            <td key={`${cell}-${index}`}>{cell}</td>
                          ),
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : null}
            {section.list ? (
              <ul>
                {section.list.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ) : null}
            {section.links ? (
              <div className={styles.links}>
                {section.links.map((link) => (
                  <Link key={link.href} href={link.href}>
                    {link.label}
                  </Link>
                ))}
              </div>
            ) : null}
            {section.subsections?.map((subsection) => (
              <div key={subsection.heading}>
                <h3>{subsection.heading}</h3>
                {subsection.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {subsection.list ? (
                  <ul>
                    {subsection.list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : null}
              </div>
            ))}
          </section>
        ))}

        <section className={`${styles.section} ${styles.faq}`}>
          <h2>คำถามที่พบบ่อย</h2>
          {article.faqs.map((item) => (
            <details key={item.question}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </section>

        <section className={styles.section}>
          <h2>แหล่งอ้างอิง</h2>
          <ul className={styles.sources}>
            {article.sources.map((source) => (
              <li key={source.url}>
                <p>{source.name}</p>
                <p>{source.note}</p>
                <a href={source.url} rel="noopener noreferrer" target="_blank">
                  เปิดแหล่งต้นทาง
                </a>
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-8">
          <TagList tags={article.tags} />
        </div>
      </article>
    </Container>
  );
}
