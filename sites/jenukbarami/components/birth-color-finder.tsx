"use client";

import { useState } from "react";
import { colorGuideByDay, weekdayColorGuides } from "@/lib/colors";

export function BirthColorFinder() {
  const [day, setDay] = useState("อาทิตย์");
  const [night, setNight] = useState(false);
  const guide = colorGuideByDay(day, night);

  return (
    <section className="mu-card birth-finder">
      <h2>เช็กสีวันเกิด</h2>
      <p>เลือกวันเกิดในสัปดาห์ ระบบจะแสดงสีประจำตัว สีเดช สีศรี และสีกาลกิณี โดยไม่ต้องกรอกวันเดือนปีเกิด</p>
      <div className="birth-days" role="group" aria-label="เลือกวันเกิด">
        {weekdayColorGuides.map((item) => (
          <button
            key={item.day}
            type="button"
            aria-pressed={day === item.day}
            onClick={() => {
              setDay(item.day);
              if (item.day !== "พุธ") setNight(false);
            }}
          >
            <i style={{ background: item.hex }} />
            {item.day}
          </button>
        ))}
      </div>
      {day === "พุธ" ? (
        <div className="birth-days" role="group" aria-label="ช่วงเวลาเกิดวันพุธ">
          <button type="button" aria-pressed={!night} onClick={() => setNight(false)}>
            พุธกลางวัน
          </button>
          <button type="button" aria-pressed={night} onClick={() => setNight(true)}>
            พุธกลางคืน
          </button>
        </div>
      ) : null}
      <p className="birth-swatch" style={{ background: guide.hex, color: guide.ink }}>
        สี{guide.name}
      </p>
      <h3>
        คนเกิดวัน{guide.day}
        {guide.period ?? ""} · สี{guide.name}
      </h3>
      <p>{guide.birthUse}</p>
      <p>
        สีเดช {guide.decha} · สีศรี {guide.sri} · สีกาลกิณี {guide.kalakini} · พระประจำวัน {guide.buddha}
      </p>
      <p>สีเดช ศรี และกาลกิณีใช้ลำดับทักษาที่สื่อร่วมสมัยใช้บ่อย ตารางของสื่อบางเจ้าให้สีไม่ตรงกัน จึงใช้เป็นแนวทางวัฒนธรรม</p>
    </section>
  );
}
