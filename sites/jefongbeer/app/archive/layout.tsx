import type { ReactNode } from "react";
import "../v2/components.css";
import "../v2/archive.css";

export default function ArchiveLayout({ children }: { children: ReactNode }) {
  return <div className="fb-v2 fbv2-archive-page">{children}</div>;
}
