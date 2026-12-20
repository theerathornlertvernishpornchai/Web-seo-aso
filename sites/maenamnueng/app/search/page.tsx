import { Suspense } from "react";
import Link from "next/link";
import { Container } from "@/components/ui";
import { Breadcrumbs, PageIntro } from "@/components/editorial";
import { SearchIcon } from "@/components/icons";
import { searchContent } from "@/lib/search";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "ค้นหาข้อมูล",
  description: "ค้นหาสีมงคล วันพระ สถานที่ บทสวด ข่าว บทความ และผลสลากบนเว็บแม่น้ำหนึ่ง",
  path: "/search",
  noIndex: true,
});

function queryFromParams(value: string | string[] | undefined) {
  if (typeof value === "string") return value;
  if (Array.isArray(value)) return value[0] ?? "";
  return "";
}

async function SearchResults({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[] }>;
}) {
  const params = await searchParams;
  const query = queryFromParams(params.q).slice(0, 80);
  const hits = query ? await searchContent(query) : [];

  return (
    <div className="mt-8">
      <form key={query} action="/search" className="flex flex-col gap-3 sm:flex-row">
        <label className="sr-only" htmlFor="search-q">
          คำค้น
        </label>
        <input
          id="search-q"
          name="q"
          type="search"
          defaultValue={query}
          placeholder="เช่น วันพระ, คำชะโนด, สีมงคล"
          className="h-12 flex-1 border border-gold/70 bg-white px-4 text-base"
        />
        <button type="submit" className="inline-flex h-12 items-center justify-center gap-2 bg-ruby px-6 text-sm font-medium text-ivory">
          <SearchIcon />
          ค้นหา
        </button>
      </form>
      {query ? (
        <p className="mt-6 text-sm text-charcoal/70">
          พบ {hits.length} รายการสำหรับ “{query}”
        </p>
      ) : (
        <p className="mt-6 text-sm leading-7 text-charcoal/70">
          ค้นได้จากสีมงคล วันพระ สถานที่ บทสวด ข่าว บทความ แนวทางเลข และคำถามที่พบบ่อย
        </p>
      )}
      <ul className="mt-4 divide-y divide-gold/40 border-y border-gold/40">
        {hits.map((hit) => (
          <li key={`${hit.href}-${hit.title}`} className="py-5">
            <p className="text-xs tracking-[0.16em] text-gold uppercase">{hit.kind}</p>
            <h2 className="mt-1 text-xl font-medium">
              <Link href={hit.href} className="hover:text-ruby">
                {hit.title}
              </Link>
            </h2>
            <p className="mt-2 line-clamp-3 text-sm leading-7 text-charcoal/75">{hit.excerpt}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[] }>;
}) {
  return (
    <Container className="pb-12 sm:pb-16">
      <Breadcrumbs items={[{ href: "/", label: "หน้าแรก" }, { label: "ค้นหา" }]} />
      <div className="mt-8">
        <PageIntro
          eyebrow="ค้นหา"
          title="ค้นหาข้อมูล"
          lede="ค้นข้ามเครื่องมือมงคล ข่าว บทความ แนวทางเลข ผลย้อนหลัง และคำถามที่พบบ่อย"
        />
      </div>
      <Suspense
        fallback={
          <p className="mt-8 text-sm text-charcoal/70">กำลังเตรียมช่องค้นหา</p>
        }
      >
        <SearchResults searchParams={searchParams} />
      </Suspense>
    </Container>
  );
}
