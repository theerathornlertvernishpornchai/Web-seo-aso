import { getRecentDraws, type LotteryDraw } from "@/lib/lottery";

export type NumberStat = {
  number: string;
  count: number;
};

function rankCounts(values: string[]) {
  const counts = new Map<string, number>();
  for (const value of values) {
    counts.set(value, (counts.get(value) ?? 0) + 1);
  }
  return [...counts.entries()]
    .map(([number, count]) => ({ number, count }))
    .sort((left, right) => right.count - left.count || left.number.localeCompare(right.number));
}

function collect(draws: LotteryDraw[], pick: (draw: LotteryDraw) => string[]) {
  return rankCounts(draws.flatMap(pick).filter((value) => /^\d+$/.test(value)));
}

export async function getBackTwoStats(limit = 24) {
  const draws = await getRecentDraws(limit);
  return {
    draws,
    ranked: collect(draws, (draw) => [draw.prizes.back2]),
  };
}

export async function getLotteryStats(limit = 24) {
  const draws = await getRecentDraws(limit);
  const back2 = collect(draws, (draw) => [draw.prizes.back2]);
  const threeDigit = collect(draws, (draw) => [...draw.prizes.front3, ...draw.prizes.back3]);
  const firstLastTwo = collect(draws, (draw) => [draw.prizes.first.slice(-2)]);
  const digits = collect(
    draws,
    (draw) => draw.prizes.back2.split("").concat(draw.prizes.first.slice(-2).split("")),
  );

  return { draws, back2, threeDigit, firstLastTwo, digits };
}

export function latestBackTwo(draws: LotteryDraw[]) {
  return draws[0]?.prizes.back2 ?? "";
}
