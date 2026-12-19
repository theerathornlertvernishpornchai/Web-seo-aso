import { getAds, pickBanner } from "@/lib/ads";

export async function HomeAdSlot({ slot }: { slot: string }) {
  const { banners } = await getAds();
  const banner = pickBanner(banners, slot);

  if (!banner?.image_url) return null;

  const width = banner.width || 728;
  const height = banner.height || 90;

  return (
    <aside className="fbv2-home-ad" data-ad-slot={slot} aria-label="พื้นที่โฆษณา">
      <p>สปอนเซอร์</p>
      <a href={banner.target_url} target="_blank" rel="noopener noreferrer sponsored">
        <img src={banner.image_url} alt={banner.alt || banner.title} width={width} height={height} />
      </a>
    </aside>
  );
}
