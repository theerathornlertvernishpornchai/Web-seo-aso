import Link from "next/link";
import { nav, site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mt-auto bg-charcoal text-ivory">
      <div className="mx-auto grid max-w-[1120px] gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="text-xs tracking-[0.18em] text-gold">คลังข้อมูลสาธารณะ</p>
          <p className="mt-3 text-3xl font-semibold">{site.name}</p>
          <p className="mt-4 max-w-sm text-sm leading-7 text-ivory/75">{site.tagline}</p>
          <p className="mt-4 max-w-md text-sm leading-7 text-ivory/75">
            ผลรางวัลที่ใช้ยืนยันตัวเลขคือประกาศของ{site.gloName} แนวทางเลขเป็นบันทึกสิ่งที่เผยแพร่แล้ว
            พร้อมแหล่งอ้างอิง
          </p>
        </div>
        <div>
          <p className="text-xs tracking-[0.18em] text-gold uppercase">แผนที่เว็บ</p>
          <ul className="mt-4 grid grid-cols-2 gap-y-2 text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-ivory/85 hover:text-gold">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs tracking-[0.18em] text-gold uppercase">แหล่งผลรางวัล</p>
          <p className="mt-4 text-sm leading-7 text-ivory/75">
            ตรวจรายการรางวัลฉบับเต็มได้ที่เว็บไซต์ของหน่วยงาน
          </p>
          <a
            href={site.gloUrl}
            className="mt-3 inline-block text-sm text-gold underline underline-offset-4"
            rel="noopener noreferrer"
            target="_blank"
          >
            {site.gloName}
          </a>
          <Link
            href="/policy"
            className="mt-4 block text-sm text-ivory/85 underline underline-offset-4 hover:text-gold"
          >
            นโยบายการเผยแพร่ข่าวและข้อมูล
          </Link>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-[1120px] px-5 py-4 text-xs text-ivory/50 sm:px-8">
          © {site.name} · ข้อมูลตัวอย่างบนหน้าแนวทางเลขและผลสลากจะถูกแทนที่เมื่อเชื่อมแหล่งจริง
        </p>
      </div>
    </footer>
  );
}
