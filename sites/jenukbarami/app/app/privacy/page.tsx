import type { Metadata } from "next";
import Link from "next/link";
import { ExternalLink, ShieldCheck } from "lucide-react";
import { amethystConfig } from "@/lib/amethyst-config";

export const metadata: Metadata = {
  title: "นโยบายความเป็นส่วนตัว (Privacy Policy)",
  description:
    "นโยบายความเป็นส่วนตัวของแอปพลิเคชันเจ๊นุ๊กบารมี (Jenukbarami — Amethyst Fortune) และเว็บไซต์แนะนำแอป อ้างอิงจากการจัดการข้อมูลจริงใน Source Code",
  alternates: {
    canonical: "/app/privacy",
  },
};

const TOC_ITEMS = [
  { id: "identity", label: "1. ข้อมูลแอปพลิเคชันและผู้พัฒนา" },
  { id: "scope", label: "2. ขอบเขตของนโยบาย" },
  { id: "data-access", label: "3. ประเภทข้อมูลที่เข้าถึงหรือจัดเก็บ" },
  { id: "local-storage", label: "4. ข้อมูลที่บันทึกภายในเครื่อง (Local Storage)" },
  { id: "external-api", label: "5. การเรียกใช้งาน API และบริการภายนอก" },
  { id: "cookies-analytics", label: "6. Cookies และ Analytics" },
  { id: "purpose", label: "7. วัตถุประสงค์ของการประมวลผลข้อมูล" },
  { id: "third-party", label: "8. การเปิดเผยข้อมูลแก่บุคคลที่สาม" },
  { id: "security", label: "9. การรักษาความปลอดภัยของข้อมูล" },
  { id: "retention", label: "10. ระยะเวลาการจัดเก็บข้อมูล" },
  { id: "delete-data", label: "11. วิธีล้างหรือลบข้อมูลในเครื่อง" },
  { id: "user-rights", label: "12. สิทธิของผู้ใช้งาน" },
  { id: "children", label: "13. นโยบายเกี่ยวกับเด็กและเยาวชน" },
  { id: "changes-contact", label: "14. การเปลี่ยนแปลงนโยบายและช่องทางติดต่อ" },
];

