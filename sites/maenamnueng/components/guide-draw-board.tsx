import Link from "next/link";
import { Suspense } from "react";
import { FetchStatus, GuideCardSkeleton, GuideReviewSkeleton } from "@/components/fetch-loading";
import { GuideReviewCard } from "@/components/guide-review-card";
import { CalendarIcon, ChevronLeftIcon, ChevronRightIcon, TicketIcon } from "@/components/icons";
import { getGuidesForDraw, isPublishedGuide } from "@/lib/content";
import { drawIdFromIsoDate } from "@/lib/draws";
import { reviewGuide } from "@/lib/guide-review";
import {
  getLatestLottery,
  getLotteryByDate,
  getNextDrawPeriod,
  getRecentDrawPeriods,
  type DrawPeriod,
} from "@/lib/lottery";

type GuidesQuery = { draw?: string };

function drawHref(date: string) {
  return `/guides?draw=${date}`;
}

export function GuidesBoard({ searchParams }: { searchParams: Promise<GuidesQuery> }) {
  return (
    <Suspense fallback={<GuideReviewSkeleton />}>
      <GuidesBoardBody searchParams={searchParams} />
    </Suspense>
  );
}

async function GuidesBoardBody({ searchParams }: { searchParams: Promise<GuidesQuery> }) {
  const query = await searchParams;
  const latest = await getLatestLottery();
  const nextDraw = await getNextDrawPeriod(latest?.date);
  const recent = await getRecentDrawPeriods(6);
  const timeline = [...(nextDraw ? [nextDraw] : []), ...recent];
  const selected =
    timeline.find((period) => period.date === query.draw) ??
    recent[0] ??
    nextDraw ??
    null;

  if (!selected) {
    return <p className="mt-8">ยังดึงรายการงวดจากสำนักงานสลากกินแบ่งรัฐบาลไม่ได้</p>;
  }

  const selectedIndex = timeline.findIndex((period) => period.date === selected.date);
  const newer = selectedIndex > 0 ? timeline[selectedIndex - 1] : null;
  const older = selectedIndex >= 0 && selectedIndex < timeline.length - 1 ? timeline[selectedIndex + 1] : null;
  const isCurrent = selected.date === latest?.date;
  const isNext = selected.date === nextDraw?.date;

  return (
    <div className="guide-board">
      <nav className="guide-draw-nav" aria-label="เลือกงวด">
        {older ? (
          <Link href={drawHref(older.date)}>
            <ChevronLeftIcon />
            ย้อนกลับ
          </Link>
        ) : (
          <span aria-disabled="true">
            <ChevronLeftIcon />
            ย้อนกลับ
          </span>
        )}
        <Link href={drawHref(latest?.date ?? selected.date)} className={isCurrent ? "is-current" : undefined}>
          <TicketIcon />
          ปัจจุบัน
        </Link>
        {newer ? (
          <Link href={drawHref(newer.date)} className={isNext ? "is-current" : undefined}>
            ถัดไป
            <ChevronRightIcon />
          </Link>
        ) : (
          <span aria-disabled="true">
            ถัดไป
            <ChevronRightIcon />
          </span>
        )}
      </nav>

      <div className="guide-draw-strip" aria-label="งวดย้อนหลัง 6 งวด">
        {recent.map((period) => (
          <Link
            key={period.date}
            href={drawHref(period.date)}
            className={period.date === selected.date ? "is-current" : undefined}
          >
            <CalendarIcon />
            {period.label}
          </Link>
        ))}
        {nextDraw ? (
          <Link href={drawHref(nextDraw.date)} className={nextDraw.date === selected.date ? "is-current" : undefined}>
            <CalendarIcon />
            งวดถัดไป
          </Link>
        ) : null}
      </div>

      <Suspense fallback={<GuideCardSkeleton label={selected.label} />}>
        <SelectedDrawPanel period={selected} upcoming={isNext} />
      </Suspense>

      <Suspense fallback={<FetchStatus label="กำลังสรุปผลเทียบ 6 งวดย้อนหลัง" />}>
        <SixDrawSummary periods={recent} />
      </Suspense>
    </div>
  );
}

