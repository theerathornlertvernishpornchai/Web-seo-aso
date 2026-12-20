import type { ReactNode } from "react";
import { getAds, pickBannerForSlot, toPlayableVideo } from "@/lib/ads";

const AD_TARGET_URL = "https://app.xn--72c9aa4a3c0b4a1f0cfg2c.com/";

type AdSize = "leaderboard" | "inline" | "rectangle";

const ARTICLE_AD_SLOTS = new Set(["news-article", "article-inline", "about-inline"]);
const AD_ALT = "ตรวจหวย ตรวจลอตเตอรี่ กรอกเลขหรือสแกน QR Code";

function localLotteryBanner(slot: string, size: AdSize) {
  if (size === "rectangle" || slot === "guide-sidebar") {
    return {
      kind: "sidebar",
      desktop: { src: "/ads/lottery-check/sidebar-300x250.webp", width: 300, height: 250 },
      mobile: { src: "/ads/lottery-check/mobile-640x200.webp", width: 640, height: 200 },
    };
  }
  if (ARTICLE_AD_SLOTS.has(slot)) {
    return {
      kind: "article",
      desktop: { src: "/ads/lottery-check/article-728x180.webp", width: 728, height: 180 },
      mobile: { src: "/ads/lottery-check/mobile-640x200.webp", width: 640, height: 200 },
    };
  }
  return {
    kind: "wide",
    desktop: { src: "/ads/lottery-check/wide-1200x300.webp", width: 1200, height: 300 },
    mobile: { src: "/ads/lottery-check/mobile-640x200.webp", width: 640, height: 200 },
  };
}

export async function AdSlot({
  slot,
  size = "leaderboard",
}: {
  slot: string;
  size?: AdSize;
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

  const local = localLotteryBanner(slot, size);
  return (
    <aside
      aria-label={`พื้นที่โฆษณา ${slot}`}
      data-ad-slot={slot}
      data-ad-size={local.kind}
      className={`ad-preview is-${local.kind}`}
    >
      <p className="ad-preview-label">โฆษณา</p>
      <a href={AD_TARGET_URL} className="ad-preview-link" target="_blank" rel="noopener noreferrer">
        <picture>
          <source media="(max-width: 767px)" srcSet={local.mobile.src} width={local.mobile.width} height={local.mobile.height} />
          <img
            src={local.desktop.src}
            alt={AD_ALT}
            width={local.desktop.width}
            height={local.desktop.height}
            loading="lazy"
            className="ad-preview-img"
          />
        </picture>
      </a>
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
