"use client";

import { useEffect, useState } from "react";

const PLACEHOLDER =
  "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==";

export function DeferredBannerImage({
  src,
  alt,
  width,
  height,
  className,
}: {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
}) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let shown = false;
    const show = () => {
      if (shown) return;
      shown = true;
      setReady(true);
    };
    const fallback = window.setTimeout(show, 2500);
    let observer: PerformanceObserver | undefined;
    try {
      observer = new PerformanceObserver((list) => {
        if (list.getEntries().length === 0) return;
        window.requestAnimationFrame(show);
      });
      observer.observe({ type: "largest-contentful-paint", buffered: true });
    } catch {
      window.addEventListener("load", show, { once: true });
    }
    return () => {
      shown = true;
      window.clearTimeout(fallback);
      observer?.disconnect();
      window.removeEventListener("load", show);
    };
  }, []);

  return (
    <img
      src={ready ? src : PLACEHOLDER}
      alt={alt}
      width={width}
      height={height}
      decoding="async"
      className={className}
      style={{
        aspectRatio: width && height ? `${width} / ${height}` : "1060 / 300",
      }}
    />
  );
}
