import { Suspense } from "react";
import { FetchStatus, GuideCardSkeleton, GuideReviewSkeleton } from "@/components/fetch-loading";
import { GuideReviewCard } from "@/components/guide-review-card";
import { getGuidesForDraw, isPublishedGuide } from "@/lib/content";
import { drawIdFromIsoDate } from "@/lib/draws";
import { reviewGuide } from "@/lib/guide-review";
import { getLotteryByDate, getNextDrawPeriod, getRecentDrawPeriods, getRecentDraws } from "@/lib/lottery";

export function GuideReviewSection() {
  return (
    <section className="mt-8">
      <div className="guide-review-head">
        <div>
          <h2 className="text-2xl font-semibold text-burgundy">เทียบแนวทางกับผลจริง</h2>
          <p className="mt-2 max-w-3xl text-sm leading-7 text-charcoal/70">
            ระบบดึงผลจริงจากสำนักงานสลากกินแบ่งรัฐบาลให้อัตโนมัติเมื่อเปิดหน้านี้ แล้วเทียบกับแนวทางที่สื่อรายงานไว้ก่อนวันออกรางวัล
            เว็บนี้ไม่สร้างเลขทายเอง
          </p>
        </div>
        <Suspense fallback={<p className="guide-review-score">กำลังสรุปผลเทียบ</p>}>
          <GuideReviewScore />
        </Suspense>
      </div>
      <Suspense fallback={<GuideReviewSkeleton />}>
        <GuideReviewList />
      </Suspense>
      <Suspense
        fallback={
          <article className="guide-review-next">
            <FetchStatus label="กำลังดึงวันออกรางวัลงวดถัดไป" />
          </article>
        }
      >
        <NextGuidePanel />
      </Suspense>
    </section>
  );
}

async function GuideReviewScore() {
  const recent = await getRecentDraws(3);
  const reviewed = recent.map((draw) => ({
    draw,
    guides: getGuidesForDraw(drawIdFromIsoDate(draw.date)).filter(isPublishedGuide),
  }));
  const compared = reviewed.flatMap((item) => item.guides);
  const hits = reviewed.reduce(
    (count, item) => count + item.guides.filter((guide) => reviewGuide(guide, item.draw).matched).length,
    0,
  );

  return (
    <p className="guide-review-score">
      จาก {compared.length} ชุดที่มีแหล่งใน 3 งวดล่าสุด ตรงผล {hits} ชุด
    </p>
  );
}

async function GuideReviewList() {
  const periods = await getRecentDrawPeriods(3);
  if (periods.length === 0) {
    return <p className="mt-4 text-sm text-charcoal/70">ยังดึงรายการงวดจากสำนักงานสลากกินแบ่งรัฐบาลไม่ได้</p>;
  }

  return (
    <div className="guide-review-list">
      {periods.map((period) => (
        <Suspense key={period.date} fallback={<GuideCardSkeleton label={period.label} />}>
          <GuideDrawCards date={period.date} label={period.label} />
        </Suspense>
      ))}
    </div>
  );
}

async function GuideDrawCards({ date, label }: { date: string; label: string }) {
  const draw = await getLotteryByDate(date.slice(8), date.slice(5, 7), date.slice(0, 4));
  const guides = getGuidesForDraw(drawIdFromIsoDate(date)).filter(isPublishedGuide);

  if (!draw) {
    return (
      <article className="guide-review-card">
        <header>
          <p>งวด {label}</p>
          <h3>ยังดึงผลประกาศของงวดนี้ไม่ได้</h3>
        </header>
        <p className="guide-review-miss">จึงยังเทียบกับแนวทางไม่ได้</p>
      </article>
    );
  }

  if (guides.length === 0) {
    return (
      <article className="guide-review-card">
        <header>
          <p>งวด {draw.label}</p>
          <h3>ยังไม่มีแนวทางที่มีแหล่งของงวดนี้</h3>
        </header>
        <p className="guide-review-miss">จึงยังเทียบความตรงไม่ได้</p>
      </article>
    );
  }

  return (
    <>
      {guides.map((guide) => (
        <GuideReviewCard key={guide.slug} guide={guide} draw={draw} drawLabel={draw.label} />
      ))}
    </>
  );
}

async function NextGuidePanel() {
  const nextDraw = await getNextDrawPeriod();
  const nextGuides = nextDraw ? getGuidesForDraw(drawIdFromIsoDate(nextDraw.date)).filter(isPublishedGuide) : [];

  return (
    <article className="guide-review-next">
      <p>งวดถัดไป</p>
      <h3>{nextDraw ? nextDraw.label : "ยังไม่พบวันออกรางวัลถัดไป"}</h3>
      {nextGuides.length > 0 ? (
        <div className="guide-review-list">
          {nextGuides.map((guide) => (
            <GuideReviewCard key={guide.slug} guide={guide} drawLabel={nextDraw?.label ?? ""} />
          ))}
        </div>
      ) : (
        <p>
          ยังไม่พบแนวทางที่มีแหล่งเผยแพร่ในชื่อแม่น้ำหนึ่งสำหรับงวดนี้ จึงยังไม่แสดงเลขทาย
          เมื่อมีแหล่งที่ระบุงวด วันที่ และตัวเลขตรง ๆ จึงจะนำมาแสดง
        </p>
      )}
    </article>
  );
}