export default function AmethystPrivacyPage() {
  const devName = amethystConfig.developer.name;
  const privacyEmail =
    amethystConfig.developer.privacyEmail || amethystConfig.developer.supportEmail;

  return (
    <div className="bg-[#10091F] py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Clean Legal Header (Zero Distracting Animation) */}
        <header className="border-b border-[#E8C77B]/25 pb-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E8C77B]/40 bg-[#1C1035] px-3.5 py-1 text-xs font-semibold text-[#E8C77B]">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>PRIVACY POLICY • GOOGLE PLAY &amp; APP STORE COMPLIANT</span>
          </div>
          <h1 className="mt-4 text-3xl font-bold text-[#F5F0FF] sm:text-4xl">
            นโยบายความเป็นส่วนตัว — แอปพลิเคชัน {amethystConfig.appNameTh} ({amethystConfig.appNameEn})
          </h1>
          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#ADA0C5]">
            <span>
              <strong className="text-[#F5F0FF]">วันที่มีผลบังคับใช้:</strong>{" "}
              {amethystConfig.policyDates.effectiveDate}
            </span>
            <span>
              <strong className="text-[#F5F0FF]">วันที่ปรับปรุงล่าสุด:</strong>{" "}
              {amethystConfig.policyDates.lastUpdated}
            </span>
            <span>
              <strong className="text-[#F5F0FF]">Package ID:</strong>{" "}
              <code className="text-[#E8C77B]">{amethystConfig.packageId}</code>
            </span>
          </div>
        </header>

        {/* Two-Column Legal Layout: Sticky TOC + Readable Document */}
        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          {/* Table of Contents */}
          <aside className="lg:col-span-4">
            <nav
              aria-label="สารบัญนโยบายความเป็นส่วนตัว"
              className="rounded-2xl border border-[#A855F7]/25 bg-[#1C1035]/90 p-5 lg:sticky lg:top-24"
            >
              <p className="text-xs font-bold tracking-[0.18em] text-[#E8C77B] uppercase">
                สารบัญ (Table of Contents)
              </p>
              <ol className="mt-3 space-y-2 text-sm">
                {TOC_ITEMS.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="block rounded-lg px-2.5 py-1.5 text-[#D8B4FE] transition hover:bg-[#291844] hover:text-[#E8C77B]"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>

          {/* Main Policy Document */}
          <article className="af-legal-doc space-y-10 rounded-2xl border border-[#A855F7]/25 bg-[#180E2D] p-6 sm:p-9 lg:col-span-8">
            <section id="identity">
              <h2>1. ข้อมูลแอปพลิเคชันและผู้พัฒนา</h2>
              <p>
                นโยบายความเป็นส่วนตัวฉบับนี้อธิบายแนวทางการเข้าถึง จัดเก็บ และประมวลผลข้อมูลของแอปพลิเคชัน{" "}
                <strong>
                  {amethystConfig.appNameTh} ({amethystConfig.appNameEn}) — {amethystConfig.themeName}
                </strong>{" "}
                (Package ID: <code>{amethystConfig.packageId}</code>) รวมถึงเว็บไซต์แนะนำแอปพลิเคชันนี้
              </p>
              <ul>
                <li>
                  <strong>ชื่อผู้พัฒนา:</strong>{" "}
                  {devName ||
                    "รอระบุชื่อผู้พัฒนาจริงในไฟล์ Config ก่อนเผยแพร่บน Google Play และ App Store"}
                </li>
                <li>
                  <strong>สถานะความเกี่ยวข้องกับหน่วยงานรัฐ:</strong> {amethystConfig.disclaimer}
                </li>
              </ul>
            </section>

            <section id="scope">
              <h2>2. ขอบเขตของนโยบาย</h2>
              <p>
                นโยบายนี้ครอบคลุมการใช้งานทั้งในตัวแอปพลิเคชันบนอุปกรณ์เคลื่อนที่ (Android / iOS)
                และหน้าเว็บไซต์แนะนำแอปพลิเคชันภายใต้เส้นทาง <code>/app</code>
                โดยเขียนขึ้นตามพฤติกรรมการทำงานจริงของ Source Code ปัจจุบัน
                เพื่อให้สอดคล้องกับประกาศ Google Play Data Safety และ Apple App Privacy
              </p>
            </section>

            <section id="data-access">
              <h2>3. ประเภทข้อมูลที่เข้าถึงหรือจัดเก็บ</h2>
              <p>
                ปัจจุบันแอปพลิเคชัน <strong>ไม่มีระบบสมัครสมาชิกหรือเข้าสู่ระบบ (No User Account)</strong>{" "}
                และไม่มีการขอเก็บข้อมูลส่วนบุคคลที่ระบุตัวตนได้โดยตรง เช่น ชื่อ–นามสกุล เลขบัตรประชาชน
                หมายเลขโทรศัพท์ อีเมล รูปภาพ รายชื่อผู้ติดต่อ หรือพิกัดตำแหน่ง GPS
              </p>
              <h3>สิทธิ์การเข้าถึงอุปกรณ์ (Device Permissions)</h3>
              <ul>
                <li>
                  <strong>การเชื่อมต่ออินเทอร์เน็ต (INTERNET):</strong> ใช้เพื่อดึงข้อมูลผลสลากกินแบ่งรัฐบาลจาก
                  GLO และข่าวสารสลากกินแบ่งรัฐบาลผ่าน RSS
                </li>
                <li>
                  <strong>การแจ้งเตือนในเครื่อง (Local Notifications — ตามความสมัครใจ):</strong>{" "}
                  ขออนุญาตเฉพาะเมื่อผู้ใช้เปิดใช้งานสวิตช์การแจ้งเตือนวันออกรางวัลด้วยตนเอง
                  และทำงานแบบตั้งเวลาบนอุปกรณ์ (Local Schedule)
                </li>
              </ul>
            </section>

            <section id="local-storage">
              <h2>4. ข้อมูลที่บันทึกภายในเครื่องผู้ใช้ (Local Storage)</h2>
              <p>
                ข้อมูลการใช้งานทั้งหมดที่ผู้ใช้สร้างหรือตั้งค่าภายในแอปถูกจัดเก็บไว้ในพื้นที่หน่วยความจำภายในอุปกรณ์
                (<code>localStorage</code> ภายใต้คำนำหน้า <code>jenukbarami:</code>) เท่านั้น
                โดยไม่มีการส่งข้อมูลเหล่านี้ขึ้นไปยังเซิร์ฟเวอร์ของผู้พัฒนา:
              </p>
              <ul>
                <li>
                  <strong>หมายเลขสลากที่ผู้ใช้บันทึก (My Tickets):</strong> เลขสลาก 6 หลัก งวดวันที่
                  จำนวนใบ และบันทึกช่วยจำส่วนตัว (<code>jenukbarami:my-tickets:v1</code>)
                </li>
                <li>
                  <strong>การตั้งค่าการแจ้งเตือน:</strong> สถานะเปิด–ปิดการแจ้งเตือนวันออกรางวัลทั้ง 3 ช่วงเวลา
                  (<code>jenukbarami:notifications:v1</code>)
                </li>
                <li>
                  <strong>การตั้งค่าเสียง:</strong> สถานะเปิด–ปิดเสียงเอฟเฟกต์คริสตัล (
                  <code>jenukbarami:sound:enabled:v1</code>)
                </li>
                <li>
                  <strong>ข้อมูลกิจกรรมและคะแนนมินิเกม:</strong> ผลกิจกรรมประจำวันของ Amethyst Oracle
                  และ Mystic Cards รวมถึงคะแนนสูงสุด (High Score) ของมินิเกม Crystal Match
                </li>
                <li>
                  <strong>แคชข้อมูลชั่วคราว:</strong> แคชผลสลากกินแบ่งรัฐบาล (
                  <code>jenukbarami:glo:v1:*</code>) และแคชข่าวสาร RSS (
                  <code>jenukbarami:news:rss:v1</code>) เพื่อช่วยให้เปิดดูได้รวดเร็วและรองรับการใช้งานเมื่อสัญญาณอ่อน
                </li>
              </ul>
            </section>

            <section id="external-api">
              <h2>5. การเรียกใช้งาน API และบริการภายนอก</h2>
              <p>
                จากการตรวจสอบ Source Code ของแอปพลิเคชัน ปัจจุบันแอปมีการเชื่อมต่อเครือข่ายออกไปยังบริการภายนอกเฉพาะรายการต่อไปนี้เท่านั้น:
              </p>
              <ul>
                <li>
                  <strong>สำนักงานสลากกินแบ่งรัฐบาล (GLO Open API):</strong> เชื่อมต่อไปยัง{" "}
                  <code>https://www.glo.or.th/api</code> เพื่อดึงผลสลากงวดล่าสุดและผลสลากย้อนหลังตามวันที่ที่ผู้ใช้เลือก
                </li>
                <li>
                  <strong>Google News RSS:</strong> เชื่อมต่อไปยัง <code>https://news.google.com/rss</code>{" "}
                  เพื่อดึงหัวข้อและลิงก์ข่าวสารที่เกี่ยวข้องกับสลากกินแบ่งรัฐบาล
                </li>
                <li>
                  <strong>Google Fonts (ในตัวแอป):</strong> โหลดแบบอักษรสำหรับแสดงผลภาษาไทย
                  (ส่วนเว็บไซต์ Next.js นี้ใช้การโฮสต์ฟอนต์แบบ Self-hosted ผ่าน Next.js Font Optimization)
                </li>
              </ul>
              <h3>ข้อมูลทางเทคนิคที่อาจถูกประมวลผลโดยผู้ให้บริการโครงสร้างพื้นฐาน</h3>
              <p>
                เมื่ออุปกรณ์ของท่านเชื่อมต่ออินเทอร์เน็ตเพื่อดึงข้อมูลจากปลายทางภายนอก (GLO, Google News RSS)
                หรือเปิดเข้าชมเว็บไซต์นี้ผ่านผู้ให้บริการโฮสติ้ง/CDN
                ระบบเครือข่ายอาจประมวลผลข้อมูลทางเทคนิคตามมาตรฐานโปรโตคอลอินเทอร์เน็ต เช่น หมายเลข IP Address,
                User-Agent, เวลาที่เรียกใช้งาน และบันทึกการทำงานของเซิร์ฟเวอร์ (Server Logs)
                เพื่อการส่งมอบข้อมูลและความปลอดภัยของระบบ ซึ่งอยู่ภายใต้นโยบายความเป็นส่วนตัวของผู้ให้บริการปลายทางนั้น ๆ
              </p>
              <p className="mt-2 text-sm text-[#ADA0C5]">
                <em>
                  หมายเหตุจากการตรวจสอบโค้ด: ปัจจุบันแอปยังไม่ได้ติดตั้ง SDK ด้านการวิเคราะห์พฤติกรรมหรือโฆษณา
                  (เช่น Firebase Analytics, AdMob หรือ Crashlytics) ใน Dependencies ของโปรเจกต์
                  หากมีการเปิดใช้บริการแจ้งเตือนแบบ Push หรือบริการคลาวด์เพิ่มเติมในอนาคต
                  ผู้พัฒนาจะปรับปรุงนโยบายฉบับนี้และประกาศ Data Safety ให้สอดคล้องก่อนเผยแพร่เวอร์ชันนั้นเสมอ
                </em>
              </p>
            </section>

            <section id="cookies-analytics">
              <h2>6. การใช้งาน Cookies และ Analytics</h2>
              <p>
                ปัจจุบันเว็บไซต์แนะนำแอปพลิเคชัน (<code>/app/*</code>) และตัวแอปพลิเคชัน{" "}
                <strong>ไม่มีการใช้งาน Cookies เพื่อการติดตามโฆษณา (Advertising Cookies)</strong>{" "}
                และไม่ได้ติดตั้งเครื่องมือวิเคราะห์พฤติกรรมของบุคคลที่สาม (Third-Party Analytics)
              </p>
            </section>

            <section id="purpose">
              <h2>7. วัตถุประสงค์ของการประมวลผลข้อมูล</h2>
              <ul>
                <li>แสดงผลสลากกินแบ่งรัฐบาล ตรวจสอบรางวัล และคำนวณสถิติย้อนหลังตามคำร้องขอของผู้ใช้</li>
                <li>บันทึกหมายเลขสลาก การตั้งค่าเสียง การแจ้งเตือน และคะแนนมินิเกมไว้บนอุปกรณ์ของผู้ใช้เอง</li>
                <li>จัดส่งการแจ้งเตือนวันออกรางวัลบนอุปกรณ์ตามช่วงเวลาที่ผู้ใช้เปิดใช้งาน</li>
                <li>ปรับปรุงเสถียรภาพและแสดงผลข่าวสารสลากกินแบ่งรัฐบาลให้ถูกต้อง</li>
              </ul>
            </section>

            <section id="third-party">
              <h2>8. การเปิดเผยข้อมูลแก่บุคคลที่สาม</h2>
              <p>
                ผู้พัฒนา <strong>ไม่ขาย ไม่ให้เช่า และไม่แลกเปลี่ยนข้อมูลของผู้ใช้งาน</strong> แก่บุคคลที่สาม
                หมายเลขสลากที่ผู้ใช้บันทึกในสมุดบันทึก (My Tickets) จะไม่ถูกส่งไปยังบุคคลที่สามหรือเซิร์ฟเวอร์ภายนอก
                กรณีที่ผู้ใช้กดลิงก์ข่าวสารเพื่อเปิดอ่านบนเว็บไซต์สำนักข่าวต้นฉบับหรือเว็บไซต์สำนักงานสลากกินแบ่งรัฐบาล
                การเข้าชมเว็บไซต์ภายนอกนั้นจะอยู่ภายใต้นโยบายความเป็นส่วนตัวของเว็บไซต์ปลายทาง
              </p>
            </section>

            <section id="security">
              <h2>9. การรักษาความปลอดภัยของข้อมูล</h2>
              <ul>
                <li>การเชื่อมต่อ API ภายนอกและการเข้าชมเว็บไซต์เมื่อเผยแพร่จริงดำเนินการผ่านโปรโตคอล HTTPS (TLS)</li>
                <li>ข้อมูลส่วนตัวของผู้ใช้ (เช่น สมุดสลาก) ถูกจัดเก็บเฉพาะในอุปกรณ์ของผู้ใช้ ลดความเสี่ยงการรั่วไหลจากฐานข้อมูลกลาง</li>
                <li>ผู้ใช้ควรรักษาความปลอดภัยของอุปกรณ์ส่วนตัว เช่น การตั้งรหัสล็อกหน้าจอ เพื่อป้องกันบุคคลอื่นเข้าถึงข้อมูลบนเครื่อง</li>
              </ul>
            </section>

            <section id="retention">
              <h2>10. ระยะเวลาการจัดเก็บข้อมูล</h2>
              <ul>
                <li>
                  <strong>ข้อมูลที่ผู้ใช้บันทึกเอง</strong> (My Tickets, การตั้งค่า, คะแนนสูงสุด):
                  จัดเก็บบนเครื่องผู้ใช้จนกว่าผู้ใช้จะสั่งลบข้อมูลในแอป หรือถอนการติดตั้งแอปพลิเคชัน
                </li>
                <li>
                  <strong>แคชผลสลากและข่าวสาร:</strong> ระบบมีอายุแคชอัตโนมัติ (2–15 นาทีสำหรับงวดล่าสุดและข่าวสาร,
                  30 วันสำหรับผลสลากงวดย้อนหลัง) และผู้ใช้สามารถสั่งล้างออกได้ทันที
                </li>
              </ul>
            </section>

            <section id="delete-data">
              <h2>11. วิธีล้างหรือลบข้อมูล</h2>
              <p>
                เนื่องจากแอปพลิเคชันไม่มีระบบบัญชีผู้ใช้หรือฐานข้อมูลบัญชีบนเซิร์ฟเวอร์
                ท่านสามารถลบข้อมูลทั้งหมดที่แอปบันทึกไว้ได้ด้วยตนเองตลอดเวลาดังนี้:
              </p>
              <ul>
                <li>
                  <strong>วิธีที่ 1 (ภายในแอป):</strong> เปิดเมนู <em>ตั้งค่า &amp; ข้อมูลแอป</em> → เลือกแท็บ{" "}
                  <em>ความเป็นส่วนตัว</em> → กดปุ่ม <strong>“ล้างข้อมูลที่บันทึกในเครื่องทั้งหมด”</strong>{" "}
                  ระบบจะลบข้อมูลภายใต้ <code>jenukbarami:*</code> ออกจากเครื่องทันที
                </li>
                <li>
                  <strong>วิธีที่ 2 (ผ่านระบบปฏิบัติการ):</strong> ล้างพื้นที่จัดเก็บข้อมูล (Clear Storage / Clear Data)
                  ของแอปในการตั้งค่าอุปกรณ์ หรือถอนการติดตั้งแอปพลิเคชัน
                </li>
              </ul>
            </section>

            <section id="user-rights">
              <h2>12. สิทธิของผู้ใช้งาน</h2>
              <p>
                ผู้ใช้งานมีสิทธิในการรับทราบแนวทางการจัดการข้อมูล ควบคุมการเปิด–ปิดสิทธิ์การแจ้งเตือนบนอุปกรณ์
                ลบข้อมูลทั้งหมดที่บันทึกไว้ในเครื่องได้ด้วยตนเองทุกเมื่อ
                รวมถึงสอบถามข้อสงสัยเกี่ยวกับความเป็นส่วนตัวผ่านช่องทางติดต่อของผู้พัฒนา
              </p>
            </section>

            <section id="children">
              <h2>13. ข้อมูลเกี่ยวกับเด็กและเยาวชน</h2>
              <p>
                แอปพลิเคชันนี้เสนอเกณฑ์กลุ่มผู้ใช้งานที่{" "}
                <strong>{amethystConfig.ageRating.proposed}</strong>{" "}
                เนื่องจากเนื้อหาเกี่ยวข้องกับการตรวจสอบผลสลากกินแบ่งรัฐบาล (แม้จะไม่มีระบบซื้อขายสลากหรือการเดิมพันใด ๆ)
                แอปไม่ได้มุ่งเป้าหมายไปยังเด็กอายุต่ำกว่า 13 ปี และไม่มีการเก็บรวบรวมข้อมูลส่วนบุคคลของเด็กไว้บนเซิร์ฟเวอร์
              </p>
            </section>

            <section id="changes-contact">
              <h2>14. การเปลี่ยนแปลงนโยบายและช่องทางติดต่อผู้พัฒนา</h2>
              <p>
                ผู้พัฒนาอาจปรับปรุงนโยบายความเป็นส่วนตัวฉบับนี้เพื่อให้สอดคล้องกับการพัฒนาฟีเจอร์ใหม่หรือข้อกำหนดทางกฎหมายและนโยบายของ
                Google Play / Apple App Store โดยจะระบุ “วันที่ปรับปรุงล่าสุด” ไว้ที่ส่วนบนของหน้านี้เสมอ
              </p>
              <div className="mt-4 rounded-xl border border-[#E8C77B]/35 bg-[#10091F]/80 p-4 text-sm">
                <p>
                  <strong className="text-[#E8C77B]">ช่องทางติดต่อเรื่องความเป็นส่วนตัว:</strong>{" "}
                  {privacyEmail ? (
                    <a href={`mailto:${privacyEmail}`} className="text-[#F5F0FF] underline">
                      {privacyEmail}
                    </a>
                  ) : (
                    <span className="text-[#ADA0C5]">
                      รอระบุอีเมลจริงในไฟล์ Config ก่อนเผยแพร่บน Store
                    </span>
                  )}
                </p>
                <p className="mt-2 flex flex-wrap items-center gap-4">
                  <Link href="/app/contact" className="text-[#D8B4FE] hover:text-[#E8C77B] hover:underline">
                    ไปที่หน้า Contact &amp; Support →
                  </Link>
                  <a
                    href={amethystConfig.gloUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#E8C77B] hover:underline"
                  >
                    <span>สำนักงานสลากกินแบ่งรัฐบาล (GLO)</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </p>
              </div>
            </section>
          </article>
        </div>
      </div>
    </div>
  );
}
