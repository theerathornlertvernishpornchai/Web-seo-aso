import Link from "next/link";
import { BrandMark } from "@/components/brand-mark";
import { moreNav, site, toolNav } from "@/lib/site";

const mongkolLinks = [
  { href: "/auspicious-colors", label: "สีมงคล" },
  { href: "/auspicious-calendar", label: "ปฏิทิน" },
  { href: "/sacred-places", label: "พิกัดสายมู" },
  ...toolNav,
];

export function SiteFooter() {
  return (
    <footer className="mt-auto bg-charcoal text-ivory">
      <div className="mx-auto grid max-w-[1120px] gap-10 px-5 py-14 sm:px-8 md:grid-cols-4">
        <div>
          <BrandMark tone="dark" size="lg" />
          <p className="mt-4 max-w-md text-sm leading-7 text-ivory/75">
            มงคลทุกวัน รวมความเชื่อไทย เครื่องมือประจำวัน และข้อมูลสาธารณะที่ตรวจแหล่งได้ ไม่อ้างว่าเป็นเว็บไซต์ทางการ
          </p>
        </div>
        <div>
          <p className="text-xs tracking-[0.18em] text-gold uppercase">มงคล</p>
          <ul className="mt-4 grid gap-y-2 text-sm">
            {mongkolLinks.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-ivory/85 hover:text-gold">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs tracking-[0.18em] text-gold uppercase">ข้อมูล</p>
          <ul className="mt-4 grid gap-y-2 text-sm">
            <li>
              <Link href="/about" className="text-ivory/85 hover:text-gold">
                ประวัติแม่น้ำหนึ่ง
              </Link>
            </li>
            <li>
              <Link href="/gallery" className="text-ivory/85 hover:text-gold">
                คลังภาพ
              </Link>
            </li>
            <li>
              <Link href="/news" className="text-ivory/85 hover:text-gold">
                ข่าวสาร
              </Link>
            </li>
            <li>
              <Link href="/results" className="text-ivory/85 hover:text-gold">
                ผลสลาก
              </Link>
            </li>
            <li>
              <Link href="/lottery-stats" className="text-ivory/85 hover:text-gold">
                สถิติหวย
              </Link>
            </li>
            <li>
              <Link href="/dreams" className="text-ivory/85 hover:text-gold">
                ทำนายฝัน
              </Link>
            </li>
            <li>
              <Link href="/archive" className="text-ivory/85 hover:text-gold">
                ผลย้อนหลัง
              </Link>
            </li>
            <li>
              <Link href="/guides" className="text-ivory/85 hover:text-gold">
                แนวทางเลข
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-xs tracking-[0.18em] text-gold uppercase">ช่วยเหลือ</p>
          <ul className="mt-4 grid gap-y-2 text-sm">
            {moreNav
              .filter((item) =>
                ["/faq", "/privacy", "/editorial", "/credits", "/site-map", "/contact", "/policy", "/terms"].includes(
                  item.href,
                ),
              )
              .map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-ivory/85 hover:text-gold">
                    {item.label}
                  </Link>
                </li>
              ))}
            <li>
              <Link href="/search" className="text-ivory/85 hover:text-gold">
                ค้นหา
              </Link>
            </li>
            <li>
              <a href="/feed.xml" className="text-ivory/85 hover:text-gold">
                RSS ข่าวและบทความ
              </a>
            </li>
            <li>
              <a
                href={site.gloUrl}
                className="text-gold underline underline-offset-4"
                rel="noopener noreferrer"
                target="_blank"
              >
                {site.gloName}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-[1120px] px-5 py-4 text-xs text-ivory/50 sm:px-8">
          © {site.name} · ไม่อ้างว่าเป็นเว็บไซต์ทางการ · ผลรางวัลยึดประกาศของสำนักงานสลากกินแบ่งรัฐบาล
        </p>
      </div>
    </footer>
  );
}
