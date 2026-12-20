import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
};

export function Card({ children, className }: Props) {
  return <article className={["fbv2-card", className].filter(Boolean).join(" ")}>{children}</article>;
}
