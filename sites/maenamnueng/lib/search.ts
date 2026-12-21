import { articles, draws, faqs, guides, isPublishedGuide, news } from "./content";
import { drawIdFromIsoDate } from "./draws";
import { getArticleFeedStories } from "./feed";
import { getSiteNewsStories } from "./lottery-news";
import { getRecentDraws } from "./lottery";
import { dreams } from "./dreams";
import { prayers, sacredPlaces, sacredSymbols } from "./mongkol";
import { wallpapers } from "./wallpapers";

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
    title: "ประวัติแม่น้ำหนึ่ง วรัญญภัทร์ คือใคร ชื่อจริง อายุ และเส้นทางชีวิต",
    excerpt:
      "ประวัติแม่น้ำหนึ่ง ชื่อเดิม วันเกิด อายุ ธุรกิจ ความเชื่อ ผลงานเพลง และแหล่งอ้างอิง",
  },
  {
    href: "/gallery",
    kind: "คลังภาพ",
    title: "คลังภาพ",
    excerpt: "ภาพถ่ายจากคลังเว็บและภาพประกอบที่ได้รับสิทธิ์เผยแพร่",
  },
  {
    href: "/results",
    kind: "ผลสลาก",
    title: "ผลสลากกินแบ่งรัฐบาล",
    excerpt:
      "รางวัลที่ 1 เลขหน้า 3 ตัว เลขท้าย 3 ตัว เลขท้าย 2 ตัว และลิงก์ประกาศทางการ",
  },
  {
    href: "/articles/government-lottery-guide",
    kind: "บทความ",
    title: "รู้จักสลากกินแบ่งรัฐบาล ประเภทสลาก วิธีตรวจผลรางวัล และข้อมูลที่ควรรู้",
    excerpt:
      "ประเภทสลาก 6 หลักและ N3 โครงสร้างรางวัล วิธีตรวจผลจากสำนักงานสลากกินแบ่งรัฐบาล และการรับเงินรางวัล",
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
  {
    href: "/editorial",
    kind: "กองบรรณาธิการ",
    title: "กองบรรณาธิการและหลักการตรวจแหล่ง",
    excerpt: "หลักการแยกข่าว แนวทางเลข และผลรางวัล รวมถึงเกณฑ์ขึ้นคลังแนวทางเลข",
  },
  {
    href: "/contact",
    kind: "ติดต่อ",
    title: "ติดต่อและช่องทางที่ตรวจสอบได้",
    excerpt: "ขอบเขตเว็บ แหล่งผลสลาก และหน้าที่ใช้อ้างประวัติสาธารณะ",
  },
  {
    href: "/privacy",
    kind: "ความเป็นส่วนตัว",
    title: "นโยบายความเป็นส่วนตัว",
    excerpt: "การใช้ข้อมูลจากการเปิดหน้า การค้นหา และการตรวจเลข",
  },
  {
    href: "/terms",
    kind: "ข้อกำหนด",
    title: "ข้อกำหนดการใช้งาน",
    excerpt: "ขอบเขตคลังข้อมูล สิ่งที่เว็บไม่ทำ และข้อจำกัดเรื่องผลรางวัล",
  },
  {
    href: "/site-map",
    kind: "แผนผังเว็บ",
    title: "แผนผังเว็บ",
    excerpt: "รายการหน้าหลัก ข่าว แนวทางเลข งวดย้อนหลัง และบทความ",
  },
  {
    href: "/credits",
    kind: "ที่มาของภาพ",
    title: "ที่มาของภาพประกอบ",
    excerpt: "ภาพถ่ายจากคลังเว็บ ภาพประกอบต้นฉบับ และข้อจำกัดเรื่องภาพข่าว",
  },
  {
    href: "/auspicious-colors",
    kind: "สีมงคล",
    title: "สีมงคลประจำวัน สีวันเกิด และสีกาลกิณี",
    excerpt: "สีประจำวันทั้งสัปดาห์ สีวันเกิด พุธกลางคืน สีเดช ศรี กาลกิณี และวิธีใช้สีตามวัฒนธรรมไทย",
  },
  {
    href: "/auspicious-calendar",
    kind: "ปฏิทิน",
    title: "ปฏิทินมงคลและวันพระ",
    excerpt: "วันพระ วันสำคัญทางศาสนา วันหวยออก และผลสลากของแต่ละงวด",
  },
  {
    href: "/sacred-places",
    kind: "พิกัดสายมู",
    title: "สถานที่ทำบุญและขอพร",
    excerpt: "วัดสมานรัตนาราม คำชะโนด วัดพระแก้ว วัดอรุณ วัดโพธิ์ วัดโสธร ดอยสุเทพ พระธาตุพนม และวัดร่องขุ่น",
  },
  {
    href: "/prayers",
    kind: "บทสวด",
    title: "บทสวดมนต์และความหมาย",
    excerpt: "บทตั้งนะโม บทแผ่เมตตา และข้อความตั้งใจก่อนนอน",
  },
  {
    href: "/sacred-symbols",
    kind: "สิ่งมงคล",
    title: "สารานุกรมสิ่งมงคล",
    excerpt: "พญานาค พระพิฆเนศ ท้าวเวสสุวรรณ พระพรหม ดอกบัว และพระเครื่อง",
  },
  {
    href: "/horoscope",
    kind: "ข้อคิด",
    title: "ดวงและข้อคิดประจำวัน",
    excerpt: "ข้อคิดตามวันเกิดและหัวข้อ งาน การเงิน ความสัมพันธ์ และกำลังใจ",
  },
  {
    href: "/daily-tarot",
    kind: "ไพ่",
    title: "ไพ่ประจำวันเพื่อทบทวนตัวเอง",
    excerpt: "เปิดไพ่ประจำวันเพื่ออ่านข้อคิด ไม่ใช่การทำนายอนาคต",
  },
  {
    href: "/dreams",
    kind: "ทำนายฝัน",
    title: "ทำนายฝันตามความเชื่อ",
    excerpt: "ความหมายฝันตามความเชื่อส่วนบุคคล ไม่ใช่การทำนายผลสลาก",
  },
  {
    href: "/lottery-stats",
    kind: "สถิติหวย",
    title: "สถิติหวยจากผลย้อนหลัง",
    excerpt: "ความถี่เลขท้าย 2 ตัวจากประกาศสำนักงานสลากกินแบ่งรัฐบาล",
  },
  {
    href: "/wallpapers",
    kind: "วอลเปเปอร์",
    title: "วอลเปเปอร์มงคลฟรี วอลเปเปอร์สายมูและภาพพื้นหลังมงคล",
    excerpt: "วอลเปเปอร์พญานาค พระพิฆเนศ ดอกบัว และภาพมงคลติดมือถือ",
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
    ...guides.filter(isPublishedGuide).map((item) => ({
      href: `/guides/${item.slug}`,
      kind: "แนวทางเลข",
      title: item.title,
      excerpt: `${item.summary} เลขท้าย 2 ตัว ${item.twoDigit.join(" ")} เลข 3 ตัว ${item.threeDigit.join(" ")}`,
    })),
    ...draws.map((item) => ({
      href: `/archive/${item.id}`,
      kind: "งวด",
      title: `งวด ${item.label}`,
      excerpt: `ข้อมูลย้อนหลัง ${item.label} ผลรางวัลอยู่ที่หน้าผลสลาก`,
    })),
    ...sacredPlaces.map((item) => ({
      href: `/sacred-places#${item.slug}`,
      kind: "พิกัดสายมู",
      title: item.name,
      excerpt: `${item.province} ${item.category} ${item.summary}`,
    })),
    ...prayers.map((item) => ({
      href: `/prayers#${item.id}`,
      kind: "บทสวด",
      title: item.title,
      excerpt: `${item.category} ${item.meaning}`,
    })),
    ...sacredSymbols.map((item) => ({
      href: `/sacred-symbols#${item.slug}`,
      kind: "สิ่งมงคล",
      title: item.title,
      excerpt: item.summary,
    })),
    ...wallpapers.map((item) => ({
      href: `/wallpapers/${item.slug}`,
      kind: "วอลเปเปอร์",
      title: item.title,
      excerpt: `${item.category} ${item.summary} ${item.alt}`,
    })),
    ...dreams.map((item) => ({
      href: `/dreams/${item.slug}`,
      kind: "ทำนายฝัน",
      title: item.title,
      excerpt: `${item.summary} ${item.meaning} เลข 2 ตัว ${item.luckyTwo.join(" ")} เลข 3 ตัว ${item.luckyThree.join(" ")}`,
    })),
  ];
}

