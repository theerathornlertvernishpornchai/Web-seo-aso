import type { Metadata } from "next";
import Link from "next/link";
import {
  AlertCircle,
  ExternalLink,
  HelpCircle,
  LifeBuoy,
  Mail,
  Shield,
  Trash2,
} from "lucide-react";
import { GoldOrnamentDivider } from "@/components/amethyst/MagicOrnaments";
import { amethystConfig } from "@/lib/amethyst-config";

export const metadata: Metadata = {
  title: "ติดต่อและช่วยเหลือ (Contact & Support)",
  description:
    "ช่องทางติดต่อผู้พัฒนาแอปเจ๊นุ๊กบารมี (Jenukbarami — Amethyst Fortune) แจ้งปัญหาการใช้งาน รายงานผลสลากผิดพลาด และสอบถามเรื่องความเป็นส่วนตัว",
  alternates: {
    canonical: "/app/contact",
  },
};

const TROUBLESHOOT_FAQS = [
  {
    q: "โหลดผลสลากหรือข่าวสารไม่ขึ้น ควรแก้ไขอย่างไร?",
    a: "ตรวจสอบการเชื่อมต่ออินเทอร์เน็ตของอุปกรณ์แล้วกดปุ่มรีเฟรชภายในแอป หากเป็นช่วงเวลาออกรางวัล (15:30–16:30 น.) เซิร์ฟเวอร์ของสำนักงานสลากฯ อาจมีผู้ใช้งานหนาแน่น แนะนำให้รอสักครู่แล้วลองใหม่อีกครั้ง",
  },
  {
    q: "ทำไมการแจ้งเตือนวันออกรางวัลไม่ทำงาน?",
    a: "ตรวจสอบว่าได้เปิดสวิตช์แจ้งเตือนในเมนูตั้งค่าของแอปแล้ว และอนุญาตสิทธิ์ Notifications ให้แอปเจ๊นุ๊กบารมีในการตั้งค่าของระบบปฏิบัติการ Android / iOS (สำหรับการเปิดผ่านเว็บเบราว์เซอร์ การแจ้งเตือนจะทำงานเฉพาะขณะเปิดแท็บอยู่เท่านั้น)",
  },
  {
    q: "ต้องการลบหมายเลขสลากและข้อมูลทั้งหมดในเครื่องทำอย่างไร?",
    a: "เข้าเมนูตั้งค่าภายในแอป → แท็บความเป็นส่วนตัว → กดปุ่ม “ล้างข้อมูลที่บันทึกในเครื่องทั้งหมด” ข้อมูลทุกอย่างใน Local Storage จะถูกลบออกจากอุปกรณ์ทันที",
  },
  {
    q: "พบตัวเลขผลสลากไม่ตรงกับประกาศทางการต้องทำอย่างไร?",
    a: "กรุณายึดประกาศอย่างเป็นทางการของสำนักงานสลากกินแบ่งรัฐบาล (https://www.glo.or.th/) เป็นหลัก และแจ้งงวดวันที่พร้อมรายละเอียดให้ฝ่าย Support ตรวจสอบทันที",
  },
];

