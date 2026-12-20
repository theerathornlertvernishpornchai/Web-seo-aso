import type { ReactNode } from "react";

type Tone = "primary" | "accent" | "neutral";

type Props = {
  children: ReactNode;
  tone?: Tone;
};

export function Badge({ children, tone = "neutral" }: Props) {
  return <span className={`fbv2-badge fbv2-badge-${tone}`}>{children}</span>;
}