export async function searchContent(rawQuery: string) {
  const query = rawQuery.trim().toLowerCase();
  if (query.length < 1) return [];

  const recent = await getRecentDraws(12);
  const newsHits = (await getSiteNewsStories()).map((item) => ({
    href: `/news/${item.slug}`,
    kind: "ข่าวสาร",
    title: item.title,
    excerpt: `${item.kicker} ${item.summary}`,
  }));
  const articleHits = (await getArticleFeedStories()).map((item) => ({
    href: `/articles/${item.slug}`,
    kind: "บทความ",
    title: item.title,
    excerpt: `${item.kicker} ${item.summary}`,
  }));
  const liveDrawHits = recent.map((draw) => ({
    href: `/archive/${drawIdFromIsoDate(draw.date)}`,
    kind: "งวด",
    title: `งวด ${draw.label}`,
    excerpt: `ผลสลากกินแบ่งรัฐบาล ${draw.label} รางวัลที่ 1 ${draw.prizes.first}`,
  }));
  const liveHrefs = new Set(liveDrawHits.map((hit) => hit.href));
  const index = buildIndex().filter((hit) => {
    if (hit.kind === "ข่าวสาร") return false;
    if (hit.kind === "งวด" && liveHrefs.has(hit.href)) return false;
    return true;
  });

  return [...index, ...newsHits, ...articleHits, ...liveDrawHits].filter((hit) => {
    const haystack = `${hit.title} ${hit.excerpt} ${hit.kind}`.toLowerCase();
    return haystack.includes(query);
  });
}
