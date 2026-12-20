import Link from "next/link";
import type { Guide } from "@/lib/content";
import { reviewGuide, reviewLabel } from "@/lib/guide-review";
import type { LotteryDraw } from "@/lib/lottery";

function numbers(values: string[] | undefined) {
  return values && values.length > 0 ? values.join("  ") : "—";
}

export function GuideReviewCard({
  guide,
  draw,
  drawLabel,
}: {
  guide: Guide;
  draw?: LotteryDraw | null;
  drawLabel: string;
}) {
  const review = draw ? reviewGuide(guide, draw) : null;

  return (
    <article className="guide-review-card">
      <header>
        <p>งวด {drawLabel}</p>
        <h3>
          <Link href={`/guides/${guide.slug}`}>{guide.title}</Link>
        </h3>
      </header>
      <dl className="guide-review-grid">
        <div>
          <dt>เลขที่สื่อรายงาน</dt>
          <dd>
            {guide.featured?.length ? <span>เด่น {numbers(guide.featured)}</span> : null}
            {guide.upperTwo?.length ? <span>บน {numbers(guide.upperTwo)}</span> : null}
            {guide.lowerTwo?.length ? <span>ล่าง {numbers(guide.lowerTwo)}</span> : null}
            {!guide.upperTwo?.length ? <span>2 ตัว {numbers(guide.twoDigit)}</span> : null}
            {guide.threeDigit.length > 0 ? <span>3 ตัว {numbers(guide.threeDigit)}</span> : null}
            {guide.fourDigit?.length ? <span>4 ตัว {numbers(guide.fourDigit)}</span> : null}
          </dd>
        </div>
        <div>
          <dt>ผลที่ออกจริง</dt>
          <dd>
            {draw ? (
              <>
                <span>รางวัลที่ 1 {draw.prizes.first}</span>
                <span>ท้ายรางวัลที่ 1 {review?.lastTwoOfFirst}</span>
                <span>เลขท้าย 2 ตัว {draw.prizes.back2}</span>
                <span>เลขท้าย 3 ตัว {draw.prizes.back3.join("  ")}</span>
              </>
            ) : (
              <span>ยังไม่มีผลประกาศของงวดนี้</span>
            )}
          </dd>
        </div>
      </dl>
      <p className={review?.matched ? "guide-review-hit" : "guide-review-miss"}>
        {review ? reviewLabel(review) : "รอผลประกาศแล้วจึงเทียบได้"}
      </p>
      <p className="guide-review-source">
        ที่มา{" "}
        {guide.sources[0]?.url ? (
          <a href={guide.sources[0].url} target="_blank" rel="noopener noreferrer">
            {guide.sources[0].publisher}
          </a>
        ) : (
          guide.sources[0]?.publisher
        )}
      </p>
    </article>
  );
}
