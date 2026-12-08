import { site } from "@/lib/site";

export default function HomePage() {
  return (
    <main className="banner">
      <div className="banner-inner">
        <p className="kicker">{site.domain}</p>
        <h1>{site.name}</h1>
        <hr className="rule" />
        <p className="lede">หน้าของ{site.name} แยกจากแม่น้ำหนึ่ง โทนน้ำเงินกับทอง</p>
      </div>
    </main>
  );
}
