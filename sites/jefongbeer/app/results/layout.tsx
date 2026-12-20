import type { ReactNode } from "react";
import "../v2/components.css";
import "../v2/results.css";

export default function ResultsLayout({ children }: { children: ReactNode }) {
  return <div className="fb-v2 fbv2-results-page">{children}</div>;
}
