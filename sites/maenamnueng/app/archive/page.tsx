import Link from "next/link";
import { RewardSearch } from "@/components/reward-search";
import { Container } from "@/components/ui";
import { Breadcrumbs, PageIntro } from "@/components/editorial";
import { getRecentDraws } from "@/lib/lottery";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "ตรวจผลรางวัลย้อนหลัง",
  description: "ตรวจเลขสลากย้อนหลังกับงวดที่สำนักงานสลากกินแบ่งรัฐบาลประกาศ เลือกปีและวันที่งวดได้",
  path: "/archive",
});

export default async function ArchivePage() {
  const draws = await getRecentDraws();

  return (
    <Container className="pb-12 sm:pb-16">
      <Breadcrumbs items={[{ href: "/", label: "หน้าแรก" }, { label: "ย้อนหลัง" }]} />
      <div className="mt-8">
        <PageIntro
          eyebrow="ประกาศทางการ"
          title="ตรวจผลรางวัลย้อนหลัง"
          lede="เลือกปีและงวด แล้วกรอกเลขสลาก 6 หลักได้ครั้งละ 6 ใบ ผลตรวจมาจากระบบตรวจรางวัลของสำนักงานสลากกินแบ่งรัฐบาล"
        />
      </div>
      <div className="mt-8">
        <RewardSearch />
      </div>
      <Link href="/results" className="results-jump">
        ดูผลสลาก
        <span aria-hidden>›</span>
      </Link>
      {draws.length === 0 ? null : (
        <ul className="mt-8 divide-y divide-gold/40 border-y border-gold/40">
          {draws.map((draw) => {
            const [year, month, day] = draw.date.split("-");
            const id = `${Number(year) + 543}-${month}-${day}`;
            return (
              <li key={draw.date}>
                <Link href={`/archive/${id}`} className="grid gap-2 py-5 sm:grid-cols-[1fr_auto] sm:items-center">
                  <span>
                    <span className="block text-xl font-medium text-burgundy">{draw.label}</span>
                    <span className="mt-1 block text-sm text-charcoal/65">รางวัลที่ 1 {draw.prizes.first}</span>
                  </span>
                  <span className="text-sm text-ruby">เปิดงวด</span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </Container>
  );
}
