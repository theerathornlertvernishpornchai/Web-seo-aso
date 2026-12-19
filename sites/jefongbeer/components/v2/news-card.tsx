import Link from "next/link";
import { Badge } from "@/components/v2/badge";
import { Card } from "@/components/v2/card";
import { formatThaiDate, visibleKicker } from "@/lib/format";

type Props = {
  href: string;
  title: string;
  summary: string;
  publishedAt: string;
  kicker?: string;
  imageUrl?: string;
};

export function NewsCard({ href, title, summary, publishedAt, kicker, imageUrl }: Props) {
  const label = kicker ? visibleKicker(kicker) : "";

  return (
    <Card className="fbv2-news">
      {imageUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={imageUrl} alt="" />
      ) : null}
      <time dateTime={publishedAt}>{formatThaiDate(publishedAt)}</time>
      {label ? <Badge tone="accent">{label}</Badge> : null}
      <h3>
        <Link href={href}>{title}</Link>
      </h3>
      <p>{summary}</p>
    </Card>
  );
}
