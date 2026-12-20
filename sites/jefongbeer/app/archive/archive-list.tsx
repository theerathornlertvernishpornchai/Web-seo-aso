import Link from "next/link";
import { Badge, Card, EmptyState, ErrorState } from "@/components/v2";
import { type ArchiveEntry, newestLoaded, resultsHref } from "@/lib/archive";
import type { LotteryErrorReason } from "@/lib/lottery";
import type { OfficialDraw, PrizeKey } from "@/lib/lottery-results";
import { site } from "@/lib/site";

const errorText: Record<LotteryErrorReason, string> = {
  timeout: "สำนักงานสลากกินแบ่งรัฐบาลตอบกลับช้าเกินไป",
  http: "เชื่อมต่อข้อมูลของสำนักงานสลากกินแบ่งรัฐบาลไม่สำเร็จ",
  network: "เชื่อมต่อข้อมูลของสำนักงานสลากกินแบ่งรัฐบาลไม่สำเร็จ",
  malformed: "ข้อมูลที่ได้รับอยู่ในรูปแบบที่ตรวจสอบไม่ได้ จึงไม่แสดงตัวเลขใด ๆ",
  mismatch: "ข้อมูลที่ได้รับเป็นของงวดอื่น จึงไม่แสดงแทนงวดนี้",
};

const minorPrizes: PrizeKey[] = ["last3f", "last3b", "last2"];

export function ArchiveLatest({ entries }: { entries: ArchiveEntry[] }) {
  const latest = newestLoaded(entries);
  if (!latest) return <p className="fbv2-archive-latest">ยังยืนยันงวดล่าสุดจากสำนักงานสลากกินแบ่งรัฐบาลไม่ได้ในขณะนี้</p>;
  return (
    <p className="fbv2-archive-latest">
      งวดล่าสุดที่ดึงผลได้ <time dateTime={latest.iso}>{latest.label}</time>
    </p>
  );
}

function RetryActions({ retryHref }: { retryHref: string }) {
  return (
    <div className="fbv2-archive-actions">
      <a href={retryHref}>ลองโหลดอีกครั้ง</a>
      <a href={site.gloUrl} rel="noopener noreferrer">
        ตรวจผลที่สำนักงานสลากกินแบ่งรัฐบาล
      </a>
    </div>
  );
}

function Numbers({ draw, prize }: { draw: OfficialDraw; prize: PrizeKey }) {
  const group = draw.groups[prize];
  return (
    <div className="fbv2-archive-prize">
      <dt>{group.label}</dt>
      <dd>{group.numbers.length ? group.numbers.join(" ") : "—"}</dd>
      {group.status !== "ok" ? <dd className="fbv2-archive-prize-flag">ข้อมูลไม่ครบ</dd> : null}
    </div>
  );
}

