import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getFeedStory } from "@/lib/feed";
import { formatThaiDate } from "@/lib/format";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = await getFeedStory(slug).catch(() => null);
  if (!item) return { title: site.name };
  return {
    title: `${item.title} | ${site.name}`,
    description: item.summary,
  };
}

export default async function NewsDetailPage({ params }: Props) {
  const { slug } = await params;
  const item = await getFeedStory(slug).catch(() => null);
  if (!item) notFound();

  return (
    <main className="news-panel">
      <article className="news-panel-inner article">
        <p className="nav-links">
          <Link href="/news">← ข่าวทั้งหมด</Link>
        </p>
        <p className="meta">
          {item.kicker} · {formatThaiDate(item.publishedAt)}
        </p>
        <h1>{item.title}</h1>
        {item.images[0] ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={item.images[0].url} alt="" className="article-image" />
        ) : null}
        <div className="article-body">
          {item.body.map((paragraph) => (
            <p key={paragraph.slice(0, 48)}>{paragraph}</p>
          ))}
        </div>
        {item.sources.length > 0 ? (
          <footer className="sources">
            <p className="meta">แหล่งที่มา</p>
            <ul>
              {item.sources.map((source) => (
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
          </footer>
        ) : null}
      </article>
    </main>
  );
}
