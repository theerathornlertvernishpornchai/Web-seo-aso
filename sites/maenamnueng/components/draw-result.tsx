import type { Prizes } from "@/lib/content";

function Cell({ label, values }: { label: string; values: string[] }) {
  return (
    <div className="flex h-full min-h-40 flex-col items-center justify-center border border-gold/40 bg-white px-3 py-5 text-center">
      <p className="text-xs text-gold">{label}</p>
      <div className="mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
        {values.map((value, index) => (
          <span key={`${value}-${index}`} className="inline-flex items-center gap-3">
            {index > 0 ? (
              <span className="text-lg font-normal text-gold" aria-hidden>
                ·
              </span>
            ) : null}
            <span className="text-2xl font-semibold text-burgundy tabular-nums sm:text-[1.7rem]">
              {value}
            </span>
          </span>
        ))}
      </div>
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
      <div className="prize-stage flex flex-col items-center justify-center border border-burgundy px-5 py-8 text-center text-ivory">
        <p className="text-xs tracking-[0.2em] text-gold uppercase">รางวัลที่ 1</p>
        <p className="mt-3 text-4xl font-semibold tabular-nums sm:text-5xl">{prizes.first}</p>
      </div>
      <div className={`grid gap-3 ${compact ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-4"}`}>
        <Cell label="เลขหน้า 3 ตัว" values={[...prizes.front3]} />
        <Cell label="เลขท้าย 3 ตัว" values={[...prizes.back3]} />
        <Cell label="เลขท้าย 2 ตัว" values={[prizes.back2]} />
        <Cell label="ข้างเคียงรางวัลที่ 1" values={[...prizes.adjacent]} />
      </div>
    </div>
  );
}
