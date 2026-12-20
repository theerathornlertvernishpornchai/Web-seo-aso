import { Badge } from "@/components/v2/badge";
import { UNAVAILABLE_SOURCE_STATUS, type GuideEntry } from "@/lib/guides";

type Props = {
  entry: GuideEntry;
  drawLabel: string | null;
  drawIso: string | null;
};

export function GuideCard({ entry, drawLabel, drawIso }: Props) {
  return (
    <article className="fbv2-card fbv2-guide">
      <Badge tone="accent">บันทึกจากสื่อ</Badge>
      <h3>{entry.title}</h3>
      <dl className="fbv2-guide-meta">
        {drawLabel ? (
          <div>
            <dt>งวด</dt>
            <dd>{drawIso ? <time dateTime={drawIso}>{drawLabel}</time> : drawLabel}</dd>
          </div>
        ) : null}
        {entry.published ? (
          <div>
            <dt>เผยแพร่</dt>
            <dd>{entry.publishedIso ? <time dateTime={entry.publishedIso}>{entry.published}</time> : entry.published}</dd>
          </div>
        ) : null}
      </dl>
      <p className="fbv2-guide-note">{entry.note}</p>
      {entry.chips.length > 0 ? (
        <ul className="fbv2-guide-chips" aria-label="ตัวเลขที่สื่อบันทึกไว้">
          {entry.chips.map((chip, index) => (
            <li key={`${chip}-${index}`}>{chip}</li>
          ))}
        </ul>
      ) : null}
      {entry.sourceUnavailable ? (
        <p className="fbv2-guide-source">
          <span>แหล่งที่มา</span>
          {entry.source ? <span className="fbv2-guide-source-name">{entry.source}</span> : null}
          <span className="fbv2-guide-source-status">{UNAVAILABLE_SOURCE_STATUS}</span>
        </p>
      ) : entry.source || entry.href ? (
        <p className="fbv2-guide-source">
          <span>แหล่งที่มา</span>
          {entry.href ? (
            <a href={entry.href} target="_blank" rel="noopener noreferrer">
              {entry.source ?? "เปิดแหล่งที่มา"}
              <span className="fbv2-sr-only"> (เปิดในแท็บใหม่)</span>
            </a>
          ) : (
            <span>{entry.source}</span>
          )}
        </p>
      ) : null}
    </article>
  );
}
