import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  as?: "div" | "main" | "section";
  className?: string;
};

export function Container({ children, as: Tag = "div", className }: Props) {
  return <Tag className={["fbv2-container", className].filter(Boolean).join(" ")}>{children}</Tag>;
}
