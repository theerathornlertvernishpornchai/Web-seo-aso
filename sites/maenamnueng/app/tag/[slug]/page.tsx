import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs, JsonLd } from "@/components/editorial";
import { NewsCard } from "@/components/news-card";
import { Container } from "@/components/ui";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";
import { getItemsForTag, getTagRecords } from "@/lib/tags";

const PAGE_SIZE = 12;

export async function generateStaticParams() {
  const tags = await getTagRecords();
  return tags.map((tag) => ({ slug: tag.slug }));
}

export async function generateMetadata({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ page?: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const query = await searchParams;
  const tags = await getTagRecords();
  const tag = tags.find((item) => item.slug === decodeURIComponent(slug));
  if (!tag) return {};
  const page = Math.max(1, Number(query.page) || 1);
  return pageMetadata({
    title: page > 1 ? `${tag.name} หน้า ${page}` : `บทความแท็ก ${tag.name}`,
    description: `รวมข่าว บทความ และเนื้อหาที่เกี่ยวข้องกับ ${tag.name} จากคลังแม่น้ำหนึ่ง`,
    path: page > 1 ? `/tag/${tag.slug}?page=${page}` : `/tag/${tag.slug}`,
    noIndex: !tag.indexable,
  });
}

export default async function TagPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ page?: string }>;
}) {
  const { slug } = await params;
  const query = await searchParams;
  const decoded = decodeURIComponent(slug);
  const tags = await getTagRecords();
  const tag = tags.find((item) => item.slug === decoded);
  if (!tag) notFound();
  const items = await getItemsForTag(decoded);
  const page = Math.max(1, Number(query.page) || 1);
  const pages = Math.max(1, Math.ceil(items.length / PAGE_SIZE));
  const visible = items.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const related = tags.filter((item) => item.slug !== tag.slug).slice(0, 8);

  return (
    <Container className="pb-12 sm:pb-16">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: `แท็ก ${tag.name}`,
          url: absoluteUrl(`/tag/${tag.slug}`),
          inLanguage: "th-TH",
        }}
      />
      <Breadcrumbs
        items={[
          { href: "/", label: "หน้าแรก" },
          { href: "/news", label: "ข่าวสาร" },
          { label: tag.name },
        ]}
      />
      <h1 className="mt-8 text-4xl font-semibold text-burgundy">#{tag.name}</h1>
      <p className="mt-3 max-w-3xl leading-8 text-charcoal/75">
        รวมเนื้อหาที่มีแท็กนี้ {tag.count} รายการ ความเชื่อในบางบทความเป็นความเชื่อส่วนบุคคล และผลสลากยึดประกาศทางการ
      </p>
      {visible.length === 0 ? (
        <p className="mt-8">ยังไม่มีเนื้อหาในแท็กนี้</p>
      ) : (
        <ul className="news-grid mt-8">
          {visible.map((item) => (
            <li key={item.href}>
              <NewsCard
                href={item.href}
                title={item.title}
                summary={item.summary}
                kicker={item.kind}
                publishedAt={item.publishedAt}
                image={item.image}
              />
            </li>
          ))}
        </ul>
      )}
      {pages > 1 ? (
        <nav className="mt-8 flex gap-4 text-sm" aria-label="หน้าแท็ก">
          {page > 1 ? (
            <Link href={page === 2 ? `/tag/${tag.slug}` : `/tag/${tag.slug}?page=${page - 1}`}>หน้าก่อน</Link>
          ) : null}
          <span>
            หน้า {page} จาก {pages}
          </span>
          {page < pages ? <Link href={`/tag/${tag.slug}?page=${page + 1}`}>หน้าถัดไป</Link> : null}
        </nav>
      ) : null}
      {related.length > 0 ? (
        <section className="mt-10">
          <h2 className="text-xl font-semibold text-burgundy">แท็กที่เกี่ยวข้อง</h2>
          <ul className="tag-list mt-4">
            {related.map((item) => (
              <li key={item.slug}>
                <Link href={item.href}>#{item.name}</Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </Container>
  );
}
