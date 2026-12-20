import type { Metadata } from "next";
import { AppShowcaseCarousel } from "@/components/amethyst/AppShowcaseCarousel";
import { FeaturesChapters } from "@/components/amethyst/FeaturesChapters";
import { HeroSection } from "@/components/amethyst/HeroSection";
import { MysticalActivitiesArena } from "@/components/amethyst/MysticalActivitiesArena";
import { TrustFaqCtaSection } from "@/components/amethyst/TrustFaqCtaSection";
import { amethystConfig } from "@/lib/amethyst-config";

export const metadata: Metadata = {
  title: `${amethystConfig.appNameTh} (${amethystConfig.appNameEn}) — ${amethystConfig.themeName}`,
  description:
    "เปิดประสบการณ์ใหม่แห่งการตรวจสลากกินแบ่งรัฐบาล ตรวจครบทุกรางวัล ย้อนหลัง 24 งวด สมุดบันทึกสลาก และ 5 กิจกรรมในโลกแห่งคริสตัลอเมทิสต์",
  alternates: {
    canonical: "/app",
  },
};

export default function AmethystHomePage() {
  return (
    <>
      <HeroSection />
      <FeaturesChapters />
      <MysticalActivitiesArena />
      <AppShowcaseCarousel />
      <TrustFaqCtaSection />
    </>
  );
}
