import Link from "next/link";
import { DeferredImage } from "@/components/deferred-image";
import { formatThaiDate, visibleKicker } from "@/lib/format";

export function NewsCard({
  href,
  title,
  summary,
  kicker,
  publishedAt,
  image,
}: {
  href: string;
  title: string;
  summary: string;
  kicker?: string;
  publishedAt: string;
  image?: { src: string; alt: string; width?: number; height?: number };
}) {
  const category = visibleKicker(kicker || "");
  const isAi = category === "หวย AI";

  return (
    <article className={`news-card${isAi ? " is-ai" : ""}`}>
      <Link href={href} className="news-card-link">
        <span className="news-card-media">
          {image ? (
            <DeferredImage
              src={image.src}
              alt={image.alt}
              width={image.width || 640}
              height={image.height || 360}
              className="news-card-img"
            />
          ) : (
            <span className="news-card-fallback" aria-hidden="true" />
          )}
          {category ? <span className={`news-card-badge${isAi ? " is-ai" : ""}`}>{category}</span> : null}
        </span>
        <span className="news-card-body">
          <h3 className="news-card-title">{title}</h3>
          <span className="news-card-summary">{summary}</span>
          <time dateTime={publishedAt}>{formatThaiDate(publishedAt)}</time>
        </span>
      </Link>
    </article>
  );
}
