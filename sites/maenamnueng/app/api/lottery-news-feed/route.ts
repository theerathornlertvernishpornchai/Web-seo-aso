import { feedUpcomingLotteryNews, getUpcomingLotteryNewsTarget } from "@/lib/lottery-news-feed";

export async function GET() {
  const target = await getUpcomingLotteryNewsTarget();
  return Response.json({ target });
}

export async function POST() {
  const result = await feedUpcomingLotteryNews();
  return Response.json(result, { status: result.ok ? 200 : 404 });
}
