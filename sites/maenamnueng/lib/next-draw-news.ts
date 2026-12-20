import type { FeedStory } from "@/lib/feed";

export const nextDrawNewsPath = "/news/next-draw-2-january-2570";
export const nextDrawNewsSlug = "next-draw-2-january-2570";

export const nextDrawNewsTitle = "หวยงวดถัดไปออกวันไหน 30 ธันวาคม 2569 มีหวยออกไหม";
export const nextDrawNewsSeoTitle = "หวยงวดถัดไปออกวันไหน 30 ธันวาคม 2569 มีหวยออกไหม";
export const nextDrawNewsDescription =
  "วันที่ 30 ธันวาคม 2569 ไม่มีหวยออก งวดถัดไปของสลากกินแบ่งรัฐบาลคือวันเสาร์ที่ 2 มกราคม 2570 ตามรายการของสำนักงานสลากกินแบ่งรัฐบาล";

export const nextDrawNewsPublishedAt = "2026-12-20";
export const nextDrawNewsUpdatedAt = "2026-12-20";

export const nextDrawNewsCover = {
  url: "/news/seo/01-next-lottery-draw-january-2570.webp",
  width: 1200,
  height: 675,
  alt: "สลากกินแบ่งรัฐบาลกับปฏิทินช่วงปีใหม่ประกอบข่าววันหวยออกงวดถัดไป",
};

export const nextDrawNewsInner = {
  url: "/news/seo/12-new-year-celebration-extra.webp",
  width: 1200,
  height: 675,
  alt: "ภาพจำลองบรรยากาศพลุปีใหม่ริมแม่น้ำและปฏิทิน",
};

export const nextDrawNewsFaqs = [
  {
    question: "หวยงวดถัดไปออกวันไหน",
    answer: "งวดถัดไปออกวันที่ 2 มกราคม 2570 ตามรายการงวดปี 2027 ของสำนักงานสลากกินแบ่งรัฐบาล",
  },
  {
    question: "วันที่ 30 ธันวาคม 2569 มีหวยออกหรือไม่",
    answer:
      "ไม่มี รายการงวดปี 2026 จบที่ 17 ธันวาคม 2569 และรายการปี 2027 เริ่มที่ 2 มกราคม 2570 จึงไม่ควรยึดปฏิทินเก่าที่ระบุวันที่ 30 ธันวาคม หรือ 1 มกราคม",
  },
  {
    question: "งวด 17 ธันวาคม 2569 ออกผลแล้วหรือยัง",
    answer: "ออกผลแล้ว รางวัลที่ 1 คือ 605203 และเลขท้าย 2 ตัวคือ 01 ตามประกาศของสำนักงานสลากกินแบ่งรัฐบาล",
  },
  {
    question: "งวด 17 มกราคม 2570 ยืนยันแล้วหรือยัง",
    answer:
      "รายการงวดปี 2027 ที่ดึงได้เมื่อวันที่ 20 ธันวาคม 2569 ยังมีเฉพาะวันที่ 2 มกราคม จึงต้องรอรายการเพิ่มจากสำนักงานสลากกินแบ่งรัฐบาล",
  },
] as const;

export const nextDrawNewsSources = [
  {
    name: "รายการงวดปี 2027 ของสำนักงานสลากกินแบ่งรัฐบาล",
    url: "https://www.glo.or.th/",
    note: "ระบบรายการงวดระบุวันที่ 2 มกราคม 2027 ซึ่งตรงกับ 2 มกราคม 2570",
  },
  {
    name: "ผลสลากงวดล่าสุดของสำนักงานสลากกินแบ่งรัฐบาล",
    url: "https://www.glo.or.th/mission/reward-payment/check-reward",
    note: "งวดล่าสุดที่ประกาศผลแล้วคือ 17 ธันวาคม 2569",
  },
  {
    name: "บริการถามตอบ ภารกิจการออกรางวัล",
    url: "https://www.glo.or.th/service/faq/award",
    note: "หลักทั่วไปเรื่องวันออกรางวัล เวลาถ่ายทอด และกรณียกเว้น",
  },
  {
    name: "สำนักข่าวรายงานการเลื่อนงวดปีใหม่ 2570",
    url: "https://www.sanook.com/news/9909015/",
    note: "รายงานว่าสำนักงานสลากกินแบ่งรัฐบาลเลื่อนงวด 1 มกราคม 2570 เป็น 2 มกราคม 2570",
  },
] as const;

export const nextDrawNewsTags = ["หวยออกวันไหน", "ปฏิทินหวย", "หวยรัฐบาล", "ข่าวหวยล่าสุด"];

export function nextDrawNewsStory(): FeedStory {
  return {
    slug: nextDrawNewsSlug,
    publishedAt: nextDrawNewsPublishedAt,
    updatedAt: nextDrawNewsUpdatedAt,
    kicker: "ปฏิทินงวด",
    title: nextDrawNewsTitle,
    summary: nextDrawNewsDescription,
    body: [
      "วันที่ 30 ธันวาคม 2569 ไม่มีหวยออก งวดถัดไปคือ 2 มกราคม 2570",
      "รายการงวดปี 2027 จากระบบของสำนักงานสลากกินแบ่งรัฐบาลมีวันที่ 2 มกราคม 2027",
    ],
    images: [nextDrawNewsCover, nextDrawNewsInner],
    sources: nextDrawNewsSources.map((source) => ({ name: source.name, url: source.url })),
    tags: nextDrawNewsTags,
    author: "กองบรรณาธิการ",
    seoTitle: nextDrawNewsSeoTitle,
    metaDescription: nextDrawNewsDescription,
    status: "published",
  };
}
