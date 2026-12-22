import type { Metadata } from "next";
import { sacredPlaces } from "@/lib/mongkol";
import { placePhoto } from "@/lib/place-photos";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "พิกัดสายมู",
  description: `สถานที่ศักดิ์สิทธิ์สำหรับผู้อ่าน${site.name}`,
  alternates: { canonical: "/sacred-places" },
};

export default function PlacesPage() {
  return (
    <main className="news-desk mu-page">
      <div className="desk-wrap">
        <p className="desk-kicker">พิกัดสายมู</p>
        <h1>วัดและสถานที่ตามจังหวัด</h1>
        <img className="mu-banner" src="/places/wat-saman-rattanaram/wat-saman-rattanaram-01-ganesha-cover.webp" alt="พระพิฆเนศที่วัดสมานรัตนาราม" width={1280} height={903} />
        <p>รวมสถานที่ที่คนนิยมไปไหว้ ใช้ประกอบการเดินทาง ไม่รับประกันโชคลาภ</p>
        <div className="place-list">
          {sacredPlaces.map((item) => {
            const photo = placePhoto(item.slug);
            return (
              <article className="mu-card place-card" id={item.slug} key={item.slug}>
                {photo ? <img src={photo.src} alt={photo.alt} width={1400} height={900} /> : null}
                <h2>{item.name}</h2>
                <p>
                  {item.province} · {item.category} · {item.location}
                </p>
                <p>{item.summary}</p>
                <p>{item.note}</p>
                <p>
                  <a href={item.mapUrl}>เปิดแผนที่</a> · <a href={item.sourceUrl}>{item.sourceLabel}</a>
                  {photo ? (
                    <>
                      {" "}
                      · <a href={photo.creditUrl}>{photo.credit}</a>
                    </>
                  ) : null}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </main>
  );
}
