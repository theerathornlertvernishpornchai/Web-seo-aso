import type { Guide } from "@/lib/content";
import type { LotteryDraw } from "@/lib/lottery";

export type GuideReview = {
  lastTwoOfFirst: string;
  back2: string;
  twoHits: string[];
  threeHits: string[];
  fourHits: string[];
  upperHits: string[];
  lowerHits: string[];
  matched: boolean;
};

function hits(candidates: string[] | undefined, targets: string[]) {
  return (candidates ?? []).filter((value) => targets.includes(value));
}

export function reviewGuide(
  guide: Pick<Guide, "twoDigit" | "threeDigit" | "fourDigit" | "upperTwo" | "lowerTwo">,
  draw: LotteryDraw,
): GuideReview {
  const lastTwoOfFirst = draw.prizes.first.slice(-2);
  const back2 = draw.prizes.back2;
  const threeTargets = [...draw.prizes.front3, ...draw.prizes.back3].filter((value) => value && value !== "—");
  const twoHits = hits(guide.twoDigit, [lastTwoOfFirst, back2]);
  const threeHits = hits(guide.threeDigit, threeTargets);
  const fourHits = hits(guide.fourDigit, [draw.prizes.first, draw.prizes.first.slice(-4)]);
  const upperHits = hits(guide.upperTwo, [lastTwoOfFirst]);
  const lowerHits = hits(guide.lowerTwo, [back2]);

  return {
    lastTwoOfFirst,
    back2,
    twoHits,
    threeHits,
    fourHits,
    upperHits,
    lowerHits,
    matched: twoHits.length + threeHits.length + fourHits.length > 0,
  };
}

export function reviewLabel(review: GuideReview) {
  if (!review.matched) return "ไม่ตรงกับผลที่ออก";
  const parts = [
    review.twoHits.length > 0 ? `เลข 2 ตัว ${review.twoHits.join(" ")}` : "",
    review.threeHits.length > 0 ? `เลข 3 ตัว ${review.threeHits.join(" ")}` : "",
    review.fourHits.length > 0 ? `เลข 4 ตัว ${review.fourHits.join(" ")}` : "",
  ].filter(Boolean);
  return `ตรง ${parts.join(" · ")}`;
}
