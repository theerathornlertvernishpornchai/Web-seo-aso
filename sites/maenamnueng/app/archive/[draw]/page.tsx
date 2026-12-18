import Link from "next/link";
import { notFound } from "next/navigation";
import { AdSlot, Container } from "@/components/ui";
import { DrawResult } from "@/components/draw-result";
import { Breadcrumbs } from "@/components/editorial";
import { draws, getDraw, getGuidesForDraw, getStoriesForDraw } from "@/lib/content";
import { formatThaiDate } from "@/lib/format";
import { getLotteryByDate } from "@/lib/lottery";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return draws.map((draw) => ({ draw: draw.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ draw: string }>;
}) {
  const { draw: id } = await params;
  const draw = getDraw(id);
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
  const draw = getDraw(id);
  if (!draw) notFound();
  const parts = /^(\d{4})-(\d{2})-(\d{2})$/.exec(draw.id);
  const official = parts
    ? await getLotteryByDate(parts[3], parts[2], String(Number(parts[1]) - 543))
    : null;
  const guideList = getGuidesForDraw(draw.id);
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
            วันที่นี้ไม่มีผลจากสำนักงานสลากกินแบ่งรัฐบาล งวดกลางเดือนธันวาคม 2569 เลื่อนไปประกาศวันที่ 17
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
              <li key={guide.slug} className="border border-gold/50 p-5">
                <time className="text-sm text-charcoal/60" dateTime={guide.publishedAt}>
                  เผยแพร่ {formatThaiDate(guide.publishedAt)}
                </time>
                <h3 className="mt-2 text-xl font-medium">
                  <Link href={`/guides/${guide.slug}`} className="hover:text-ruby">
                    {guide.title}
                  </Link>
                </h3>
                <p className="mt-2 text-sm leading-7 text-charcoal/75">{guide.summary}</p>
                <p className="mt-3 text-sm tracking-[0.12em] text-burgundy">
                  2 ตัว {guide.twoDigit.join(" ")} · 3 ตัว {guide.threeDigit.join(" ")}
                </p>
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
