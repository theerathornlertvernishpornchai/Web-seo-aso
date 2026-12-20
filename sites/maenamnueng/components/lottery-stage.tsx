import Link from "next/link";
import type { LotteryDraw } from "@/lib/lottery";

function pair(values: [string, string]) {
  return values
    .filter((value) => value && value !== "—")
    .sort((left, right) => Number(right) - Number(left))
    .join(" | ");
}

export function LotteryStage({ draw, moreHref }: { draw: LotteryDraw; moreHref: string }) {
  return (
    <article className="lotto-stage">
      <header className="lotto-stage-bar">
        <p>
          <strong>รางวัลที่ 1</strong>
          <span>รางวัลละ 6,000,000 บาท</span>
        </p>
        <Link href={moreHref}>รางวัลอื่น</Link>
      </header>
      <div className="lotto-balls" aria-label={`รางวัลที่ 1 ${draw.prizes.first}`}>
        {Array.from(draw.prizes.first).map((digit, index) => (
          <span key={`${draw.date}-${index}`} className="lotto-ball">
            {digit}
          </span>
        ))}
      </div>
      <div className="lotto-split">
        <p>
          <span>เลขหน้า 3 ตัว</span>
          <strong>{pair(draw.prizes.front3)}</strong>
        </p>
        <p>
          <span>เลขท้าย 3 ตัว</span>
          <strong>{pair(draw.prizes.back3)}</strong>
        </p>
        <p>
          <span>เลขท้าย 2 ตัว</span>
          <strong>{draw.prizes.back2}</strong>
        </p>
      </div>
    </article>
  );
}

