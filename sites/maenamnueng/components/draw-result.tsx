import type { Prizes } from "@/lib/content";

function Cell({ label, value }: { label: string; value: string }) {
  return (
    <div className="border border-gold/40 bg-ivory px-4 py-4">
      <p className="text-xs tracking-[0.16em] text-gold uppercase">{label}</p>
      <p className="mt-2 text-2xl font-semibold tracking-[0.18em] text-burgundy sm:text-3xl">
        {value}
      </p>
    </div>
  );
}

export function DrawResult({
  prizes,
  compact = false,
}: {
  prizes: Prizes;
  compact?: boolean;
}) {
  return (
    <div className="grid gap-3">
      <div className="prize-stage border border-burgundy px-5 py-6 text-ivory">
        <p className="text-xs tracking-[0.2em] text-gold uppercase">รางวัลที่ 1</p>
        <p className="mt-2 text-4xl font-semibold tracking-[0.22em] sm:text-5xl">
          {prizes.first}
        </p>
      </div>
      <div className={`grid gap-3 ${compact ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-4"}`}>
        <Cell label="เลขหน้า 3 ตัว" value={prizes.front3.join(" · ")} />
        <Cell label="เลขท้าย 3 ตัว" value={prizes.back3.join(" · ")} />
        <Cell label="เลขท้าย 2 ตัว" value={prizes.back2} />
        <Cell label="ข้างเคียงรางวัลที่ 1" value={prizes.adjacent.join(" · ")} />
      </div>
    </div>
  );
}
