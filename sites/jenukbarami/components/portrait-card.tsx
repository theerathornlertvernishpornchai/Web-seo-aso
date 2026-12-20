"use client";

import { site } from "@/lib/site";

export function PortraitCard() {
  return (
    <figure className="jewel-stage">
      <span className="jewel-orbit" aria-hidden />
      <span className="jewel-orbit jewel-orbit-b" aria-hidden />
      <div className="jewel-card">
        <img src={site.portrait} alt={site.portraitAlt} width={300} height={300} />
      </div>
    </figure>
  );
}