async function SelectedDrawPanel({ period, upcoming }: { period: DrawPeriod; upcoming: boolean }) {
  const draw = upcoming ? null : await getLotteryByDate(period.date.slice(8), period.date.slice(5, 7), period.date.slice(0, 4));
  const guides = getGuidesForDraw(drawIdFromIsoDate(period.date)).filter(isPublishedGuide);

  return (
    <section className="guide-draw-panel">
      <header className="guide-draw-hero">
        <p>{upcoming ? "งวดถัดไป" : "งวดที่กำลังดู"}</p>
        <h2>{period.label}</h2>
        {draw ? (
          <dl>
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
            <div>
              <dt>เลขหน้า 3 ตัว</dt>
              <dd>{draw.prizes.front3.join("  ")}</dd>
            </div>
          </dl>
        ) : (
          <p>{upcoming ? "งวดนี้ยังไม่ออกรางวัล ผลจริงจะดึงจากสำนักงานสลากหลังประกาศ" : "ยังดึงผลประกาศของงวดนี้ไม่ได้"}</p>
        )}
      </header>

      {guides.length === 0 ? (
        <p className="guide-draw-empty">
          {upcoming
            ? "ยังไม่พบแนวทางที่มีแหล่งเผยแพร่ในชื่อแม่น้ำหนึ่งสำหรับงวดนี้ จึงยังไม่แสดงเลขทาย"
            : "ยังไม่มีแนวทางที่มีแหล่งของงวดนี้ จึงยังเทียบความตรงไม่ได้"}
        </p>
      ) : (
        <div className="guide-review-list">
          {guides.map((guide) => (
            <GuideReviewCard key={guide.slug} guide={guide} draw={draw} drawLabel={period.label} />
          ))}
        </div>
      )}
    </section>
  );
}

async function SixDrawSummary({ periods }: { periods: DrawPeriod[] }) {
  const rows = await Promise.all(
    periods.map(async (period) => {
      const draw = await getLotteryByDate(period.date.slice(8), period.date.slice(5, 7), period.date.slice(0, 4));
      const guides = getGuidesForDraw(drawIdFromIsoDate(period.date)).filter(isPublishedGuide);
      const hits = draw ? guides.filter((guide) => reviewGuide(guide, draw).matched).length : 0;
      return { period, draw, guides: guides.length, hits };
    }),
  );
  const compared = rows.reduce((count, row) => count + row.guides, 0);
  const hits = rows.reduce((count, row) => count + row.hits, 0);

  return (
    <section className="guide-history">
      <div className="guide-review-head">
        <div>
          <h2 className="text-2xl font-semibold text-burgundy">สรุป 6 งวดย้อนหลัง</h2>
          <p className="mt-2 text-sm leading-7 text-charcoal/70">
            เทียบเฉพาะแนวทางที่สื่อรายงานก่อนวันออกรางวัล กับผลประกาศของสำนักงานสลากกินแบ่งรัฐบาล
          </p>
        </div>
        <p className="guide-review-score">
          จาก {compared} ชุดที่มีแหล่ง ตรงผล {hits} ชุด
        </p>
      </div>
      <ol>
        {rows.map((row) => (
          <li key={row.period.date}>
            <Link href={drawHref(row.period.date)}>
              <strong>{row.period.label}</strong>
              <span>เลขท้าย 2 ตัว {row.draw?.prizes.back2 ?? "ยังไม่มีผล"}</span>
              <span>
                {row.guides === 0 ? "ยังไม่มีแนวทางที่มีแหล่ง" : `แนวทาง ${row.guides} ชุด · ตรง ${row.hits} ชุด`}
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}
