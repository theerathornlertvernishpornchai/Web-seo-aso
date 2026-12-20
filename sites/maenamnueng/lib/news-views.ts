import { getPageViews, incrementPageViews } from "@/lib/page-views";

export function getNewsViews(slug: string) {
  return getPageViews(`/news/${slug}`);
}

export function incrementNewsViews(slug: string) {
  return incrementPageViews(`/news/${slug}`);
}
