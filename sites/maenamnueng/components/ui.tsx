import type { ReactNode } from "react";
import { getAds, pickBannerForSlot, toPlayableVideo } from "@/lib/ads";

const heights = {
  leaderboard: "min-h-[90px] sm:min-h-[110px]",
  inline: "min-h-[120px]",
  rectangle: "min-h-[250px] sm:min-h-[280px]",
} as const;

export async function AdSlot({
  slot,
  size = "leaderboard",
}: {
  slot: string;
  size?: keyof typeof heights;
}) {
  const { banners } = await getAds();
  const banner = pickBannerForSlot(banners, slot, size);

  if (banner?.media_type === "video" && banner.video_url) {
    const playable = toPlayableVideo(banner.video_url);
    if (playable) {
      return (
        <aside
          aria-label={`พื้นที่โฆษณาวิดีโอ ${slot}`}
          data-ad-slot={slot}
          data-ad-media="video"
          className="flex w-full items-center justify-center"
        >
          <div className="w-full overflow-hidden rounded-lg border border-gold/40 bg-black shadow-sm">
            {playable.kind === "video" ? (
              <video
                src={playable.src}
                poster={banner.image_url ?? undefined}
                controls
                playsInline
                className="aspect-video h-auto max-h-[280px] w-full object-contain"
              >
                <track kind="captions" />
              </video>
            ) : (
              <iframe
                src={playable.src}
                title={banner.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="aspect-video h-auto max-h-[280px] w-full border-0"
              />
            )}
          </div>
        </aside>
      );
    }
  }

  if (banner?.image_url) {
    return (
      <aside
        aria-label={`พื้นที่โฆษณา ${slot}`}
        data-ad-slot={slot}
        className="flex items-center justify-center"
      >
        <a
          href={banner.target_url}
          target="_blank"
          rel="noopener noreferrer sponsored"
          className="block overflow-hidden rounded-lg border border-gold/40 bg-white shadow-sm transition hover:opacity-95"
        >
          <img
            src={banner.image_url}
            alt={banner.alt || banner.title}
            width={banner.width || undefined}
            height={banner.height || undefined}
            loading="lazy"
            className="h-auto max-h-[280px] max-w-full object-contain"
          />
        </a>
      </aside>
    );
  }

  return (
    <aside
      aria-label={`พื้นที่โฆษณา ${slot}`}
      data-ad-slot={slot}
      className={`flex items-center justify-center border border-dashed border-gold/80 bg-gold/10 px-4 text-center text-xs tracking-[0.14em] text-burgundy/80 ${heights[size]}`}
    >
      พื้นที่โฆษณา
      <span className="sr-only">ตำแหน่ง {slot} แยกจากเนื้อหาบรรณาธิการ</span>
    </aside>
  );
}

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-[1120px] px-5 sm:px-8 ${className}`}>
      {children}
    </div>
  );
}
