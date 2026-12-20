"use client";

import { BookmarkButton } from "@/components/bookmark-button";
import { CopyButton } from "@/components/copy-button";
import { FacebookIcon, LineIcon } from "@/components/icons";
import { ShareButton } from "@/components/share-button";
import { SpeakButton } from "@/components/speak-button";

export function ShareBar({
  title,
  text,
  url,
  bookmarkId,
  speakText,
}: {
  title: string;
  text: string;
  url: string;
  bookmarkId: string;
  speakText?: string;
}) {
  const encodedUrl = encodeURIComponent(url);
  const encodedText = encodeURIComponent(`${title}\n${url}`);

  return (
    <div className="share-bar" role="toolbar" aria-label="แชร์ อ่านเสียง และบันทึก">
      {speakText ? <SpeakButton text={speakText} label={title} /> : null}
      <ShareButton title={title} text={text} url={url} iconOnly />
      <a
        className="icon-action"
        href={`https://social-plugins.line.me/lineit/share?url=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="แชร์ LINE"
        title="แชร์ LINE"
      >
        <LineIcon />
      </a>
      <a
        className="icon-action"
        href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}&quote=${encodedText}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="แชร์ Facebook"
        title="แชร์ Facebook"
      >
        <FacebookIcon />
      </a>
      <CopyButton text={url} label="คัดลอกลิงก์" iconOnly />
      <BookmarkButton id={bookmarkId} iconOnly />
    </div>
  );
}
