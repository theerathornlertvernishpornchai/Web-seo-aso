import type { ReactNode } from "react";

type IconProps = { className?: string };

function Svg({ className = "pb-icon", children }: IconProps & { children: ReactNode }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true" fill="none">
      {children}
    </svg>
  );
}

export function ArrowIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M5 12h12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="m13 7 5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

export function BackIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M19 12H7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="m11 7-5 5 5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

export function NewsIcon({ className = "pb-glyph" }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M6 5.5h9.5A2.5 2.5 0 0 1 18 8v11.5H8A2 2 0 0 1 6 17.5v-12Z" stroke="currentColor" strokeWidth="1.7" />
      <path d="M9 9.5h6M9 13h6M9 16.5h3.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </Svg>
  );
}

export function GuideIcon({ className = "pb-glyph" }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M5 7.5c2.2-1.6 4.4-1.6 7 0 2.6-1.6 4.8-1.6 7 0v11c-2.2-1.4-4.4-1.4-7 0-2.6-1.4-4.8-1.4-7 0v-11Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M12 7.5v11" stroke="currentColor" strokeWidth="1.7" />
    </Svg>
  );
}

export function CheckIcon({ className = "pb-glyph" }: IconProps) {
  return (
    <Svg className={className}>
      <rect x="5" y="4.5" width="14" height="15" rx="2" stroke="currentColor" strokeWidth="1.7" />
      <path d="m8.5 12 2.3 2.3 4.7-5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

export function LeafIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M6 17c6-1 10-5 12-12-7 1-12 5-12 12Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M8.5 14.5c1.8-2 3.6-4.2 5.2-7.2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </Svg>
  );
}
