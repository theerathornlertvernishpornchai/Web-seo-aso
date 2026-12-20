import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs, JsonLd } from "@/components/editorial";
import { ShareBar } from "@/components/share-bar";
import { TagList } from "@/components/tag-list";
import { Container } from "@/components/ui";
import { dreamNotice, dreams, getDream } from "@/lib/dreams";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";
import { getRelatedItems } from "@/lib/tags";

export function generateStaticParams() {
  return dreams.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = getDream(slug);
  if (!item) return {};
  return pageMetadata({
    title: item.title,
    description: `${item.summary} แนวทางตัวเลขตามความเชื่อ เลข 2 ตัว ${item.luckyTwo.join(" ")} ${dreamNotice}`,
    path: `/dreams/${item.slug}`,
    type: "article",
  });
}

export default async function DreamDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = getDream(slug);
  if (!item) notFound();
  const related = await getRelatedItems(`/dreams/${item.slug}`, "ทำนายฝัน", item.tags);

  return (
    <Container className="pb-12 sm:pb-16">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: item.title,
          description: item.summary,
          inLanguage: "th",
          mainEntityOfPage: absoluteUrl(`/dreams/${item.slug}`),
        }}
      />
      <Breadcrumbs
        items={[
          { href: "/", label: "หน้าแรก" },
          { href: "/dreams", label: "ทำนายฝัน" },
          { label: item.title },
        ]}
      />
      <article className="mx-auto mt-8 max-w-3xl">
        <h1 className="text-4xl font-semibold text-burgundy">{item.title}</h1>
        <p className="mt-4 text-lg leading-8">{item.meaning}</p>
        <div className="mt-4">
          <ShareBar
            title={item.title}
            text={item.meaning}
            url={absoluteUrl(`/dreams/${item.slug}`)}
            bookmarkId={`dream:${item.slug}`}
            speakText={`${item.title}\n${item.meaning}\n${item.body.join("\n")}\nเลข 2 ตัว ${item.luckyTwo.join(" ")}\nเลข 3 ตัว ${item.luckyThree.join(" ")}`}
          />
        </div>
        {item.image ? (
          <Image
            src={item.image.src}
            alt={item.image.alt}
            width={item.image.width}
            height={item.image.height}
            sizes="(min-width: 768px) 720px, 100vw"
            className="mt-6 h-auto w-full"
            preload
          />
        ) : null}
        <div className="mt-6 space-y-4 leading-8">
          {item.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <section className="dream-number-box">
          <h2>แนวทางตัวเลขตามความเชื่อ</h2>
          <p>เลข 2 ตัว {item.luckyTwo.join("  ")}</p>
          <p>เลข 3 ตัว {item.luckyThree.join("  ")}</p>
          <p>ตัวเลขชุดนี้เรียบเรียงจากความเชื่อพื้นบ้าน ใช้ประกอบการอ่านฝันได้ แต่ไม่รับประกันผลรางวัล</p>
        </section>
        <p className="v3-callout mt-8 leading-7">{dreamNotice}</p>
        <div className="mt-6">
          <TagList tags={item.tags} />
        </div>
        {related.length > 0 ? (
          <section className="mt-10">
            <h2 className="text-xl font-semibold text-burgundy">บทความที่เกี่ยวข้อง</h2>
            <ul className="mt-3 space-y-2">
              {related.map((entry) => (
                <li key={entry.href}>
                  <Link href={entry.href} className="text-ruby underline underline-offset-4">
                    {entry.title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </article>
    </Container>
  );
}
