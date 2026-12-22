import { AdSlot } from "@/components/ad-slot";

export async function HomeAdSlot({ slot }: { slot: string }) {
  return <AdSlot slot={slot} size="inline" />;
}
