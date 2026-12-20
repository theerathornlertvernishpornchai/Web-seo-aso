import { checkOfficialTickets } from "@/lib/lottery";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as { periodDate?: string; numbers?: string[] } | null;
  const results = await checkOfficialTickets(body?.periodDate ?? "", body?.numbers ?? []);
  if (!results) return Response.json({ error: "ดึงผลตรวจจากสำนักงานสลากไม่ได้" }, { status: 502 });
  return Response.json({ results });
}
