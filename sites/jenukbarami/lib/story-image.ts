import { site } from "@/lib/site";

const fallbacks = ["/portrait.webp", "/amethyst/images/news-banner.webp", "/amethyst/images/hero-fortune.webp"] as const;

export function storyImage(images: { url: string }[] | undefined, index = 0) {
  const webp = images?.find((image) => /\.webp(?:\?|$)/i.test(image.url))?.url;
  return webp || fallbacks[index % fallbacks.length] || site.portrait;
}
