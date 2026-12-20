"use client";

import { useEffect, useState } from "react";
import { EyeIcon } from "@/components/icons";

export function NewsViewCount({ slug }: { slug: string }) {
  const [views, setViews] = useState<number | null>(null);

  useEffect(() => {
    const key = `mn-news-view:${slug}`;
    const seen = sessionStorage.getItem(key) === "1";
    if (!seen) sessionStorage.setItem(key, "1");
    const request = seen
      ? fetch(`/api/news-views?slug=${encodeURIComponent(slug)}`)
      : fetch("/api/news-views", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ slug }),
        });

    request
      .then(async (response) => {
        const data = (await response.json()) as { views?: number };
        setViews(typeof data.views === "number" ? data.views : 0);
      })
      .catch(() => setViews(null));
  }, [slug]);

  return (
    <span className="news-meta-item">
      <EyeIcon />
      {views === null ? "กำลังนับยอดชม" : `เข้าชม ${views.toLocaleString("th-TH")} ครั้ง`}
    </span>
  );
}
