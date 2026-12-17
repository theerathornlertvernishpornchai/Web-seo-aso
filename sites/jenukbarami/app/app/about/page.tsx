import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AlertTriangle, CheckCircle2, ExternalLink, ShieldCheck, Sparkles } from "lucide-react";
import { GoldOrnamentDivider } from "@/components/amethyst/MagicOrnaments";
import { amethystConfig } from "@/lib/amethyst-config";

export const metadata: Metadata = {
  title: "เกี่ยวกับแอปพลิเคชัน (About Us)",
  description:
    "รู้จักแนวคิด Amethyst Fortune วัตถุประสงค์การพัฒนา ฟังก์ชันจริง แหล่งข้อมูลจากสำนักงานสลากกินแบ่งรัฐบาล และข้อจำกัดของแอปเจ๊นุ๊กบารมี",
  alternates: {
    canonical: "/app/about",
  },
};

const CORE_BENEFITS = [
  "ตรวจผลสลากกินแบ่งรัฐบาลครบทุกรางวัล (รางวัลที่ 1–5, ข้างเคียง, เลขหน้า 3 ตัว, เลขท้าย 3 ตัว และเลขท้าย 2 ตัว)",
  "ตรวจสอบผลสลากย้อนหลังได้ 24 งวด พร้อมรองรับวันเลื่อนออกรางวัลจากวันหยุดนักขัตฤกษ์",
  "บันทึกหมายเลขสลากส่วนตัวในสมุดบันทึก (My Tickets) เพื่อตรวจผลพร้อมกันทั้งชุดโดยไม่ส่งข้อมูลออกนอกเครื่อง",
  "ติดตามนับถอยหลังวันออกรางวัลและตั้งเวลาแจ้งเตือนบนเครื่อง 3 ช่วงเวลาตามเขตเวลาประเทศไทย",
  "อ่านข่าวสารสลากกินแบ่งรัฐบาลที่คัดกรองเนื้อหาไม่เหมาะสมออก พร้อมเปิดอ่านต้นฉบับจากสำนักข่าว",
  "เพลิดเพลินกับ 5 กิจกรรมในวิหาร Amethyst Fortune ทั้งปฏิทินดวงดาว สถิติจากข้อมูล GLO จริง และมินิเกมออฟไลน์",
];

