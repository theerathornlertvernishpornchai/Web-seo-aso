"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { EyeIcon } from "@/components/icons";

export function PageViewCount() {
  const pathname = usePathname() || "/";
  const [views, setViews] = useState<number | null>(null);

  useEffect(() => {
    const pagePath = pathname || "/";
    const key = `mn-page-view:${pagePath}`;
    const seen = sessionStorage.getItem(key) === "1";
    if (!seen) sessionStorage.setItem(key, "1");
    const request = seen
      ? fetch(`/api/page-views?path=${encodeURIComponent(pagePath)}`)
      : fetch("/api/page-views", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ path: pagePath }),
        });

    let cancelled = false;
    request
      .then(async (response) => {
        const data = (await response.json()) as { views?: number };
        if (!cancelled) setViews(typeof data.views === "number" ? data.views : 0);
      })
      .catch(() => {
        if (!cancelled) setViews(null);
      });

    return () => {
      cancelled = true;
    };
  }, [pathname]);

  return (
    <p className="page-view-count">
      <EyeIcon />
      <span>{views === null ? "กำลังนับยอดเข้าชม" : `เข้าชม ${views.toLocaleString("th-TH")} ครั้ง`}</span>
    </p>
  );
}
