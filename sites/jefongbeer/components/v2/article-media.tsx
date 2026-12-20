"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export function ArticleMedia({ src, alt, width, height }: Props) {
  const [failed, setFailed] = useState(false);
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const image = imageRef.current;
    if (image && image.complete && image.naturalWidth === 0) {
      setFailed(true);
    }
  }, [src]);

  if (failed) {
    return (
      <div className="fbv2-article-media fbv2-article-media-fallback" role="img" aria-label="ไม่สามารถโหลดรูปข่าวได้">
        <span>ไม่มีรูปข่าว</span>
      </div>
    );
  }

  return (
    <div className="fbv2-article-media">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={imageRef}
        src={src}
        alt={alt}
        width={width}
        height={height}
        onError={() => setFailed(true)}
      />
    </div>
  );
}