export default function AmethystAboutPage() {
  const devName = amethystConfig.developer.name;

  return (
    <div className="py-14 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="text-center">
          <GoldOrnamentDivider label="ABOUT JENUKBARAMI" />
          <h1 className="af-font-display mt-4 text-4xl font-bold text-[#F5F0FF] sm:text-5xl">
            เกี่ยวกับแอปพลิเคชัน{" "}
            <span className="af-gold-text">{amethystConfig.appNameTh}</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-[#ADA0C5] sm:text-lg">
            เรื่องราว แนวคิดการออกแบบ Amethyst Fortune แหล่งข้อมูลทางการ และหลักความโปร่งใสของแอปพลิเคชัน
          </p>
        </div>

        {/* Mandatory Official Non-Government Disclaimer Banner */}
        <section
          aria-label="ประกาศข้อจำกัดความรับผิดชอบ"
          className="mt-10 rounded-3xl border border-[#E8C77B]/55 bg-[#291844]/85 p-6 shadow-[0_18px_45px_rgba(5,2,14,0.65)] sm:p-8"
        >
          <div className="flex items-start gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#E8C77B]/50 bg-[#10091F] text-[#E8C77B]">
              <AlertTriangle className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-lg font-bold text-[#E8C77B] sm:text-xl">
                ประกาศสำคัญ (Non-Government Disclaimer)
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#F5F0FF] sm:text-base">
                “{amethystConfig.disclaimer}”
              </p>
              <a
                href={amethystConfig.gloUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#E8C77B] hover:underline"
              >
                <span>แหล่งข้อมูลอ้างอิงทางการ: {amethystConfig.gloUrl}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </section>

        {/* Story & Amethyst Fortune Concept */}
        <section className="mt-12 grid items-center gap-8 lg:grid-cols-12">
          <div className="af-crystal-panel rounded-3xl p-7 sm:p-9 lg:col-span-7">
            <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[#E8C77B] uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              <span>THE CONCEPT — AMETHYST FORTUNE</span>
            </span>
            <h2 className="af-font-display mt-3 text-3xl font-bold text-[#F5F0FF]">
              ผสานเครื่องมือตรวจสลากที่แม่นยำเข้ากับสุนทรียะแห่งคริสตัล
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#ADA0C5] sm:text-base">
              แอปพลิเคชัน <strong className="text-[#F5F0FF]">เจ๊นุ๊กบารมี (Jenukbarami)</strong>{" "}
              ถูกพัฒนาขึ้นเพื่อมอบประสบการณ์การตรวจสอบผลสลากกินแบ่งรัฐบาลที่ใช้งานง่าย สะดวกรวดเร็ว
              และมีความสวยงามเป็นเอกลักษณ์ ภายใต้แนวคิด{" "}
              <strong className="text-[#E8C77B]">Amethyst Fortune — อัญมณีแห่งโชคลาภ</strong>
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#ADA0C5] sm:text-base">
              เราออกแบบอินเทอร์เฟซด้วยโทนสีม่วงอเมทิสต์ลึกตัดกับรายละเอียดทองคำโบราณ
              เพื่อให้การตรวจผลสลาก การบันทึกหมายเลข และการติดตามวันออกรางวัลเป็นประสบการณ์ที่ผ่อนคลาย
              อ่านง่ายสบายตา และแตกต่างจากแอปตรวจผลทั่วไป โดยยังคงยึดมั่นในความถูกต้องของข้อมูลและเคารพความเป็นส่วนตัวของผู้ใช้งานเป็นอันดับหนึ่ง
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="af-crystal-panel af-crystal-panel--gold overflow-hidden rounded-3xl">
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src={amethystConfig.assets.heroFortune}
                  alt="งานศิลป์ธีม Amethyst Fortune ของแอปเจ๊นุ๊กบารมี"
                  fill
                  sizes="(max-width: 1024px) 100vw, 420px"
                  className="object-cover"
                />
              </div>
              <div className="flex items-center gap-4 p-5">
                <Image
                  src={amethystConfig.assets.brandEmblem}
                  alt={`ตราสัญลักษณ์ ${amethystConfig.appNameTh}`}
                  width={56}
                  height={56}
                  className="h-14 w-14 rounded-full border border-[#E8C77B]/50 object-cover"
                />
                <div className="text-sm">
                  <p className="font-semibold text-[#F5F0FF]">
                    {amethystConfig.appNameTh} ({amethystConfig.appNameEn})
                  </p>
                  <p className="text-xs text-[#ADA0C5]">
                    Theme: {amethystConfig.themeName} • Package: {amethystConfig.packageId}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features & Benefits */}
        <section className="af-crystal-panel mt-10 rounded-3xl p-7 sm:p-9">
          <h2 className="af-font-display text-3xl font-bold text-[#F5F0FF]">
            ฟังก์ชันและประโยชน์หลักของแอปพลิเคชัน
          </h2>
          <ul className="mt-6 grid gap-3.5 sm:grid-cols-2">
            {CORE_BENEFITS.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-2xl border border-[#A855F7]/20 bg-[#10091F]/55 p-4 text-sm leading-relaxed text-[#E9E2F8]"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E8C77B]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Data Source, Developer, Privacy & Limitations */}
        <section className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="af-crystal-panel rounded-3xl p-7">
            <h2 className="text-xl font-bold text-[#E8C77B]">แหล่งข้อมูลและข้อมูลผู้พัฒนา</h2>
            <dl className="mt-4 space-y-3 text-sm text-[#ADA0C5]">
              <div>
                <dt className="font-semibold text-[#F5F0FF]">แหล่งข้อมูลผลสลาก</dt>
                <dd className="mt-1">
                  Open API ของสำนักงานสลากกินแบ่งรัฐบาล —{" "}
                  <a
                    href={amethystConfig.gloUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#E8C77B] hover:underline"
                  >
                    https://www.glo.or.th/
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-[#F5F0FF]">แหล่งข่าวสารสลาก</dt>
                <dd className="mt-1">
                  รวบรวมหัวข้อและลิงก์ผ่าน Google News RSS เพื่อเปิดอ่านจากสำนักข่าวต้นฉบับโดยตรง
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-[#F5F0FF]">ผู้พัฒนา (Developer)</dt>
                <dd className="mt-1">
                  {devName ||
                    "ยังไม่ได้ระบุชื่อผู้พัฒนาใน Config (เจ้าของโปรเจกต์จะกำหนดชื่อจริงก่อนนำขึ้น Production)"}
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-[#F5F0FF]">เกณฑ์อายุผู้ใช้งานที่เสนอ</dt>
                <dd className="mt-1">
                  {amethystConfig.ageRating.proposed} — {amethystConfig.ageRating.note}
                </dd>
              </div>
            </dl>
          </div>

          <div className="af-crystal-panel rounded-3xl p-7">
            <h2 className="flex items-center gap-2 text-xl font-bold text-[#E8C77B]">
              <ShieldCheck className="h-5 w-5" />
              <span>ความเป็นส่วนตัวและข้อจำกัดของแอป</span>
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#ADA0C5]">
              <li>
                • <strong className="text-[#F5F0FF]">ไม่มีการซื้อขายหรือพนัน:</strong>{" "}
                แอปไม่จำหน่ายสลาก ไม่รับเดิมพัน ไม่มีระบบฝาก–ถอนเงิน และไม่โฆษณาเว็บพนัน
              </li>
              <li>
                • <strong className="text-[#F5F0FF]">ความบันเทิงเท่านั้น:</strong>{" "}
                กิจกรรมพยากรณ์ (Amethyst Oracle, Mystic Cards) ปฏิทินสีมงคล และมินิเกม Crystal Match
                จัดทำเพื่อความบันเทิง ไม่สามารถทำนายหรือรับประกันผลสลากได้
              </li>
              <li>
                • <strong className="text-[#F5F0FF]">ข้อมูลอยู่บนเครื่องผู้ใช้:</strong>{" "}
                ไม่ต้องสมัครสมาชิก หมายเลขสลากและการตั้งค่าเก็บใน Local Storage บนอุปกรณ์เท่านั้น
              </li>
              <li>
                • <strong className="text-[#F5F0FF]">การยืนยันผลรางวัล:</strong>{" "}
                ผลรางวัลที่มีผลทางกฎหมายคือประกาศอย่างเป็นทางการของสำนักงานสลากกินแบ่งรัฐบาลเท่านั้น
              </li>
            </ul>
            <div className="mt-6 flex flex-wrap gap-3 text-sm">
              <Link href="/app/privacy" className="text-[#E8C77B] hover:underline">
                อ่าน Privacy Policy →
              </Link>
              <Link href="/app/contact" className="text-[#D8B4FE] hover:underline">
                ติดต่อ &amp; ช่วยเหลือ →
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
