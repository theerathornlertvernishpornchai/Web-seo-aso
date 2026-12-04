import type { ReactNode } from "react";

const heights = {
  leaderboard: "min-h-[90px] sm:min-h-[110px]",
  inline: "min-h-[120px]",
  rectangle: "min-h-[250px] sm:min-h-[280px]",
} as const;

export function AdSlot({
  slot,
  size = "leaderboard",
}: {
  slot: string;
  size?: keyof typeof heights;
}) {
  return (
    <aside
      aria-label={`พื้นที่โฆษณา ${slot}`}
      data-ad-slot={slot}
      className={`flex items-center justify-center border border-dashed border-gold/80 bg-gold/10 px-4 text-center text-xs tracking-[0.14em] text-burgundy/80 ${heights[size]}`}
    >
      พื้นที่โฆษณา
      <span className="sr-only">ตำแหน่ง {slot} แยกจากเนื้อหาบรรณาธิการ</span>
    </aside>
  );
}

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-[1120px] px-5 sm:px-8 ${className}`}>
      {children}
    </div>
  );
}
