"use client";

import { useState } from "react";
import { ShareIcon } from "@/components/icons";

export function ShareButton({
  title,
  text,
  url,
  iconOnly = false,
}: {
  title: string;
  text: string;
  url?: string;
  iconOnly?: boolean;
}) {
  const [status, setStatus] = useState("");

  async function onShare() {
    const shareUrl = url ?? window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title, text, url: shareUrl });
        setStatus("แชร์แล้ว");
        return;
      }
      await navigator.clipboard.writeText(`${text}\n${shareUrl}`);
      setStatus("คัดลอกข้อความสำหรับแชร์แล้ว");
    } catch {
      setStatus("ยังแชร์ไม่ได้ในขณะนี้");
    }
  }

  return (
    <span className="action-wrap">
      <button
        type="button"
        className={iconOnly ? "icon-action" : "btn-ghost"}
        onClick={onShare}
        aria-label="แชร์"
        title="แชร์"
      >
        <ShareIcon />
        {iconOnly ? null : "แชร์"}
      </button>
      {status ? (
        <span className={iconOnly ? "sr-only" : "text-xs text-charcoal/70"} role="status">
          {status}
        </span>
      ) : null}
    </span>
  );
}