function DrawCard({ entry, isNewest, retryHref }: { entry: ArchiveEntry; isNewest: boolean; retryHref: string }) {
  const { state } = entry;
  const heading = (
    <h4>
      งวด <time dateTime={entry.iso}>{entry.label}</time>
    </h4>
  );

  if (state.status !== "ok") {
    return (
      <Card className="fbv2-archive-draw fbv2-archive-draw-failed">
        <div className="fbv2-archive-draw-head">
          {heading}
          <Badge>{state.status === "not-found" ? "ไม่พบผล" : "โหลดไม่สำเร็จ"}</Badge>
        </div>
        <p>
          {state.status === "not-found"
            ? "สำนักงานสลากกินแบ่งรัฐบาลไม่ได้ส่งผลของงวดนี้กลับมา"
            : `${errorText[state.reason]} ยังไม่แสดงผลของงวดนี้ ไม่ได้แปลว่างวดนี้ไม่มีผล`}
        </p>
        <div className="fbv2-archive-actions">
          {state.status === "error" ? <a href={retryHref}>ลองโหลดอีกครั้ง</a> : null}
          <Link href={resultsHref(entry)}>
            เปิดหน้าตรวจผลงวด {entry.label}
          </Link>
        </div>
      </Card>
    );
  }

  const { draw } = state;
  return (
    <Card className="fbv2-archive-draw">
      <div className="fbv2-archive-draw-head">
        {heading}
        {isNewest ? <Badge tone="accent">งวดล่าสุดในรายการ</Badge> : null}
        {draw.incomplete.length ? <Badge>ข้อมูลบางส่วนไม่ครบ</Badge> : null}
      </div>
      <dl className="fbv2-archive-prizes">
        <div className="fbv2-archive-prize fbv2-archive-prize-first">
          <dt>{draw.groups.first.label}</dt>
          <dd>{draw.groups.first.numbers[0]}</dd>
        </div>
        {minorPrizes.map((prize) => (
          <Numbers key={prize} draw={draw} prize={prize} />
        ))}
      </dl>
      {draw.incomplete.length ? (
        <p className="fbv2-archive-warning" role="note">
          ข้อมูล{draw.incomplete.map((group) => group.label).join(" ")}ยังไม่ครบตามประกาศ ตัวเลขที่แสดงคือส่วนที่ได้รับจากสำนักงานสลากกินแบ่งรัฐบาลเท่านั้น
        </p>
      ) : null}
      <div className="fbv2-archive-actions">
        <Link href={resultsHref(entry)}>ดูผลเต็มและตรวจสลากงวด {entry.label}</Link>
        {draw.pdfUrl ? (
          <a href={draw.pdfUrl} rel="noopener noreferrer">
            ไฟล์ประกาศผลรางวัล<span className="fbv2-sr-only"> งวด {entry.label}</span>
          </a>
        ) : null}
      </div>
    </Card>
  );
}

export function ArchiveList({ entries: all, isos, retryHref }: { entries: ArchiveEntry[]; isos: string[]; retryHref: string }) {
  const entries = all.filter((entry) => isos.includes(entry.iso));
  const newest = newestLoaded(all);
  const loaded = entries.filter((entry) => entry.state.status === "ok").length;
  const failed = entries.filter((entry) => entry.state.status === "error");

  if (loaded === 0 && failed.length) {
    const reasons = new Set(failed.map((entry) => (entry.state.status === "error" ? entry.state.reason : "network")));
    return (
      <ErrorState
        title="ยังดึงผลย้อนหลังไม่ได้"
        description={`${reasons.size === 1 ? errorText[[...reasons][0]] : "เชื่อมต่อข้อมูลของสำนักงานสลากกินแบ่งรัฐบาลไม่สำเร็จ"} จึงยังไม่แสดงผลย้อนหลัง ไม่ได้แปลว่าไม่มีผลย้อนหลัง ลองใหม่อีกครั้งในอีกสักครู่`}
        action={<RetryActions retryHref={retryHref} />}
      />
    );
  }

  if (loaded === 0) {
    return (
      <EmptyState
        title="ยังไม่มีผลย้อนหลังให้แสดง"
        description="สำนักงานสลากกินแบ่งรัฐบาลไม่ได้ส่งผลของงวดในรายการนี้กลับมา ตรวจงวดอื่นได้ที่เว็บไซต์ทางการ"
        action={<RetryActions retryHref={retryHref} />}
      />
    );
  }

  const years = [...new Set(entries.map((entry) => entry.year))];
  return (
    <>
      {loaded < entries.length ? (
        <p className="fbv2-archive-warning" role="status">
          ดึงผลได้ {loaded} จาก {entries.length} งวด งวดที่เหลือแสดงสถานะไว้ด้านล่าง
        </p>
      ) : null}
      {years.map((year) => (
        <section key={year} className="fbv2-archive-year" aria-labelledby={`archive-year-${year}`}>
          <h3 id={`archive-year-${year}`}>ปี พ.ศ. {year + 543}</h3>
          <ul className="fbv2-archive-grid">
            {entries
              .filter((entry) => entry.year === year)
              .map((entry) => (
                <li key={entry.iso}>
                  <DrawCard entry={entry} isNewest={entry.iso === newest?.iso} retryHref={retryHref} />
                </li>
              ))}
          </ul>
        </section>
      ))}
    </>
  );
}
