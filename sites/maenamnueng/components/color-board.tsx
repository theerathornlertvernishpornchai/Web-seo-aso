"use client";

import { useState } from "react";
import { CopyButton } from "@/components/copy-button";
import { CalendarIcon } from "@/components/icons";
import { ShareButton } from "@/components/share-button";
import { colorGuideByDay, weekdayColorGuides } from "@/lib/colors";
import { bangkokWeekdayIndex, formatThaiFullDate } from "@/lib/mongkol";

export function ColorBoard() {
  const todayIndex = bangkokWeekdayIndex();
  const [selected, setSelected] = useState(() => todayIndex);
  const guide = weekdayColorGuides[selected] ?? weekdayColorGuides[0];
  const isToday = selected === todayIndex;
  const shareText = `สีประจำวัน${guide.day}: สี${guide.name} — ความเชื่อเรื่องสีประจำวัน ไม่ใช่การรับประกันโชคลาภ`;

  return (
    <div className="v3-panel">
      <p className="text-sm text-charcoal/70">{formatThaiFullDate()}</p>
      <div className="v3-pills mt-3" role="group" aria-label="เลือกวัน">
        {weekdayColorGuides.map((item, index) => (
          <button
            key={item.day}
            type="button"
            className="v3-pill"
            aria-pressed={selected === index}
            onClick={() => setSelected(index)}
          >
            <span className="v3-pill-dot" style={{ background: item.hex }} aria-hidden="true" />
            {item.day}
          </button>
        ))}
      </div>
      <div className="v3-color-display" style={{ background: guide.hex, color: guide.ink }}>
        สี{guide.name}
      </div>
      <p className="text-sm font-semibold text-gold">{isToday ? "สีประจำวันนี้" : `สีประจำวัน${guide.day}`}</p>
      <h2 className="mt-2 text-2xl font-semibold text-burgundy">
        วัน{guide.day} · สี{guide.name}
      </h2>
      <p className="mt-3 leading-8 text-charcoal/80">{guide.weekdayUse}</p>
      <p className="mt-2 text-sm leading-7 text-charcoal/70">โทนที่แหล่งอื่นอาจใช้แทน: {guide.alsoCalled}</p>
      <ul className="color-wear mt-4">
        {guide.wear.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <dl className="color-meta mt-5">
        <div>
          <dt>ดาวประจำวัน</dt>
          <dd>{guide.planet}</dd>
        </div>
        <div>
          <dt>สีวันเกิดชุดเดียวกัน</dt>
          <dd>สี{guide.name}</dd>
        </div>
        <div>
          <dt>พระประจำวันเกิด</dt>
          <dd>{guide.buddha}</dd>
        </div>
      </dl>
      <p className="mt-4 leading-8 text-charcoal/80">
        ลองใช้สี{guide.name} เป็นองค์ประกอบเสื้อผ้าหรือของใช้ตามความชอบ สีเป็นส่วนหนึ่งของประเพณี
        ไม่ใช่หลักฐานว่าจะทำให้เกิดโชคลาภ
      </p>
      <div className="mt-5 flex flex-wrap gap-3">
        <CopyButton text={shareText} label="คัดลอกสีวันนี้" />
        <ShareButton title="สีมงคลประจำวัน" text={shareText} />
        <a href="/auspicious-calendar" className="btn-ghost">
          <CalendarIcon />
          ดูวันพระ
        </a>
      </div>
    </div>
  );
}

export function BirthColorFinder() {
  const [day, setDay] = useState("อาทิตย์");
  const [night, setNight] = useState(false);
  const guide = colorGuideByDay(day, night);
  const shareText = `สีวันเกิด${guide.period ? `วัน${guide.day}${guide.period}` : `วัน${guide.day}`}: สี${guide.name} · สีกาลกิณีตามทักษา ${guide.kalakini} — เป็นความเชื่อ ไม่ใช่การรับประกันผล`;

  return (
    <div className="v3-panel">
      <h2 className="text-2xl font-semibold text-burgundy">เช็กสีวันเกิด</h2>
      <p className="mt-3 leading-8 text-charcoal/80">
        เลือกวันเกิดในสัปดาห์ ระบบจะแสดงสีประจำตัว สีที่ตำราทักษานิยมใช้ และสีกาลกิณี โดยไม่ต้องกรอกวันเดือนปีเกิด
      </p>
      <div className="v3-pills mt-4" role="group" aria-label="เลือกวันเกิด">
        {weekdayColorGuides.map((item) => (
          <button
            key={item.day}
            type="button"
            className="v3-pill"
            aria-pressed={day === item.day}
            onClick={() => {
              setDay(item.day);
              if (item.day !== "พุธ") setNight(false);
            }}
          >
            <span className="v3-pill-dot" style={{ background: item.hex }} aria-hidden="true" />
            {item.day}
          </button>
        ))}
      </div>
      {day === "พุธ" ? (
        <div className="v3-pills mt-3" role="group" aria-label="ช่วงเวลาเกิดวันพุธ">
          <button type="button" className="v3-pill" aria-pressed={!night} onClick={() => setNight(false)}>
            พุธกลางวัน
          </button>
          <button type="button" className="v3-pill" aria-pressed={night} onClick={() => setNight(true)}>
            พุธกลางคืน
          </button>
        </div>
      ) : null}
      <div className="v3-color-display" style={{ background: guide.hex, color: guide.ink }}>
        สี{guide.name}
      </div>
      <h3 className="text-xl font-semibold text-burgundy">
        คนเกิดวัน{guide.day}
        {guide.period ? guide.period : ""} · สี{guide.name}
      </h3>
      <p className="mt-3 leading-8 text-charcoal/80">{guide.birthUse}</p>
      <dl className="color-meta mt-5">
        <div>
          <dt>สีเดชที่ตำรานิยม</dt>
          <dd>{guide.decha}</dd>
        </div>
        <div>
          <dt>สีศรีที่ตำรานิยม</dt>
          <dd>{guide.sri}</dd>
        </div>
        <div>
          <dt>สีกาลกิณีที่ตำรานิยม</dt>
          <dd>{guide.kalakini}</dd>
        </div>
        <div>
          <dt>พระประจำวันเกิด</dt>
          <dd>{guide.buddha}</dd>
        </div>
      </dl>
      <p className="mt-4 text-sm leading-7 text-charcoal/70">
        สีเดช ศรี และกาลกิณีในหน้านี้คำนวณจากลำดับทักษาที่สื่อร่วมสมัยใช้บ่อย ตารางของสื่อบางเจ้าให้สีไม่ตรงกัน
        จึงใช้เป็นแนวทางวัฒนธรรม ไม่ใช่กฎที่ต้องทำตาม
      </p>
      <div className="mt-5 flex flex-wrap gap-3">
        <CopyButton text={shareText} label="คัดลอกสีวันเกิด" />
        <ShareButton title="สีมงคลวันเกิด" text={shareText} />
      </div>
    </div>
  );
}
