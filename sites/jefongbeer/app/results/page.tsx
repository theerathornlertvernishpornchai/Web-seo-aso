import type { Metadata } from "next";
import Link from "next/link";
import { AdSlot } from "@/components/ad-slot";
import { Badge, Button, EmptyState, ErrorState, Input, Select } from "@/components/v2";
import { N3Board, PrizeBoard, PrizeLists, TicketOutcomePanel } from "@/components/v2/official-results";
import { serializeJsonLd } from "@/lib/json-ld";
import { getLatestResult, getResultByDate, type LotteryErrorReason, type LotteryState } from "@/lib/lottery";
import { type DrawQuery, evaluateTicket, parseDrawQuery, thaiMonths } from "@/lib/lottery-results";
import { site } from "@/lib/site";

type Query = Record<"n" | "d" | "m" | "y", string | string[] | undefined>;
type Props = { searchParams: Promise<Partial<Query>> };

const baseTitle = "ตรวจผลสลากกินแบ่งรัฐบาล";
const baseDescription = "ตรวจเลขสลาก 6 หลักกับผลประกาศของสำนักงานสลากกินแบ่งรัฐบาล ดูรางวัลที่ 1 เลขหน้า 3 ตัว เลขท้าย 3 ตัว และเลขท้าย 2 ตัว";

function one(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

async function load(query: Partial<Query>) {
  const draw = parseDrawQuery({ d: one(query.d), m: one(query.m), y: one(query.y) });
  const state: LotteryState | null =
    draw.kind === "latest" ? await getLatestResult() : draw.kind === "date" ? await getResultByDate(draw.year, draw.month, draw.day) : null;
  return { draw, state };
}

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const query = await searchParams;
  const hasQuery = (["n", "d", "m", "y"] as const).some((key) => one(query[key]) !== undefined);
  const { state } = await load(query);
  const label = state?.status === "ok" ? state.draw.label : null;
  const title = label ? `${baseTitle} งวด ${label}` : baseTitle;
  const description = label
    ? `ผลสลากกินแบ่งรัฐบาลงวด ${label} จากประกาศของสำนักงานสลากกินแบ่งรัฐบาล พร้อมช่องตรวจเลขสลาก 6 หลัก`
    : baseDescription;
  return {
    title,
    description,
    alternates: { canonical: "/results" },
    robots: hasQuery ? { index: false, follow: true } : undefined,
    openGraph: { title: `${title} | ${site.name}`, description, url: "/results", type: "website", images: [{ url: site.portrait, alt: site.portraitAlt }] },
    twitter: { card: "summary_large_image", title: `${title} | ${site.name}`, description, images: [site.portrait] },
  };
}

const errorText: Record<LotteryErrorReason, string> = {
  timeout: "สำนักงานสลากกินแบ่งรัฐบาลตอบกลับช้าเกินไป จึงยังไม่แสดงผลรางวัล ลองใหม่อีกครั้งในอีกสักครู่",
  http: "เชื่อมต่อข้อมูลของสำนักงานสลากกินแบ่งรัฐบาลไม่สำเร็จ จึงยังไม่แสดงผลรางวัล ลองใหม่อีกครั้งในอีกสักครู่",
  network: "เชื่อมต่อข้อมูลของสำนักงานสลากกินแบ่งรัฐบาลไม่สำเร็จ จึงยังไม่แสดงผลรางวัล ลองใหม่อีกครั้งในอีกสักครู่",
  malformed: "ข้อมูลที่ได้รับยังไม่ครบหรืออยู่ในรูปแบบที่ตรวจสอบไม่ได้ จึงไม่แสดงตัวเลขใด ๆ",
  mismatch: "ข้อมูลที่ได้รับเป็นของงวดอื่น จึงไม่แสดงแทนงวดที่เลือก",
};

const invalidText = {
  incomplete: "ระบุวัน เดือน และปีให้ครบ หรือกลับไปดูงวดล่าสุด",
  format: "วันและเดือนต้องเป็นตัวเลข 1–2 หลัก และปีต้องเป็นตัวเลข 4 หลัก",
  impossible: "ไม่มีวันที่นี้ในปฏิทิน ตรวจวัน เดือน และปีอีกครั้ง",
};

const ticketError = {
  characters: () => "ใช้ได้เฉพาะตัวเลข 0–9",
  short: (length: number) => `กรอกให้ครบ 6 หลัก ตอนนี้มี ${length} หลัก`,
  long: (length: number) => `เลขสลากมี 6 หลัก แต่กรอกมา ${length} หลัก`,
};

function bangkokToday() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Bangkok", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
}

