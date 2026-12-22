import { site } from "@/lib/site";

const fallbacks = ["/portrait-a.webp", "/portrait-b.webp", "/app/images/about-hero.webp", "/app/images/news-amulet.webp"] as const;

export function storyImage(images: { url: string }[] | undefined, index = 0) {
  const webp = images?.find((image) => /\.webp(?:\?|$)/i.test(image.url))?.url;
  return webp || fallbacks[index % fallbacks.length] || site.portrait;
}
