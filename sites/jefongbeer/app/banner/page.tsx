import type { Metadata } from "next";
import BannerClient from "./BannerClient";

export const metadata: Metadata = {
  title: "แบนเนอร์ | เจ๊ฟองเบียร์งวดนี้",
  description:
    "แบนเนอร์โปรโมต เจ๊ฟองเบียร์งวดนี้ — พร้อมสนุก เปิดประสบการณ์ใหม่ ตรวจผลสลาก ข่าวสาร และมินิเกม",
  openGraph: {
    title: "แบนเนอร์ | เจ๊ฟองเบียร์งวดนี้",
    description:
      "พร้อมสนุก เปิดประสบการณ์ใหม่ — ตรวจผลสลากกินแบ่งรัฐบาล ข่าวสาร และมินิเกมความบันเทิง",
    images: ["/app/images/og-share.webp"],
    locale: "th_TH",
    type: "website",
  },
};

export default function BannerPage() {
  return <BannerClient />;
}
