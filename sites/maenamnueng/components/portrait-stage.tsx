"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { site } from "@/lib/site";

const HOLD_MS = 30_000;

export function PortraitStage() {
  const [index, setIndex] = useState(0);
  const [reduceMotion, setReduceMotion] = useState(false);
  const shots = site.portraits;

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduceMotion(media.matches);
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    if (reduceMotion) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % shots.length);
    }, HOLD_MS);
    return () => window.clearInterval(timer);
  }, [reduceMotion, shots.length]);

  return (
    <figure className="portrait-wrap relative mx-auto max-w-md">
      <div className="portrait-frame">
        <span className="portrait-ring" aria-hidden />
        <span className="corner corner-tl" aria-hidden />
        <span className="corner corner-br" aria-hidden />
        <div className="portrait-stage">
          {shots.map((shot, shotIndex) => {
            const active = shotIndex === index;
            return (
              <Image
                key={shot.src}
                src={shot.src}
                alt={active ? shot.alt : ""}
                width={840}
                height={840}
                priority={shotIndex === 0}
                fetchPriority={shotIndex === 0 ? "high" : "low"}
                quality={75}
                sizes="(min-width: 1024px) 380px, min(420px, 92vw)"
                className={active ? "portrait-shot is-active" : "portrait-shot"}
                aria-hidden={active ? undefined : true}
              />
            );
          })}
        </div>
      </div>
    </figure>
  );
}
