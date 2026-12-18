import { getLotteryByDate } from "@/lib/lottery";

export async function GET(request: Request) {
  const date = new URL(request.url).searchParams.get("date") ?? "";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return Response.json({ draw: null }, { status: 400 });
  const draw = await getLotteryByDate(date.slice(8), date.slice(5, 7), date.slice(0, 4));
  if (!draw) return Response.json({ draw: null }, { status: 502 });
  return Response.json({
    draw: {
      date: draw.date,
      label: draw.label,
      first: draw.prizes.first,
      front3: draw.prizes.front3,
      back3: draw.prizes.back3,
      back2: draw.prizes.back2,
    },
  });
}
