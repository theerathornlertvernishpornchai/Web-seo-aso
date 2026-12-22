import type { Metadata } from "next";
import Link from "next/link";
import { AdSlot } from "@/components/ad-slot";
import { EmptyState } from "@/components/v2";
import { archiveDraws, archiveQuery, archiveYears, drawOptions, getArchiveEntries, matchArchive, monthLabel, monthOptions, parseArchiveFilters } from "@/lib/archive";
import { site } from "@/lib/site";
import { ArchiveLatest, ArchiveList } from "./archive-list";
import { ArchiveFilterForm } from "./filter-form";

export const metadata: Metadata = {
  title: "ผลย้อนหลัง",
  description: "ผลสลากกินแบ่งรัฐบาลย้อนหลังจากประกาศของสำนักงานสลากกินแบ่งรัฐบาล",
  alternates: { canonical: "/archive" },
};

type Props = { searchParams: Promise<{ month?: string | string[]; draw?: string | string[] }> };

export default async function ArchivePage({ searchParams }: Props) {
  const filters = parseArchiveFilters(await searchParams);
  const matched = matchArchive(filters);
  const active = Boolean(filters.month || filters.draw);
  const drawLabel = drawOptions.find((option) => option.value === filters.draw)?.label;
  const oldest = archiveDraws.at(-1);
  const newest = archiveDraws[0];
  const entries = await getArchiveEntries();

  return (
    <main className="fbv2-archive-main">
      <header className="fbv2-archive-head">
        <p className="fbv2-kicker">ประกาศทางการ</p>
        <h1>ผลย้อนหลัง</h1>
        <p>แต่ละงวดคือผลที่ API ของสำนักงานสลากกินแบ่งรัฐบาลส่งกลับมา เลือกเดือนหรืองวดเพื่อดูเลขรางวัลหลัก แล้วเปิดผลเต็มของงวดนั้นได้</p>
        <ArchiveLatest entries={entries} />
      </header>

      <AdSlot slot="archive-draw" size="inline" />

      <aside className="fbv2-archive-notice" aria-label="ข้อควรทราบเกี่ยวกับผลย้อนหลัง">
        <p>หน้านี้รวบรวมผลย้อนหลังไว้ค้นหาสะดวก ผลที่ใช้ขึ้นเงินได้คือประกาศของสำนักงานสลากกินแบ่งรัฐบาลเท่านั้น</p>
        <p>
          รายการนี้มี {archiveDraws.length} งวด ตั้งแต่ <time dateTime={oldest?.iso}>{oldest?.label}</time> ถึง <time dateTime={newest.iso}>{newest.label}</time>{" "}
          <a href={site.gloUrl} rel="noopener noreferrer">
            ตรวจงวดอื่นที่เว็บไซต์สำนักงานสลากกินแบ่งรัฐบาล
          </a>
        </p>
      </aside>

      <section className="fbv2-archive-section fbv2-archive-filter" aria-labelledby="archive-filter-heading">
        <h2 id="archive-filter-heading">ค้นหางวดย้อนหลัง</h2>
        <ArchiveFilterForm
          key={`${filters.month ?? ""}|${filters.draw ?? ""}`}
          month={filters.month ?? ""}
          draw={filters.draw ?? ""}
          monthOptions={monthOptions}
          drawOptions={drawOptions}
          active={active}
        />
        {archiveYears.length === 1 ? <p className="fbv2-help">ทุกงวดในรายการนี้อยู่ในปี พ.ศ. {archiveYears[0] + 543}</p> : null}
        {active ? (
          <div className="fbv2-archive-chips">
            <span>ตัวกรองที่เลือก:</span>
            <ul>
              {filters.month ? (
                <li>
                  <Link href={archiveQuery({ draw: filters.draw })}>
                    เดือน {filters.invalid.includes("month") ? filters.month.slice(0, 40) : monthLabel(filters.month)}
                    <span className="fbv2-sr-only"> เอาตัวกรองนี้ออก</span>
                    <span aria-hidden="true">×</span>
                  </Link>
                </li>
              ) : null}
              {filters.draw ? (
                <li>
                  <Link href={archiveQuery({ month: filters.month })}>
                    งวด {drawLabel ?? filters.draw.slice(0, 40)}
                    <span className="fbv2-sr-only"> เอาตัวกรองนี้ออก</span>
                    <span aria-hidden="true">×</span>
                  </Link>
                </li>
              ) : null}
            </ul>
          </div>
        ) : null}
      </section>

      <section className="fbv2-archive-section" aria-labelledby="archive-list-heading">
        <div className="fbv2-archive-list-head">
          <h2 id="archive-list-heading">รายการผลย้อนหลัง</h2>
          <p role="status">
            {active ? `ตรงกับตัวกรอง ${matched.length} จาก ${archiveDraws.length} งวด` : `ทั้งหมด ${archiveDraws.length} งวด เรียงจากงวดล่าสุด`}
          </p>
        </div>
        {matched.length === 0 ? (
          <EmptyState
            title="ไม่พบงวดที่ตรงกับตัวกรอง"
            description={
              filters.invalid.length
                ? "ค่าที่เลือกไม่มีอยู่ในรายการผลย้อนหลังนี้ ลองเลือกเดือนหรืองวดจากตัวเลือกด้านบน"
                : "เดือนและงวดที่เลือกไม่ตรงกัน ลองเปลี่ยนตัวกรองหรือดูทุกงวด"
            }
            action={<Link href="/archive">ดูผลย้อนหลังทุกงวด</Link>}
          />
        ) : (
          <ArchiveList entries={entries} isos={matched.map((draw) => draw.iso)} retryHref={archiveQuery(filters)} />
        )}
      </section>

      <nav className="fbv2-archive-next" aria-labelledby="archive-next-heading">
        <h2 id="archive-next-heading">หน้าที่เกี่ยวข้อง</h2>
        <ul>
          <li>
            <Link href="/results">ตรวจผลสลากงวดล่าสุด</Link>
          </li>
          <li>
            <Link href="/news">ข่าวทั้งหมด</Link>
          </li>
          <li>
            <Link href="/guides">แนวทางที่บันทึกไว้</Link>
          </li>
          <li>
            <Link href="/about">เกี่ยวกับเจ๊ฟองเบียร์</Link>
          </li>
        </ul>
      </nav>
    </main>
  );
}
