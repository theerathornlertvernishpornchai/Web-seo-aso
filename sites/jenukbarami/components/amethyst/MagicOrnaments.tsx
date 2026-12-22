import type { CSSProperties } from "react";

export function MagicCircleSvg({
  className = "",
  size = 520,
}: {
  className?: string;
  size?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 500 500"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id="af-ring-gold" x1="0" y1="0" x2="500" y2="500" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F6E3B4" stopOpacity="0.85" />
          <stop offset="50%" stopColor="#E8C77B" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#A855F7" stopOpacity="0.7" />
        </linearGradient>
      </defs>
      {/* Outer Celestial Ring */}
      <g className="af-animate-spin-slow" style={{ transformOrigin: "250px 250px" }}>
        <circle cx="250" cy="250" r="236" stroke="url(#af-ring-gold)" strokeWidth="1" strokeDasharray="6 8" />
        <circle cx="250" cy="250" r="222" stroke="#E8C77B" strokeOpacity="0.32" strokeWidth="1.2" />
        <polygon
          points="250,28 442,361 58,361"
          stroke="#E8C77B"
          strokeOpacity="0.22"
          strokeWidth="1"
          fill="none"
        />
        <polygon
          points="250,472 58,139 442,139"
          stroke="#D8B4FE"
          strokeOpacity="0.22"
          strokeWidth="1"
          fill="none"
        />
        {/* Cardinal Stars */}
        <circle cx="250" cy="28" r="4" fill="#E8C77B" fillOpacity="0.85" />
        <circle cx="250" cy="472" r="4" fill="#E8C77B" fillOpacity="0.85" />
        <circle cx="28" cy="250" r="4" fill="#D8B4FE" fillOpacity="0.85" />
        <circle cx="472" cy="250" r="4" fill="#D8B4FE" fillOpacity="0.85" />
      </g>

      {/* Inner Counter-Rotating Astrolabe */}
      <g className="af-animate-spin-reverse" style={{ transformOrigin: "250px 250px" }}>
        <circle cx="250" cy="250" r="168" stroke="#A855F7" strokeOpacity="0.38" strokeWidth="1.2" strokeDasharray="2 10" />
        <circle cx="250" cy="250" r="142" stroke="#E8C77B" strokeOpacity="0.28" strokeWidth="1" />
        <rect
          x="150"
          y="150"
          width="200"
          height="200"
          stroke="#E8C77B"
          strokeOpacity="0.2"
          strokeWidth="1"
          transform="rotate(45 250 250)"
        />
        <rect
          x="150"
          y="150"
          width="200"
          height="200"
          stroke="#D8B4FE"
          strokeOpacity="0.16"
          strokeWidth="1"
        />
      </g>
    </svg>
  );
}

export function GoldOrnamentDivider({ label }: { label?: string }) {
  return (
    <div className="af-gold-divider my-2" aria-hidden={!label}>
      {label ? (
        <span className="af-font-accent text-[11px] tracking-[0.26em] text-[#E8C77B] uppercase whitespace-nowrap">
          {label}
        </span>
      ) : (
        <span className="text-[#E8C77B] text-sm" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none">
            <path d="M12 3.5 14.2 9H20l-4.6 3.4 1.8 5.6L12 14.8 6.8 18l1.8-5.6L4 9h5.8L12 3.5Z" stroke="currentColor" strokeWidth="1.4" />
          </svg>
        </span>
      )}
    </div>
  );
}

const STAR_COORDS = [
  { top: "8%", left: "12%", size: 3, gold: true, dur: "4.2s", delay: "0.2s" },
  { top: "16%", left: "78%", size: 2.5, gold: false, dur: "5.4s", delay: "1.1s" },
  { top: "24%", left: "34%", size: 2, gold: true, dur: "3.8s", delay: "0.7s" },
  { top: "32%", left: "91%", size: 3, gold: false, dur: "4.9s", delay: "1.8s" },
  { top: "44%", left: "6%", size: 2.5, gold: true, dur: "5.8s", delay: "0.4s" },
  { top: "55%", left: "68%", size: 2, gold: false, dur: "4.4s", delay: "2.1s" },
  { top: "63%", left: "22%", size: 3, gold: true, dur: "5.1s", delay: "1.3s" },
  { top: "74%", left: "84%", size: 2.5, gold: true, dur: "3.9s", delay: "0.9s" },
  { top: "82%", left: "48%", size: 2, gold: false, dur: "6.0s", delay: "1.5s" },
  { top: "90%", left: "15%", size: 3, gold: false, dur: "4.7s", delay: "2.4s" },
];

export function StardustField() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {STAR_COORDS.map((star, idx) => {
        const style: CSSProperties = {
          top: star.top,
          left: star.left,
          width: `${star.size}px`,
          height: `${star.size}px`,
          backgroundColor: star.gold ? "#E8C77B" : "#D8B4FE",
          boxShadow: star.gold
            ? "0 0 10px rgba(232,199,123,0.9)"
            : "0 0 10px rgba(216,180,254,0.85)",
          ["--twinkle-dur" as string]: star.dur,
          ["--twinkle-delay" as string]: star.delay,
        };
        return <span key={idx} className="af-star-dot" style={style} />;
      })}
    </div>
  );
}
