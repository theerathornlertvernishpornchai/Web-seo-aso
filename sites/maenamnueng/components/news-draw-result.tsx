import Link from "next/link";
import { DrawResult } from "@/components/draw-result";
import { reviewGuide, reviewLabel } from "@/lib/guide-review";
import type { LotteryNewsItem } from "@/lib/lottery-news";
import { getLotteryByDate } from "@/lib/lottery";

export async function NewsDrawResult({ item }: { item: LotteryNewsItem }) {
  const [year, month, day] = item.drawDate.split("-");
  const draw = year && month && day ? await getLotteryByDate(day, month, year) : null;
  const review = draw
    ? reviewGuide(
        {
          twoDigit: item.twoDigit,
          threeDigit: item.threeDigit,
          fourDigit: item.fourDigit,
          upperTwo: item.upperTwo,
          lowerTwo: item.lowerTwo,
        },
        draw,
      )
    : null;

  return (
    <section className="news-draw-result">
      <h2>ผลสลากงวด {item.drawLabel}</h2>
      {draw ? (
        <>
          <p>
            ผลนี้ดึงจากสำนักงานสลากกินแบ่งรัฐบาล ใช้เทียบกับเลขในข่าวนี้ โดยไม่ถือว่าแนวทางเลขรับประกันผล
          </p>
          <dl className="news-draw-summary">
            <div>
              <dt>รางวัลที่ 1</dt>
              <dd>{draw.prizes.first}</dd>
            </div>
            <div>
              <dt>เลขท้าย 2 ตัว</dt>
              <dd>{draw.prizes.back2}</dd>
            </div>
            <div>
              <dt>เลขท้าย 3 ตัว</dt>
              <dd>{draw.prizes.back3.join("  ")}</dd>
            </div>
          </dl>
          <p className={review?.matched ? "guide-review-hit" : "guide-review-miss"}>
            {review ? reviewLabel(review) : "ยังเทียบเลขไม่ได้"}
          </p>
          <DrawResult prizes={draw.prizes} />
          <p className="mt-4">
            <Link href={`/archive/${item.drawId}`}>ดูหน้างวด {item.drawLabel}</Link>
            {" · "}
            <Link href={`/results?date=${item.drawDate}`}>ตรวจหวยงวดนี้</Link>
          </p>
        </>
      ) : (
        <p>งวดนี้ยังไม่มีผลประกาศในระบบ หรือยังดึงผลจากสำนักงานสลากไม่ได้ในขณะนี้</p>
      )}
    </section>
  );
}
