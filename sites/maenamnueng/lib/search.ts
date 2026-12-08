import { articles, draws, faqs, guides, news } from "./content";
import { getFeedStories } from "./feed";
import { formatThaiDate } from "./format";

export type SearchHit = {
  href: string;
  kind: string;
  title: string;
  excerpt: string;
};

const pages: SearchHit[] = [
  {
    href: "/about",
    kind: "ประวัติ",
    title: "ประวัติและข้อมูลของแม่น้ำหนึ่ง",
    excerpt:
      "บทบาทสาธารณะ หลักการแยกข่าว แนวทางเลข และผลรางวัล รวมถึงวิธีตรวจแหล่งที่มา",
  },
  {
    href: "/results",
    kind: "ผลสลาก",
    title: "ผลสลากกินแบ่งรัฐบาล",
    excerpt:
      "รางวัลที่ 1 เลขหน้า 3 ตัว เลขท้าย 3 ตัว เลขท้าย 2 ตัว และลิงก์ประกาศทางการ",
  },
  {
    href: "/policy",
    kind: "นโยบาย",
    title: "นโยบายการเผยแพร่ข่าวและข้อมูล",
    excerpt:
      "แหล่งอ้างอิง การแก้ไข โฆษณา และความรับผิดชอบต่อตัวเลขที่เผยแพร่",
  },
  {
    href: "/faq",
    kind: "คำถาม",
    title: "คำถามที่พบบ่อย",
    excerpt: faqs.map((item) => `${item.question} ${item.answer}`).join(" "),
  },
];

function buildIndex(): SearchHit[] {
  return [
    ...pages,
    ...news.map((item) => ({
      href: `/news/${item.slug}`,
      kind: "ข่าวสาร",
      title: item.title,
      excerpt: `${item.kicker} ${item.summary}`,
    })),
    ...articles.map((item) => ({
      href: `/articles/${item.slug}`,
      kind: "บทความ",
      title: item.title,
      excerpt: `${item.kicker} ${item.summary}`,
    })),
    ...guides.map((item) => ({
      href: `/guides/${item.slug}`,
      kind: "แนวทางเลข",
      title: item.title,
      excerpt: `${item.summary} เลขท้าย 2 ตัว ${item.twoDigit.join(" ")} เลข 3 ตัว ${item.threeDigit.join(" ")}`,
    })),
    ...draws.map((item) => ({
      href: `/archive/${item.id}`,
      kind: "งวด",
      title: `งวด ${item.label}`,
      excerpt: `ข้อมูลย้อนหลัง ${formatThaiDate(item.date)} ${item.prizes ? `รางวัลที่ 1 ${item.prizes.first} เลขท้าย 2 ตัว ${item.prizes.back2}` : "รอประกาศผล"}`,
    })),
  ];
}

export async function searchContent(rawQuery: string) {
  const query = rawQuery.trim().toLowerCase();
  if (query.length < 1) return [];

  const feed = await getFeedStories().catch(() => []);
  const newsHits =
    feed.length > 0
      ? feed.map((item) => ({
          href: `/news/${item.slug}`,
          kind: "ข่าวสาร",
          title: item.title,
          excerpt: `${item.kicker} ${item.summary}`,
        }))
      : [];
  const index = buildIndex().filter((hit) => feed.length === 0 || hit.kind !== "ข่าวสาร");

  return [...index, ...newsHits].filter((hit) => {
    const haystack = `${hit.title} ${hit.excerpt} ${hit.kind}`.toLowerCase();
    return haystack.includes(query);
  });
}
