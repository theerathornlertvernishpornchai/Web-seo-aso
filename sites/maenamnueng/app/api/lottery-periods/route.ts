import { getDrawPeriods } from "@/lib/lottery";

export async function GET(request: Request) {
  const year = new URL(request.url).searchParams.get("year") ?? "";
  const periods = await getDrawPeriods(year);
  return Response.json({ periods });
}
