import Link from "next/link";
import { Logo } from "@/components/logo";
import { FooterNav } from "@/components/site-nav";
import { footerInfoNav, primaryNav } from "@/lib/nav";
import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="fbv2-foot">
      <div className="fbv2-foot-grid">
        <div className="fbv2-foot-brand">
          <Link href="/" className="fbv2-brand">
            <Logo />
            <span>
              <small>{site.nameEn}</small>
              <strong>{site.name}</strong>
            </span>
          </Link>
          <p>{site.description}</p>
        </div>

        <div>
          <p className="fbv2-foot-heading">หน้าเว็บไซต์</p>
          <FooterNav items={primaryNav} label="ส่วนของเว็บไซต์" />
        </div>

        <div>
          <p className="fbv2-foot-heading">ข้อมูลเว็บไซต์</p>
          <FooterNav items={footerInfoNav} label="ข้อมูลเว็บไซต์" />
        </div>
      </div>

      <div className="fbv2-foot-base">
        <p>© 2026 {site.name}</p>
        <p>เว็บไซต์นำเสนอข่าวสารและข้อมูลเพื่อประกอบการพิจารณาเท่านั้น ไม่รับประกันผลการออกรางวัล</p>
        <p>
          ผลรางวัลที่ใช้ยืนยันตัวเลขคือประกาศของ{" "}
          <a className="fbv2-foot-external" href={site.gloUrl} rel="noopener noreferrer">
            สำนักงานสลากกินแบ่งรัฐบาล
          </a>
        </p>
      </div>
    </footer>
  );
}
