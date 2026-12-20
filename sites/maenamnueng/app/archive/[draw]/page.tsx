import Link from "next/link";
import { notFound } from "next/navigation";
import { AdSlot, Container } from "@/components/ui";
import { DrawResult } from "@/components/draw-result";
import { Breadcrumbs } from "@/components/editorial";
import { GuideReviewCard } from "@/components/guide-review-card";
import { getDraw, getGuidesForDraw, getStoriesForDraw, isPublishedGuide } from "@/lib/content";
import { parseDrawId } from "@/lib/draws";
import { formatThaiDate } from "@/lib/format";
import { getLotteryByDate } from "@/lib/lottery";
import { pageMetadata } from "@/lib/seo";

async function resolveDraw(id: string) {
  const parsed = parseDrawId(id);
  if (!parsed) return null;
  const known = getDraw(id);
  const official = await getLotteryByDate(parsed.day, parsed.month, parsed.civilYear);
  if (!known && !official) return null;
  return {
    id: parsed.id,
    date: known?.date ?? parsed.date,
    label: known?.label ?? official?.label ?? parsed.label,
    official,
  };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ draw: string }>;
}) {
  const { draw: id } = await params;
  const draw = await resolveDraw(id);
  if (!draw) return {};
  return pageMetadata({
    title: `งวด ${draw.label}`,
    description: `ข้อมูลย้อนหลังงวด ${draw.label} รวมผลสลากกินแบ่งรัฐบาลและแนวทางเลขที่เผยแพร่ไว้ของแม่น้ำหนึ่ง`,
    path: `/archive/${draw.id}`,
  });
}

export default async function DrawPage({
  params,
}: {
  params: Promise<{ draw: string }>;
}) {
  const { draw: id } = await params;
  const draw = await resolveDraw(id);
  if (!draw) notFound();
  const official = draw.official;
  const guideList = getGuidesForDraw(draw.id).filter(isPublishedGuide);
  const stories = getStoriesForDraw(draw.id);

  return (
    <Container className="pb-12 sm:pb-16">
      <Breadcrumbs
        items={[
          { href: "/", label: "หน้าแรก" },
          { href: "/archive", label: "ย้อนหลัง" },
          { label: draw.label },
        ]}
      />
      <header className="mt-8 max-w-3xl">
        <p className="text-xs tracking-[0.22em] text-gold uppercase">งวดสลากกินแบ่งรัฐบาล</p>
        <h1 className="mt-3 text-4xl font-semibold text-burgundy sm:text-5xl">{draw.label}</h1>
        <p className="mt-4 leading-8 text-charcoal/80">
          วันที่งวด {formatThaiDate(draw.date)} ·{" "}
          {official ? "มีประกาศทางการ" : "ไม่มีประกาศของวันนี้ใน API"}
        </p>
      </header>

      <section className="mt-8">
        <h2 className="text-2xl font-semibold text-burgundy">ผลรางวัล</h2>
        {official ? (
          <div className="mt-4">
            <DrawResult prizes={official.prizes} />
            {official.pdfUrl ? (
              <a className="mt-4 inline-block text-sm text-ruby underline underline-offset-4" href={official.pdfUrl}>
                ไฟล์ประกาศ
              </a>
            ) : null}
          </div>
        ) : (
          <p className="mt-4 border border-gold/50 px-4 py-6 leading-7 text-charcoal/75">
            วันที่นี้ไม่มีผลจากสำนักงานสลากกินแบ่งรัฐบาล
          </p>
        )}
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-burgundy">แนวทางเลขของงวดนี้</h2>
        {guideList.length === 0 ? (
          <p className="mt-4 text-charcoal/75">ยังไม่มีแนวทางเลขที่ผูกกับงวดนี้</p>
        ) : (
          <ul className="mt-4 grid gap-4">
            {guideList.map((guide) => (
              <li key={guide.slug}>
                <GuideReviewCard guide={guide} draw={official} drawLabel={draw.label} />
              </li>
            ))}
          </ul>
        )}
      </section>

      {stories.length > 0 ? (
        <section className="mt-12">
          <h2 className="text-2xl font-semibold text-burgundy">ข่าวและบทความของงวดนี้</h2>
          <ul className="mt-4 grid gap-3">
            {stories.map((story) => (
              <li key={story.href}>
                <Link href={story.href} className="text-lg hover:text-ruby">
                  {story.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <div className="mt-10">
        <AdSlot slot="archive-draw" size="inline" />
      </div>
    </Container>
  );
}
