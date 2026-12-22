"use client";

import { site } from "@/lib/site";

export function FoamStage() {
  return (
    <figure className="foam-stage">
      <span className="foam-ring" aria-hidden />
      <span className="bubble bubble-a" aria-hidden />
      <span className="bubble bubble-b" aria-hidden />
      <span className="bubble bubble-c" aria-hidden />
      <div className="foam-card">
        <img src="/portrait-a.webp" alt={site.portraitAlt} width={720} height={960} />
        <img src="/portrait-b.webp" alt="" width={720} height={900} />
      </div>
    </figure>
  );
}
