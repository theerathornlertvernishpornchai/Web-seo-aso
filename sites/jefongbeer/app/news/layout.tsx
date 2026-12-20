import type { ReactNode } from "react";
import "../v2/components.css";
import "../v2/news.css";

export default function NewsLayout({ children }: { children: ReactNode }) {
  return <div className="fb-v2 fbv2-news-page">{children}</div>;
}
