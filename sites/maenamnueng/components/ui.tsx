import type { ReactNode } from "react";
import { DeferredBannerImage } from "@/components/deferred-banner-image";
import { getAds, pickBannerForSlot, toPlayableVideo } from "@/lib/ads";

const AD_TARGET_URL = "https://app.xn--72c9aa4a3c0b4a1f0cfg2c.com/";

type AdSize = "leaderboard" | "inline" | "rectangle";

const ARTICLE_AD_SLOTS = new Set(["news-article", "article-inline", "about-inline"]);
const AD_COLORS = ["blue", "green", "red"] as const;
type AdColor = (typeof AD_COLORS)[number];
const AD_ALT: Record<AdColor, string> = {
  blue: "ตรวจหวยงวดล่าสุด เช็กเลขสลากของคุณ ดูผลรางวัลตามงวด",
  green: "สลากของคุณ ตรงรางวัลไหม? ตรวจผลสลากตามงวด",
  red: "ติดตามผลสลาก งวดล่าสุด ตรวจหวยและผลรางวัล",
};

const SLOT_COLORS: Record<string, AdColor> = {
  "home-lottery": "blue",
  "results-check": "red",
  "news-inline": "blue",
  "news-article": "blue",
  "article-inline": "blue",
  "about-inline": "red",
  "guides-inline": "blue",
  "guide-sidebar": "red",
  "dreams-inline": "blue",
  "lottery-stats-inline": "red",
  "archive-draw": "red",
  "site-footer": "green",
};

function colorForSlot(slot: string): AdColor {
  if (SLOT_COLORS[slot]) return SLOT_COLORS[slot];
  let hash = 0;
  for (const char of slot) hash = (hash + char.charCodeAt(0)) % AD_COLORS.length;
  return AD_COLORS[hash];
}

function bannerSrc(color: AdColor, motion: "animated" | "static", file: string) {
  return `/ads/lottery-check/${color}/${motion}/${file}`;
}

function bannerPair(color: AdColor, file: string, width: number, height: number) {
  return {
    animated: bannerSrc(color, "animated", file),
    static: bannerSrc(color, "static", file),
    width,
    height,
  };
}

function localLotteryBanner(slot: string, size: AdSize) {
  const color = colorForSlot(slot);
  if (size === "rectangle" || slot === "guide-sidebar") {
    return {
      kind: "sidebar",
      color,
      desktop: bannerPair(color, "sidebar-300x250.webp", 300, 250),
      mobile: bannerPair(color, "mobile-640x200.webp", 640, 200),
    };
  }
  if (ARTICLE_AD_SLOTS.has(slot)) {
    return {
      kind: "article",
      color,
      desktop: bannerPair(color, "article-728x180.webp", 728, 180),
      mobile: bannerPair(color, "mobile-640x200.webp", 640, 200),
    };
  }
  return {
    kind: "wide",
    color,
    desktop: bannerPair(color, "wide-1200x300.webp", 1200, 300),
    mobile: bannerPair(color, "mobile-640x200.webp", 640, 200),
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
          <DeferredBannerImage
            src={banner.image_url}
            alt={banner.alt || banner.title}
            width={banner.width || undefined}
            height={banner.height || undefined}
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
      data-ad-color={local.color}
      className={`ad-preview is-${local.kind}`}
    >
      <a href={AD_TARGET_URL} className="ad-preview-link" target="_blank" rel="noopener noreferrer">
        <span className="ad-preview-label">โฆษณา</span>
        <picture>
          <source
            media="(prefers-reduced-motion: reduce) and (max-width: 767px)"
            srcSet={local.mobile.static}
            width={local.mobile.width}
            height={local.mobile.height}
          />
          <source media="(prefers-reduced-motion: reduce)" srcSet={local.desktop.static} width={local.desktop.width} height={local.desktop.height} />
          <source media="(max-width: 767px)" srcSet={local.mobile.animated} width={local.mobile.width} height={local.mobile.height} />
          <img
            src={local.desktop.animated}
            alt={AD_ALT[local.color]}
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