export default function AmethystContactPage() {
  const { name: devName, supportEmail, privacyEmail } = amethystConfig.developer;
  const resolvedPrivacyEmail = privacyEmail || supportEmail;

  return (
    <div className="py-14 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <GoldOrnamentDivider label="CONTACT & SUPPORT" />
          <h1 className="af-font-display mt-4 text-4xl font-bold text-[#F5F0FF] sm:text-5xl">
            ติดต่อและช่วยเหลือผู้ใช้งาน{" "}
            <span className="af-gold-text">{amethystConfig.appNameTh}</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-[#ADA0C5] sm:text-lg">
            ศูนย์ช่วยเหลือสำหรับแจ้งปัญหาการใช้งาน รายงานข้อผิดพลาดของข้อมูลผลสลาก
            และสอบถามเกี่ยวกับนโยบายความเป็นส่วนตัวและการลบข้อมูล
          </p>
        </div>

        {/* Developer Info & Direct Email Channels (No Fake Form / No Mock Email) */}
        <section className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="af-crystal-panel af-crystal-panel--gold rounded-3xl p-7">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[#E8C77B]/45 bg-[#10091F] text-[#E8C77B]">
              <LifeBuoy className="h-5 w-5" />
            </span>
            <h2 className="mt-4 text-xl font-bold text-[#F5F0FF]">
              ฝ่ายสนับสนุนผู้ใช้งาน (App Support)
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#ADA0C5]">
              สำหรับแจ้งปัญหาการใช้งานแอป ปัญหาการแสดงผล หรือข้อเสนอแนะในการพัฒนา
            </p>
            <div className="mt-5 rounded-2xl border border-[#A855F7]/25 bg-[#10091F]/70 p-4 text-sm">
              <p className="text-xs text-[#ADA0C5]">ผู้พัฒนา (Developer)</p>
              <p className="mt-0.5 font-semibold text-[#F5F0FF]">
                {devName || "รอระบุชื่อผู้พัฒนาจริงในไฟล์ Config ก่อนขึ้น Production"}
              </p>
              <p className="mt-3 text-xs text-[#ADA0C5]">อีเมลฝ่าย Support</p>
              {supportEmail ? (
                <a
                  href={`mailto:${supportEmail}?subject=${encodeURIComponent(
                    `[Support] ${amethystConfig.appNameTh} (${amethystConfig.packageId})`,
                  )}`}
                  className="mt-1 inline-flex items-center gap-2 font-semibold text-[#E8C77B] hover:underline"
                >
                  <Mail className="h-4 w-4" />
                  <span>{supportEmail}</span>
                </a>
              ) : (
                <p className="mt-1 text-xs text-[#E8C77B]">
                  ยังไม่ได้ตั้งค่าอีเมล Support จริง (กำหนดผ่าน{" "}
                  <code>NEXT_PUBLIC_APP_SUPPORT_EMAIL</code> หรือ <code>lib/amethyst-config.ts</code>)
                </p>
              )}
            </div>
          </div>

          <div className="af-crystal-panel rounded-3xl p-7">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[#A855F7]/45 bg-[#10091F] text-[#D8B4FE]">
              <Shield className="h-5 w-5" />
            </span>
            <h2 className="mt-4 text-xl font-bold text-[#F5F0FF]">
              ความเป็นส่วนตัวและการลบข้อมูล (Privacy)
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#ADA0C5]">
              สำหรับคำถามด้านความเป็นส่วนตัว สิทธิเจ้าของข้อมูล หรือคำแนะนำการล้างข้อมูลบนอุปกรณ์
            </p>
            <div className="mt-5 rounded-2xl border border-[#A855F7]/25 bg-[#10091F]/70 p-4 text-sm">
              <p className="text-xs text-[#ADA0C5]">อีเมลฝ่ายความเป็นส่วนตัว</p>
              {resolvedPrivacyEmail ? (
                <a
                  href={`mailto:${resolvedPrivacyEmail}?subject=${encodeURIComponent(
                    `[Privacy] ${amethystConfig.appNameTh} (${amethystConfig.packageId})`,
                  )}`}
                  className="mt-1 inline-flex items-center gap-2 font-semibold text-[#E8C77B] hover:underline"
                >
                  <Mail className="h-4 w-4" />
                  <span>{resolvedPrivacyEmail}</span>
                </a>
              ) : (
                <p className="mt-1 text-xs text-[#E8C77B]">
                  ยังไม่ได้ตั้งค่าอีเมล Privacy จริง (กำหนดผ่าน{" "}
                  <code>NEXT_PUBLIC_APP_PRIVACY_EMAIL</code> หรือ <code>lib/amethyst-config.ts</code>)
                </p>
              )}
              <div className="mt-4 flex flex-wrap gap-3 text-xs">
                <Link
                  href="/app/privacy#delete-data"
                  className="inline-flex items-center gap-1 text-[#D8B4FE] hover:text-[#E8C77B] hover:underline"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>ดูวิธีล้างข้อมูลในเครื่อง</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Report Lottery Result Discrepancy */}
        <section className="af-crystal-panel mt-8 rounded-3xl p-7">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#E8C77B]/40 bg-[#10091F] text-[#E8C77B]">
              <AlertCircle className="h-5 w-5" />
            </span>
            <div className="flex-1">
              <h2 className="text-xl font-bold text-[#F5F0FF]">
                แจ้งรายงานข้อมูลผลสลากที่ไม่ถูกต้อง
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#ADA0C5]">
                หากท่านพบความคลาดเคลื่อนของตัวเลขผลสลากภายในแอป กรุณาระบุ{" "}
                <strong className="text-[#F5F0FF]">งวดวันที่ ประเภทของรางวัล และภาพหน้าจอ (ถ้ามี)</strong>{" "}
                ส่งมายังอีเมลฝ่าย Support เพื่อให้ทีมงานตรวจสอบการเชื่อมต่อกับ API ทันที
                และกรุณาตรวจสอบผลยืนยันกับเว็บไซต์ทางการของสำนักงานสลากกินแบ่งรัฐบาลควบคู่กันเสมอ
              </p>
              <a
                href={amethystConfig.gloUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#E8C77B] hover:underline"
              >
                <span>ตรวจสอบผลทางการที่ www.glo.or.th</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </section>

        {/* Troubleshooting FAQ */}
        <section className="mt-12" aria-labelledby="troubleshoot-heading">
          <div className="flex items-center gap-2.5">
            <HelpCircle className="h-5 w-5 text-[#E8C77B]" />
            <h2
              id="troubleshoot-heading"
              className="af-font-display text-3xl font-bold text-[#F5F0FF]"
            >
              คำถามที่พบบ่อยสำหรับการแก้ไขปัญหาเบื้องต้น
            </h2>
          </div>

          <div className="mt-6 space-y-4">
            {TROUBLESHOOT_FAQS.map((item) => (
              <div key={item.q} className="af-crystal-panel rounded-2xl p-6">
                <h3 className="text-base font-bold text-[#E8C77B] sm:text-lg">{item.q}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#ADA0C5] sm:text-base">
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
