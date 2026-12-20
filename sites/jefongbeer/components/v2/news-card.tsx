import Link from "next/link";
import { Badge } from "@/components/v2/badge";
import { Card } from "@/components/v2/card";
import { NewsCardMedia } from "@/components/v2/news-card-media";
import { formatThaiDate, visibleKicker } from "@/lib/format";

type Props = {
  href: string;
  title: string;
  summary: string;
  publishedAt: string;
  kicker?: string;
  imageUrl?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
  source?: string;
};

export function NewsCard({
  href,
  title,
  summary,
  publishedAt,
  kicker,
  imageUrl,
  imageAlt,
  imageWidth,
  imageHeight,
  source,
}: Props) {
  const label = kicker ? visibleKicker(kicker) : "";

  return (
    <Card className="fbv2-news">
      {imageUrl ? (
        <NewsCardMedia
          src={imageUrl}
          alt={imageAlt ?? ""}
          width={imageWidth ?? 640}
          height={imageHeight ?? 400}
        />
      ) : null}
      <time dateTime={publishedAt}>{formatThaiDate(publishedAt)}</time>
      {label ? <Badge tone="accent">{label}</Badge> : null}
      <h3 className="fbv2-news-title">
        <Link href={href}>{title}</Link>
      </h3>
      <p>{summary}</p>
      {source ? <p className="fbv2-news-source">แหล่งข่าว {source}</p> : null}
    </Card>
  );
}
