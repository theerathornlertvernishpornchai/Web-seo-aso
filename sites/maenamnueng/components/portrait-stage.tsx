import Image from "next/image";
import { aiArt } from "@/lib/ai-art";

export function PortraitStage() {
  return (
    <figure className="portrait-wrap relative mx-auto max-w-md">
      <div className="portrait-frame">
        <span className="portrait-ring" aria-hidden />
        <span className="corner corner-tl" aria-hidden />
        <span className="corner corner-br" aria-hidden />
        <div className="relative aspect-square overflow-hidden">
          <Image
            src={aiArt.portrait.src}
            alt={aiArt.portrait.alt}
            width={aiArt.portrait.width}
            height={aiArt.portrait.height}
            preload
            fetchPriority="high"
            quality={75}
            sizes="(min-width: 1024px) 380px, min(420px, 92vw)"
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </figure>
  );
}