function NotFound({ draw }: { draw: Extract<DrawQuery, { kind: "date" }> }) {
  const today = bangkokToday();
  if (draw.iso > today) {
    return <EmptyState title="ยังไม่มีผลประกาศ" description={`วันที่ ${draw.label} ยังมาไม่ถึง จึงยังไม่มีผลรางวัลของวันนี้`} action={<Link href="/results">ดูงวดล่าสุด</Link>} />;
  }
  if (draw.iso === today) {
    return <EmptyState title="ยังไม่มีผลประกาศของวันนี้" description="สำนักงานสลากกินแบ่งรัฐบาลอาจยังไม่ประกาศผล ลองตรวจอีกครั้งภายหลัง" action={<Link href="/results">ดูงวดล่าสุด</Link>} />;
  }
  return (
    <EmptyState
      title="ไม่พบผลประกาศของวันที่นี้"
      description={`วันที่ ${draw.label} อาจไม่ใช่วันออกรางวัล ลองเลือกงวดจากผลย้อนหลัง`}
      action={<Link href="/archive">ดูผลย้อนหลัง</Link>}
    />
  );
}

export default async function ResultsPage({ searchParams }: Props) {
  const query = await searchParams;
  const [{ draw, state }, latest] = await Promise.all([load(query), getLatestResult()]);
  const official = state?.status === "ok" ? state.draw : null;
  const isLatest = Boolean(official && latest.status === "ok" && latest.draw.iso === official.iso);
  const ticketRaw = one(query.n);
  const outcome = evaluateTicket(ticketRaw, official);
  const selected = draw.kind === "date" ? { d: String(draw.day), m: String(draw.month), y: String(draw.year) } : null;
  const formDefaults =
    draw.kind === "invalid"
      ? draw.input
      : official
        ? { d: String(Number(official.iso.slice(8))), m: String(Number(official.iso.slice(5, 7))), y: official.iso.slice(0, 4) }
        : selected ?? { d: "", m: "", y: "" };
  const retryHref = `/results${selected ? `?d=${selected.d}&m=${selected.m}&y=${selected.y}` : ""}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: baseTitle,
    description: baseDescription,
    url: new URL("/results", site.url).toString(),
    inLanguage: "th",
    isPartOf: { "@type": "WebSite", name: site.name, url: site.url },
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "หน้าแรก", item: site.url },
        { "@type": "ListItem", position: 2, name: "ตรวจผล", item: new URL("/results", site.url).toString() },
      ],
    },
  };

  return (
    <main className="fbv2-results-main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />
      <header className="fbv2-results-head">
        <p className="fbv2-kicker">ผลสลากกินแบ่งรัฐบาล</p>
        <h1>{baseTitle}</h1>
        <p>ผลรางวัลดึงจากสำนักงานสลากกินแบ่งรัฐบาลโดยตรง ไม่มีการแก้ไข คาดเดา หรือเติมตัวเลขแทน</p>
      </header>

      <AdSlot slot="results-check" size="inline" />

      <section className="fbv2-results-section fbv2-results-draw" aria-labelledby="results-draw-heading">
        <div className="fbv2-results-draw-head">
          <h2 id="results-draw-heading">
            {official ? (
              <>
                ผลรางวัล งวด <time dateTime={official.iso}>{official.label}</time>
              </>
            ) : draw.kind === "date" ? (
              <>
                ผลรางวัล งวด <time dateTime={draw.iso}>{draw.label}</time>
              </>
            ) : draw.kind === "latest" ? (
              "ผลรางวัลงวดล่าสุด"
            ) : (
              "ผลรางวัล"
            )}
          </h2>
          {official ? (
            <div className="fbv2-results-draw-status">
              <Badge tone={isLatest ? "accent" : "neutral"}>{isLatest ? "งวดล่าสุด" : latest.status === "ok" ? "งวดย้อนหลัง" : "งวดที่เลือก"}</Badge>
              {!isLatest && latest.status === "ok" ? <Link href="/results">ดูงวดล่าสุด ({latest.draw.label})</Link> : null}
            </div>
          ) : null}
        </div>

        {official ? (
          <>
            <PrizeBoard draw={official} />
            {official.incomplete.length ? (
              <p className="fbv2-results-warning" role="note">
                ข้อมูล{official.incomplete.map((group) => group.label).join(" ")}ยังไม่ครบตามประกาศ ตัวเลขที่แสดงคือส่วนที่ได้รับจากสำนักงานสลากกินแบ่งรัฐบาลเท่านั้น
              </p>
            ) : null}
            <p className="fbv2-results-source">
              ข้อมูลจากสำนักงานสลากกินแบ่งรัฐบาล
              {official.pdfUrl ? (
                <a href={official.pdfUrl} rel="noopener noreferrer">
                  ไฟล์ประกาศผลรางวัล
                </a>
              ) : null}
              <a href={site.gloUrl} rel="noopener noreferrer">
                เว็บไซต์สำนักงานสลากกินแบ่งรัฐบาล
              </a>
            </p>
          </>
        ) : draw.kind === "invalid" ? (
          <ErrorState title="วันที่ไม่ถูกต้อง" description={invalidText[draw.reason]} action={<Link href="/results">ดูงวดล่าสุด</Link>} />
        ) : state?.status === "not-found" && draw.kind === "date" ? (
          <NotFound draw={draw} />
        ) : (
          <ErrorState
            title="ยังดึงผลรางวัลไม่ได้"
            description={errorText[state?.status === "error" ? state.reason : "malformed"]}
            action={
              <div className="fbv2-results-actions">
                <Link href={retryHref}>ลองโหลดอีกครั้ง</Link>
                <a href={site.gloUrl} rel="noopener noreferrer">
                  ตรวจผลที่สำนักงานสลากกินแบ่งรัฐบาล
                </a>
              </div>
            }
          />
        )}
      </section>

      <section className="fbv2-results-section fbv2-results-check" aria-labelledby="results-check-heading">
        <h2 id="results-check-heading">ตรวจสลากของคุณ</h2>
        <p>{official ? `กรอกเลขสลาก 6 หลักเพื่อเทียบกับผลงวด ${official.label}` : "ยังไม่มีผลทางการของงวดนี้ให้เทียบ ระบบจะไม่สรุปว่าถูกหรือไม่ถูกรางวัล"}</p>
        <form action="/results" method="get" className="fbv2-results-form fbv2-results-check-form">
          {selected ? (
            <>
              <input type="hidden" name="d" value={selected.d} />
              <input type="hidden" name="m" value={selected.m} />
              <input type="hidden" name="y" value={selected.y} />
            </>
          ) : null}
          <Input
            id="ticket-number"
            name="n"
            label="เลขสลาก 6 หลัก"
            defaultValue={(ticketRaw ?? "").slice(0, 20)}
            inputMode="numeric"
            autoComplete="off"
            hint="ตัวเลข 0–9 ครบ 6 หลัก เลข 0 ด้านหน้านับเป็นหนึ่งหลัก"
            error={outcome.kind === "invalid" ? ticketError[outcome.reason](outcome.length) : undefined}
          />
          <Button type="submit">ตรวจเลข</Button>
        </form>
        <TicketOutcomePanel outcome={outcome} drawLabel={official?.label ?? null} />
      </section>

      <section className="fbv2-results-section fbv2-results-select" aria-labelledby="results-select-heading">
        <h2 id="results-select-heading">เลือกงวด</h2>
        <form action="/results" method="get" className="fbv2-results-form fbv2-results-select-form">
          <Select
            id="draw-day"
            name="d"
            label="วัน"
            defaultValue={formDefaults.d}
            options={[{ value: "", label: "วัน" }, ...Array.from({ length: 31 }, (_, i) => ({ value: String(i + 1), label: String(i + 1) }))]}
            aria-invalid={draw.kind === "invalid" ? true : undefined}
            aria-describedby={draw.kind === "invalid" ? "draw-error" : undefined}
          />
          <Select
            id="draw-month"
            name="m"
            label="เดือน"
            defaultValue={formDefaults.m}
            options={[{ value: "", label: "เดือน" }, ...thaiMonths.slice(1).map((name, i) => ({ value: String(i + 1), label: name }))]}
            aria-invalid={draw.kind === "invalid" ? true : undefined}
            aria-describedby={draw.kind === "invalid" ? "draw-error" : undefined}
          />
          <Input
            id="draw-year"
            name="y"
            label="ปี ค.ศ."
            defaultValue={formDefaults.y}
            inputMode="numeric"
            autoComplete="off"
            hint="พิมพ์ปี พ.ศ. ได้ เช่น 2569"
            aria-invalid={draw.kind === "invalid" ? true : undefined}
          />
          <Button type="submit" variant="ghost">
            ดูผลงวดนี้
          </Button>
        </form>
        {draw.kind === "invalid" ? (
          <p id="draw-error" className="fbv2-error-text">
            {invalidText[draw.reason]}
          </p>
        ) : null}
        <ul className="fbv2-results-links">
          <li>
            <Link href="/results">งวดล่าสุด</Link>
          </li>
          <li>
            <Link href="/archive">ผลย้อนหลังทั้งหมด</Link>
          </li>
        </ul>
      </section>

      {official ? (
        <section className="fbv2-results-section" aria-labelledby="results-all-heading">
          <h2 id="results-all-heading">รางวัลที่ 2 ถึงรางวัลที่ 5</h2>
          <PrizeLists draw={official} />
        </section>
      ) : null}

      {official && official.n3.length ? (
        <section className="fbv2-results-section" aria-labelledby="results-n3-heading">
          <h2 id="results-n3-heading">สลากสามหลัก (N3)</h2>
          <p>ผลของสลากสามหลักซึ่งเป็นสลากคนละประเภท ช่องตรวจเลข 6 หลักด้านบนไม่ได้ใช้ตรวจสลากประเภทนี้</p>
          <N3Board draw={official} />
        </section>
      ) : null}

      <aside className="fbv2-results-notice" aria-label="ข้อควรทราบ">
        <p>ผลรางวัลที่ใช้ขึ้นเงินได้คือประกาศของสำนักงานสลากกินแบ่งรัฐบาลเท่านั้น</p>
        <p>
          <a href={site.gloUrl} rel="noopener noreferrer">
            เปิดเว็บไซต์สำนักงานสลากกินแบ่งรัฐบาล
          </a>
        </p>
      </aside>
    </main>
  );
}
