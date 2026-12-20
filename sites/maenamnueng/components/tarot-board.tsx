"use client";

import { useState } from "react";
import { CopyButton } from "@/components/copy-button";
import { CardsIcon } from "@/components/icons";
import { ShareButton } from "@/components/share-button";
import { bangkokYmd, hashText, tarotCards } from "@/lib/mongkol";

export function TarotBoard() {
  const [open, setOpen] = useState(false);
  const card = tarotCards[hashText(bangkokYmd()) % tarotCards.length];
  const shareText = `ไพ่ประจำวัน: ${card.name} — ${card.meaning}. ${card.action} เป็นข้อคิดเพื่อทบทวนตัวเอง ไม่ใช่คำทำนาย`;

  return (
    <div className="v3-panel">
      <p className="leading-8 text-charcoal/80">
        ไพ่ชุดนี้ใช้เป็นสัญลักษณ์สำหรับทบทวนตัวเอง ไม่ทำนายอนาคต และไม่รับประกันผลลัพธ์
      </p>
      <button type="button" className="btn-gold mt-5" onClick={() => setOpen(true)}>
        <CardsIcon />
        เปิดไพ่วันนี้
      </button>
      {open ? (
        <div className="v3-output mt-5" aria-live="polite">
          <p className="text-sm text-charcoal/70">ไพ่ประจำวัน</p>
          <h2 className="mt-2 text-3xl font-semibold text-burgundy">{card.name}</h2>
          <p className="mt-3 text-lg leading-8">{card.meaning}</p>
          <p className="mt-3 leading-8 text-charcoal/80">{card.action}</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <CopyButton text={shareText} />
            <ShareButton title="ไพ่ประจำวัน" text={shareText} />
          </div>
        </div>
      ) : null}
      <section className="mt-8">
        <h2 className="text-2xl font-semibold text-burgundy">ไพ่ทั้งหมด {tarotCards.length} ใบ</h2>
        <ul className="mt-5 grid gap-4 md:grid-cols-2">
          {tarotCards.map((item) => (
            <li key={item.name} className="v3-card">
              <h3 className="text-xl font-semibold text-burgundy">{item.name}</h3>
              <p className="mt-2 leading-7 text-charcoal/80">{item.meaning}</p>
              <p className="mt-2 text-sm leading-7 text-charcoal/70">{item.action}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
