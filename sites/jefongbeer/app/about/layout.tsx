import type { ReactNode } from "react";
import "../v2/components.css";
import "../v2/about.css";

export default function AboutLayout({ children }: { children: ReactNode }) {
  return <div className="fb-v2 fbv2-about-page">{children}</div>;
}
