import { Clock, Smartphone, Sparkles } from "lucide-react";
import { amethystConfig } from "@/lib/amethyst-config";

export function StoreButtons({ align = "left" }: { align?: "left" | "center" }) {
  const { googlePlayUrl, appStoreUrl } = amethystConfig.stores;
  const justifyClass = align === "center" ? "justify-center" : "justify-start";

  return (
    <div className={`flex flex-wrap items-center gap-3.5 ${justifyClass}`}>
      {googlePlayUrl ? (
        <a
          href={googlePlayUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="af-btn-primary text-sm sm:text-base"
        >
          <Smartphone className="h-4 w-4 text-[#E8C77B]" />
          <span>ดาวน์โหลดบน Google Play</span>
        </a>
      ) : (
        <div
          className="inline-flex items-center gap-3 rounded-full border border-[#E8C77B]/40 bg-[#291844]/85 px-5 py-3 text-left shadow-[0_12px_30px_rgba(5,2,14,0.55)]"
          aria-label="Google Play — Coming Soon"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#8B5CF6]/25 text-[#E8C77B]">
            <Smartphone className="h-4 w-4" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="af-font-accent text-[10px] tracking-[0.18em] text-[#E8C77B] uppercase">
              Google Play
            </span>
            <span className="flex items-center gap-1.5 text-sm font-semibold text-[#F5F0FF]">
              <Clock className="h-3.5 w-3.5 text-[#D8B4FE]" />
              Coming Soon
            </span>
          </span>
        </div>
      )}

      {appStoreUrl ? (
        <a
          href={appStoreUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="af-btn-gold-outline text-sm sm:text-base"
        >
          <Sparkles className="h-4 w-4 text-[#E8C77B]" />
          <span>ดาวน์โหลดบน App Store</span>
        </a>
      ) : (
        <div
          className="inline-flex items-center gap-3 rounded-full border border-[#A855F7]/35 bg-[#1C1035]/85 px-5 py-3 text-left shadow-[0_12px_30px_rgba(5,2,14,0.5)]"
          aria-label="App Store — Coming Soon"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#A855F7]/20 text-[#D8B4FE]">
            <Sparkles className="h-4 w-4" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="af-font-accent text-[10px] tracking-[0.18em] text-[#ADA0C5] uppercase">
              App Store
            </span>
            <span className="flex items-center gap-1.5 text-sm font-semibold text-[#F5F0FF]">
              <Clock className="h-3.5 w-3.5 text-[#E8C77B]" />
              Coming Soon
            </span>
          </span>
        </div>
      )}
    </div>
  );
}
