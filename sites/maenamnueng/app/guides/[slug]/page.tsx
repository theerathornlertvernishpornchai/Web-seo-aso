import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { GuideCardSkeleton } from "@/components/fetch-loading";
import { AdSlot, Container } from "@/components/ui";
import { Breadcrumbs, JsonLd } from "@/components/editorial";
import { GuideReviewCard } from "@/components/guide-review-card";
import { getDraw, getGuide, guides, isPublishedGuide } from "@/lib/content";
import { parseDrawId } from "@/lib/draws";
import { formatThaiDate } from "@/lib/format";
import { getLotteryByDate } from "@/lib/lottery";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl, site } from "@/lib/site";

async function GuideOfficialReview({ slug, drawLabel }: { slug: string; drawLabel: string }) {
  const guide = getGuide(slug);
  if (!guide) return null;
  const parsed = parseDrawId(guide.drawId);
  const official = parsed ? await getLotteryByDate(parsed.day, parsed.month, parsed.civilYear) : null;
  return <GuideReviewCard guide={guide} draw={official} drawLabel={drawLabel} />;
}

export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return {};
  return pageMetadata({
    title: guide.title,
    description: guide.summary,
    path: `/guides/${guide.slug}`,
    type: "article",
    publishedTime: guide.publishedAt,
    noIndex: !isPublishedGuide(guide),
  });
}

export default async function GuideDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();
  const draw = getDraw(guide.drawId);

  return (
    <Container className="pb-12 sm:pb-16">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: guide.title,
          description: guide.summary,
          datePublished: guide.publishedAt,
          inLanguage: "th",
          author: { "@type": "Person", name: site.name },
          mainEntityOfPage: absoluteUrl(`/guides/${guide.slug}`),
          citation: guide.sources.map((source) => source.title),
        }}
      />
      <Breadcrumbs
        items={[
          { href: "/", label: "หน้าแรก" },
          { href: "/guides", label: "แนวทางเลข" },
          { label: draw?.label ?? "รายการ" },
        ]}
      />
      <article className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_280px]">
        <div>
          <p className="text-xs tracking-[0.2em] text-gold uppercase">
            เผยแพร่ {formatThaiDate(guide.publishedAt)}
          </p>
          <h1 className="mt-3 text-4xl leading-tight font-semibold text-burgundy">{guide.title}</h1>
          <p className="mt-4 text-lg leading-8 text-charcoal/80">{guide.summary}</p>
          {guide.twoDigit.length > 0 || guide.threeDigit.length > 0 ? (
          <dl className="mt-6 grid gap-4 sm:grid-cols-2">
            {guide.twoDigit.length > 0 ? (
            <div className="bg-burgundy px-5 py-6 text-ivory">
              <dt className="text-xs tracking-[0.16em] text-gold uppercase">เลขท้าย 2 ตัว</dt>
              <dd className="mt-2 text-3xl tracking-[0.18em]">{guide.twoDigit.join("  ")}</dd>
            </div>
            ) : null}
            {guide.threeDigit.length > 0 ? (
            <div className="border border-burgundy px-5 py-6">
              <dt className="text-xs tracking-[0.16em] text-gold uppercase">เลข 3 ตัว</dt>
              <dd className="mt-2 text-3xl tracking-[0.12em] text-burgundy">
                {guide.threeDigit.join("  ")}
              </dd>
            </div>
            ) : null}
          </dl>
          ) : null}
          {isPublishedGuide(guide) ? (
            <div className="mt-6">
              <Suspense fallback={<GuideCardSkeleton label={draw?.label} />}>
                <GuideOfficialReview slug={guide.slug} drawLabel={draw?.label ?? guide.drawId} />
              </Suspense>
            </div>
          ) : null}
          <div className="mt-8 space-y-5 leading-8">
            {guide.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <section className="mt-10">
            <h2 className="text-xl font-semibold text-burgundy">แหล่งอ้างอิง</h2>
            <ul className="mt-4 grid gap-4">
              {guide.sources.map((source) => (
                <li key={source.title} className="border border-gold/50 p-4">
                  <p className="font-medium">{source.title}</p>
                  <p className="mt-1 text-sm text-charcoal/70">
                    {source.publisher} · {formatThaiDate(source.publishedAt)}
                  </p>
                  <p className="mt-2 text-sm leading-7 text-charcoal/80">{source.note}</p>
                  {source.url ? (
                    <a
                      href={source.url}
                      className="mt-2 inline-block text-sm text-ruby underline underline-offset-4"
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      เปิดแหล่งต้นทาง
                    </a>
                  ) : (
                    <p className="mt-2 text-sm text-burgundy">สถานะแหล่ง: รอผูก URL จริง</p>
                  )}
                </li>
              ))}
            </ul>
          </section>
        </div>
        <aside className="space-y-6">
          {draw ? (
            <div className="border border-gold/50 p-5">
              <p className="text-xs tracking-[0.16em] text-gold uppercase">งวดที่เกี่ยวข้อง</p>
              <p className="mt-2 text-xl font-medium text-burgundy">{draw.label}</p>
              <p className="mt-2 text-sm leading-7 text-charcoal/70">
                {draw?.status === "announced"
                  ? "งวดนี้มีผลประกาศแล้ว จึงเทียบแนวทางกับผลจริงได้"
                  : "ถ้ายังไม่มีผลประกาศ ช่องเทียบจะรอผลจากสำนักงานสลากกินแบ่งรัฐบาล"}
              </p>
              <Link
                href={`/archive/${draw.id}`}
                className="mt-4 inline-block text-sm text-ruby underline underline-offset-4"
              >
                เปิดหน้างวด
              </Link>
            </div>
          ) : null}
          <AdSlot slot="guide-sidebar" size="rectangle" />
        </aside>
      </article>
    </Container>
  );
}
