"use client";

import { useState } from "react";
import { CheckIcon, CopyIcon } from "@/components/icons";

export function CopyButton({
  text,
  label = "คัดลอก",
  iconOnly = false,
}: {
  text: string;
  label?: string;
  iconOnly?: boolean;
}) {
  const [status, setStatus] = useState("");
  const copied = status === "คัดลอกแล้ว";
  const visibleLabel = copied ? "คัดลอกแล้ว" : label;

  async function onCopy() {
    try {
      if (!navigator.clipboard) throw new Error("clipboard");
      await navigator.clipboard.writeText(text);
      setStatus("คัดลอกแล้ว");
    } catch {
      setStatus("คัดลอกอัตโนมัติไม่ได้ กรุณาเลือกข้อความด้วยตนเอง");
    }
  }

  return (
    <span className="action-wrap">
      <button
        type="button"
        className={iconOnly ? "icon-action" : "btn-ghost"}
        onClick={onCopy}
        aria-label={visibleLabel}
        title={visibleLabel}
      >
        {copied ? <CheckIcon /> : <CopyIcon />}
        {iconOnly ? null : visibleLabel}
      </button>
      {status && !copied ? (
        <span className={iconOnly ? "sr-only" : "text-xs text-charcoal/70"} role="status">
          {status}
        </span>
      ) : copied ? (
        <span className="sr-only" role="status">
          คัดลอกแล้ว
        </span>
      ) : null}
    </span>
  );
}
