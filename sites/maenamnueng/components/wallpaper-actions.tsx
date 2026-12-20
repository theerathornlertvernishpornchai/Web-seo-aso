"use client";

import { useState } from "react";
import { DownloadIcon, FacebookIcon, LineIcon, LinkIcon, ShareIcon } from "@/components/icons";

export function WallpaperActions({
  title,
  url,
  jpgSrc,
  jpgFilename,
}: {
  title: string;
  url: string;
  jpgSrc: string;
  jpgFilename: string;
}) {
  const [status, setStatus] = useState("");
  const encodedUrl = encodeURIComponent(url);
  const shareText = `${title} | วอลเปเปอร์มงคล`;

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
      setStatus("คัดลอกลิงก์แล้ว");
    } catch {
      setStatus("คัดลอกลิงก์อัตโนมัติไม่ได้ กรุณาคัดลอกจากแถบที่อยู่");
    }
  }

  async function nativeShare() {
    try {
      if (navigator.share) {
        await navigator.share({ title, text: shareText, url });
        setStatus("แชร์แล้ว");
        return;
      }
      await copyLink();
    } catch {
      setStatus("ยังแชร์ไม่ได้ในขณะนี้");
    }
  }

  return (
    <div className="wp-actions">
      <a href={jpgSrc} download={jpgFilename} className="btn-gold">
        <DownloadIcon />
        ดาวน์โหลด JPG
      </a>
      <button type="button" className="btn-ghost" onClick={nativeShare}>
        <ShareIcon />
        แชร์
      </button>
      <a
        className="btn-ghost"
        href={`https://social-plugins.line.me/lineit/share?url=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        <LineIcon />
        แชร์ LINE
      </a>
      <a
        className="btn-ghost"
        href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        <FacebookIcon />
        แชร์ Facebook
      </a>
      <button type="button" className="btn-ghost" onClick={copyLink}>
        <LinkIcon />
        คัดลอกลิงก์
      </button>
      {status ? (
        <p className="wp-status" role="status">
          {status}
        </p>
      ) : null}
    </div>
  );
}
