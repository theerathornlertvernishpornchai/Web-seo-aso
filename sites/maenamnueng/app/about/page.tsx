import Image from "next/image";
import { Breadcrumbs, JsonLd, PageIntro } from "@/components/editorial";
import { Container } from "@/components/ui";
import { profile } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl, site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "ประวัติและข้อมูล",
  description:
    "ข้อมูลสาธารณะของแม่น้ำหนึ่ง บทบาทในการเผยแพร่ข่าวและแนวทางเลข และหลักการตรวจแหล่งที่มาบนเว็บนี้",
  path: "/about",
});

export default function AboutPage() {
  return (
    <Container className="pb-12 sm:pb-16">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ProfilePage",
          name: `ประวัติ${site.name}`,
          url: absoluteUrl("/about"),
          mainEntity: {
            "@type": "Person",
            name: site.name,
            alternateName: site.nameEn,
            description: profile.summary,
            image: absoluteUrl(site.portrait),
            jobTitle: profile.role,
          },
        }}
      />
      <Breadcrumbs items={[{ href: "/", label: "หน้าแรก" }, { label: "ประวัติ" }]} />
      <div className="mt-8 grid items-start gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <figure>
          <Image
            src={site.portrait}
            alt={site.portraitAlt}
            width={840}
            height={840}
            sizes="(min-width: 1024px) 360px, 100vw"
            className="h-auto w-full border border-gold"
          />
          <figcaption className="mt-3 text-sm text-charcoal/60">{profile.role}</figcaption>
        </figure>
        <div>
          <PageIntro
            eyebrow="ข้อมูลสาธารณะ"
            title={site.name}
            lede={profile.summary}
          />
          <dl className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="border-t border-gold pt-3">
              <dt className="text-xs tracking-[0.16em] text-gold uppercase">ชื่อที่เผยแพร่</dt>
              <dd className="mt-1">{site.name}</dd>
            </div>
            <div className="border-t border-gold pt-3">
              <dt className="text-xs tracking-[0.16em] text-gold uppercase">ชื่อภาษาอังกฤษ</dt>
              <dd className="mt-1">{site.nameEn}</dd>
            </div>
            <div className="border-t border-gold pt-3 sm:col-span-2">
              <dt className="text-xs tracking-[0.16em] text-gold uppercase">ขอบเขตของหน้านี้</dt>
              <dd className="mt-1 leading-7 text-charcoal/80">
                หน้าประวัติบอกบทบาทสาธารณะและวิธีอ่านข้อมูลบนเว็บ ข้อเท็จจริงส่วนบุคคลอื่นจะถูกเติมเมื่อกองบรรณาธิการมีแหล่งยืนยันแล้วเท่านั้น
              </dd>
            </div>
          </dl>
        </div>
      </div>

      <section className="mt-14">
        <h2 className="text-2xl font-semibold text-burgundy">หลักการที่ใช้นำเสนอข้อมูล</h2>
        <ol className="mt-6 grid gap-6 md:grid-cols-2">
          {profile.principles.map((item, index) => (
            <li key={item.title} className="border-t border-burgundy pt-4">
              <p className="text-xs tracking-[0.18em] text-gold">0{index + 1}</p>
              <h3 className="mt-2 text-xl font-medium">{item.title}</h3>
              <p className="mt-2 leading-7 text-charcoal/80">{item.text}</p>
            </li>
          ))}
        </ol>
      </section>
    </Container>
  );
}
