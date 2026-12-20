"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { RefreshIcon, TicketIcon } from "@/components/icons";

export function NewsFeedButton({ nextLabel }: { nextLabel: string }) {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");

  async function onFeed() {
    setPending(true);
    setMessage("");
    try {
      const response = await fetch("/api/lottery-news-feed", { method: "POST" });
      const data = (await response.json()) as { message?: string; item?: { slug?: string } };
      setMessage(data.message || "ดึงข้อมูลไม่สำเร็จ");
      if (response.ok) {
        router.refresh();
        if (data.item?.slug) router.push(`/news/${data.item.slug}`);
      }
    } catch {
      setMessage("ดึงข้อมูลงวดถัดไปไม่สำเร็จ");
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="news-feed-box">
      <div className="news-feed-main">
        <div className="news-feed-copy">
          <p className="news-feed-kicker">
            <TicketIcon />
            งวดถัดไป
          </p>
          <p className="news-feed-date">{nextLabel}</p>
        </div>
        <button type="button" className="btn-gold news-feed-btn" onClick={onFeed} disabled={pending}>
          <RefreshIcon />
          {pending ? "กำลังดึงข่าว" : "ดึงข่าวงวดนี้"}
        </button>
      </div>
      {message ? (
        <p className="news-feed-status" role="status">
          {message}
        </p>
      ) : null}
    </div>
  );
}
