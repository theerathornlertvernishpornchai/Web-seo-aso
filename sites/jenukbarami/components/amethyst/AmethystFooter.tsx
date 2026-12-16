import Image from "next/image";
import Link from "next/link";
import { ExternalLink, ShieldCheck } from "lucide-react";
import { amethystConfig } from "@/lib/amethyst-config";

export function AmethystFooter() {
  const devName = amethystConfig.developer.name;

  return (
    <footer className="relative border-t border-[#E8C77B]/25 bg-[#0B0617] text-[#ADA0C5]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Brand & Disclaimer */}
          <div className="lg:col-span-5">
            <Link href="/app" className="inline-flex items-center gap-3">
              <span className="h-12 w-12 overflow-hidden rounded-full border border-[#E8C77B]/50 bg-[#291844]">
                <Image
                  src={amethystConfig.assets.brandEmblem}
                  alt={amethystConfig.appNameTh}
                  width={48}
                  height={48}
                  className="h-full w-full object-cover"
                />
              </span>
              <span>
                <span className="af-font-accent block text-[10px] tracking-[0.22em] text-[#E8C77B] uppercase">
                  {amethystConfig.themeName}
                </span>
                <span className="af-font-display block text-2xl font-bold text-[#F5F0FF]">
                  {amethystConfig.appNameTh} ({amethystConfig.appNameEn})
                </span>
              </span>
            </Link>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#ADA0C5]">
              {amethystConfig.disclaimer}
            </p>
            <a
              href={amethystConfig.gloUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-[#E8C77B] hover:underline"
            >
              <span>แหล่งข้อมูลผลสลากทางการ: {amethystConfig.gloName}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Required Navigation Links */}
          <div className="lg:col-span-3">
            <h2 className="af-font-accent text-xs font-semibold tracking-[0.2em] text-[#E8C77B] uppercase">
              เมนูเว็บไซต์แอป
            </h2>
            <nav aria-label="ลิงก์ท้ายหน้า" className="mt-4 flex flex-col gap-2.5 text-sm">
              <Link href="/app" className="text-[#D8B4FE] transition hover:text-[#E8C77B]">
                Home — หน้าแรก
              </Link>
              <Link href="/app/about" className="text-[#D8B4FE] transition hover:text-[#E8C77B]">
                About — เกี่ยวกับแอปพลิเคชัน
              </Link>
              <Link href="/app/privacy" className="text-[#D8B4FE] transition hover:text-[#E8C77B]">
                Privacy Policy — นโยบายความเป็นส่วนตัว
              </Link>
              <Link href="/app/contact" className="text-[#D8B4FE] transition hover:text-[#E8C77B]">
                Contact &amp; Support — ติดต่อและช่วยเหลือ
              </Link>
            </nav>
          </div>

          {/* Compliance & Developer Info */}
          <div className="lg:col-span-4">
            <h2 className="af-font-accent text-xs font-semibold tracking-[0.2em] text-[#E8C77B] uppercase">
              ความโปร่งใสและข้อมูลผู้พัฒนา
            </h2>
            <div className="mt-4 rounded-2xl border border-[#A855F7]/25 bg-[#1C1035]/70 p-4 text-xs leading-relaxed text-[#ADA0C5]">
              <p className="flex items-start gap-2 text-[#F5F0FF]">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#E8C77B]" />
                <span>
                  ไม่มีระบบซื้อขายสลาก ไม่มีการเดิมพัน ไม่มีรางวัลเงินจริง และไม่ต้องสมัครสมาชิก
                </span>
              </p>
              <p className="mt-2.5">
                <strong className="text-[#D8B4FE]">ผู้พัฒนา:</strong>{" "}
                {devName || "รอระบุชื่อผู้พัฒนาจริงในไฟล์ Config ก่อนเผยแพร่ Production"}
              </p>
              <p className="mt-1">
                <strong className="text-[#D8B4FE]">Package ID:</strong>{" "}
                <code className="text-[#E8C77B]">{amethystConfig.packageId}</code>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[#A855F7]/20 pt-6 text-xs text-[#8273A0] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {amethystConfig.appNameTh} ({amethystConfig.appNameEn}) —{" "}
            {amethystConfig.themeName}. สงวนลิขสิทธิ์.
          </p>
          <p>เกณฑ์อายุผู้ใช้งานที่เสนอ: {amethystConfig.ageRating.proposed} • เพื่อการตรวจสอบผลสลากและความบันเทิงเท่านั้น</p>
        </div>
      </div>
    </footer>
  );
}
