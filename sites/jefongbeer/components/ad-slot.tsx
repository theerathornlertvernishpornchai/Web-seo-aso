import { getAds, pickBanner } from "@/lib/ads";

export async function AdSlot({ slot }: { slot: string }) {
  const { banners } = await getAds();
  const banner = pickBanner(banners, slot);

  if (banner?.image_url) {
    return (
      <aside className="sponsor" data-ad-slot={slot} aria-label={`พื้นที่โฆษณา ${slot}`}>
        <p>สปอนเซอร์</p>
        <a href={banner.target_url} target="_blank" rel="noopener noreferrer sponsored">
          <img src={banner.image_url} alt={banner.alt || banner.title} width={banner.width || 728} height={banner.height || 90} />
        </a>
      </aside>
    );
  }

  return (
    <aside className="sponsor sponsor-empty" data-ad-slot={slot} aria-label={`พื้นที่โฆษณา ${slot}`}>
      <p>สปอนเซอร์</p>
      <span>พื้นที่โฆษณา</span>
    </aside>
  );
}
