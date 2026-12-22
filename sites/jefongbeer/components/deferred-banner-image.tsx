"use client";

import { useEffect, useState, type CSSProperties } from "react";

const PLACEHOLDER =
  "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==";

export function DeferredBannerImage({
  src,
  alt,
  width,
  height,
  className,
  style,
}: {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  style?: CSSProperties;
}) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let shown = false;
    let settle = 0;
    const show = () => {
      if (shown) return;
      shown = true;
      setReady(true);
    };
    const bump = () => {
      window.clearTimeout(settle);
      settle = window.setTimeout(show, 450);
    };
    const fallback = window.setTimeout(show, 3200);
    let observer: PerformanceObserver | undefined;
    try {
      observer = new PerformanceObserver((list) => {
        if (list.getEntries().length) bump();
      });
      observer.observe({ type: "largest-contentful-paint", buffered: true });
    } catch {
      window.addEventListener("load", bump, { once: true });
    }
    window.addEventListener("load", bump, { once: true });
    return () => {
      shown = true;
      window.clearTimeout(settle);
      window.clearTimeout(fallback);
      observer?.disconnect();
      window.removeEventListener("load", bump);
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
        ...style,
      }}
    />
  );
}
