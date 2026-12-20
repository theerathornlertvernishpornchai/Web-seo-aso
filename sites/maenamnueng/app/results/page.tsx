import { Suspense } from "react";
import { CheckResults } from "@/components/check-results";
import { ResultsSkeleton } from "@/components/fetch-loading";
import { LotteryArchive } from "@/components/lottery-archive";
import { LotteryStage } from "@/components/lottery-stage";
import { MonthFilter, ResultsSearch } from "@/components/results-search";
import { AdSlot, Container } from "@/components/ui";
import { DrawResult } from "@/components/draw-result";
import { Breadcrumbs, PageIntro } from "@/components/editorial";
import { checkTicket, civilYear, getDrawPeriods, getDrawsForDates, getLatestLottery, getLotteryByDate, thaiMonthLabel } from "@/lib/lottery";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "ผลสลากกินแบ่งรัฐบาล",
  description: "เลือกงวดย้อนหลังจากรายการของสำนักงานสลากกินแบ่งรัฐบาล แล้วตรวจเลขกับผลประกาศของงวดนั้น",
  path: "/results",
});

type Props = { searchParams: Promise<{ n?: string; d?: string; m?: string; y?: string; year?: string; date?: string; month?: string }> };

export default function ResultsPage({ searchParams }: Props) {
  return (
    <Suspense fallback={<ResultsSkeleton />}>
      <ResultsBody searchParams={searchParams} />
    </Suspense>
  );
}

async function ResultsBody({ searchParams }: Props) {
  const query = await searchParams;
  const ticket = (query.n ?? "").replace(/\D/g, "").slice(0, 6);
  const latest = await getLatestLottery();
  const fallbackYear = latest?.date.slice(0, 4) ?? "2026";
  const requestedYear = /^\d{4}$/.test(query.year ?? "")
    ? civilYear(query.year ?? "")
    : query.d && query.m && query.y
      ? civilYear(query.y)
      : fallbackYear;
  const periods = await getDrawPeriods(requestedYear);
  const month = /^\d{2}$/.test(query.month ?? "") ? (query.month ?? "") : "";
  const requestedDate = /^\d{4}-\d{2}-\d{2}$/.test(query.date ?? "") ? query.date ?? "" : "";
  const selectedDate = requestedDate.startsWith(`${requestedYear}-`)
    ? requestedDate
    : (periods.find((period) => period.date.startsWith(`${requestedYear}-`) && (!month || period.date.slice(5, 7) === month))?.date ?? "");
  const latestYear = Number(fallbackYear);
  const years = Array.from({ length: latestYear - 2017 + 1 }, (_, index) => String(latestYear - index));
  const draw = selectedDate
    ? await getLotteryByDate(selectedDate.slice(8), selectedDate.slice(5, 7), selectedDate.slice(0, 4))
    : query.d && query.m && query.y
      ? await getLotteryByDate(query.d, query.m, query.y)
      : await getLatestLottery();
  const hits = draw && ticket ? checkTicket(ticket, draw) : [];
  const checked = Boolean(ticket);
  const monthOptions = periods.reduce<{ value: string; label: string }[]>((options, period) => {
    const value = period.date.slice(5, 7);
    if (!options.some((option) => option.value === value)) options.push({ value, label: thaiMonthLabel(value) });
    return options;
  }, []);
  const archiveDates = (month ? periods.filter((period) => period.date.slice(5, 7) === month) : periods)
    .map((period) => period.date)
    .filter((date) => date !== draw?.date);
  const archive = await getDrawsForDates(archiveDates.slice(0, 5));
  const pendingDates = archiveDates.slice(5);

  return (
    <Container className="pb-12 sm:pb-16">
      <Breadcrumbs items={[{ href: "/", label: "หน้าแรก" }, { label: "ผลสลาก" }]} />
      <div className="mt-8">
        <PageIntro
          eyebrow="ประกาศทางการ"
          title="ตรวจผลสลากกินแบ่งรัฐบาล"
          lede="เลือกงวดจากประกาศของสำนักงานสลากกินแบ่งรัฐบาล แล้วตรวจเลขกับผลรางวัลของงวดนั้น"
        />
      </div>
      <div className="mt-8">
        <ResultsSearch years={years} year={requestedYear} periods={periods} date={selectedDate} ticket={ticket} />
      </div>
      <div className="mt-6">
        <AdSlot slot="results-check" size="inline" />
      </div>
      {checked ? <CheckResults rows={[{ number: ticket, won: hits.length > 0, rewards: hits.map((hit) => hit.prize) }]} /> : null}
      {draw ? (
        <>
          <LotteryStage draw={draw} moreHref="#full-prizes" />
          <section className="lotto-history">
            <MonthFilter year={requestedYear} month={month} months={monthOptions} />
            <LotteryArchive
              draws={archive.map((item) => ({
                date: item.date,
                label: item.label,
                first: item.prizes.first,
                front3: item.prizes.front3,
                back3: item.prizes.back3,
                back2: item.prizes.back2,
              }))}
              pendingDates={pendingDates}
              year={requestedYear}
            />
          </section>
          <section id="full-prizes" className="mt-10">
            <h2 className="text-2xl font-semibold text-burgundy">ผลรางวัลงวด {draw.label}</h2>
            <p className="mt-2 text-sm">
              <a href={draw.pdfUrl || site.gloUrl} className="text-ruby underline underline-offset-4" rel="noopener noreferrer" target="_blank">
                ไฟล์ประกาศของสำนักงานสลากกินแบ่งรัฐบาล
              </a>
            </p>
            <div className="mt-4">
              <DrawResult prizes={draw.prizes} />
            </div>
          </section>
        </>
      ) : (
        <p className="mt-8">ไม่พบผลประกาศของวันที่ที่ระบุ หรือยังดึงข้อมูลจากสำนักงานสลากไม่ได้</p>
      )}
    </Container>
  );
}
