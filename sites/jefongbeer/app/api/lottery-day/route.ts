import { getLotteryByDate } from "@/lib/lottery";

export async function GET(request: Request) {
  const date = new URL(request.url).searchParams.get("date") ?? "";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return Response.json({ draw: null }, { status: 400 });
  }
  const [year, month, day] = date.split("-");
  const draw = await getLotteryByDate(day, month, year);
  if (!draw || draw.date !== date) return Response.json({ draw: null });
  return Response.json({
    draw: {
      date: draw.date,
      label: draw.label,
      first: draw.prizes.first,
      back2: draw.prizes.back2,
      back3: draw.prizes.back3,
    },
  });
}
