import type { ReactNode } from "react";
import "../v2/components.css";
import "../v2/guides.css";

export default function GuidesLayout({ children }: { children: ReactNode }) {
  return <div className="fb-v2 fbv2-guides-page">{children}</div>;
}
