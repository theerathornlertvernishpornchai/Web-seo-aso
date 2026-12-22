import Link from "next/link";
import { DeferredImage } from "@/components/deferred-image";
import { io } from "next/cache";
import { nextHolyDay } from "@/lib/calendar";
import {
  cardArt,
  formatThaiFullDate,
  todayColor,
  todayQuote,
} from "@/lib/mongkol";

export async function DailyDashboard() {
  await io();
  const color = todayColor();
  const holy = nextHolyDay();
  const quote = todayQuote();

  return (
    <section className="v3-daily" aria-label="มงคลประจำวัน">
      <Link href="/auspicious-colors" className="v3-daily-card is-color">
        <span className="v3-daily-visual">
          <DeferredImage
            src={cardArt.colors.src}
            alt={cardArt.colors.alt}
            className="v3-daily-img"
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
          />
          <span className="v3-color-disc" style={{ background: color.hex }} aria-hidden />
        </span>
        <span className="v3-daily-info">
          <span className="v3-daily-label">สีประจำวัน</span>
          <span className="v3-daily-title">
            วัน{color.day} · สี{color.name}
          </span>
          <span className="v3-daily-meta">{formatThaiFullDate()}</span>
          <span className="v3-daily-action">
            เช็กสีวันเกิด <span aria-hidden="true">↗</span>
          </span>
        </span>
      </Link>

      <Link href="/auspicious-calendar" className="v3-daily-card is-moon">
        <span className="v3-daily-visual">
          <DeferredImage
            src={cardArt.calendar.src}
            alt={cardArt.calendar.alt}
            className="v3-daily-img"
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
          />
        </span>
        <span className="v3-daily-info">
          <span className="v3-daily-label">วันพระถัดไป</span>
          <span className="v3-daily-title">{holy ? holy.display : "ตรวจสอบปฏิทิน"}</span>
          {holy ? <span className="v3-daily-meta">{holy.label}</span> : null}
          <span className="v3-daily-action">
            เปิดปฏิทิน <span aria-hidden="true">↗</span>
          </span>
        </span>
      </Link>

      <Link href="/horoscope" className="v3-daily-card is-thought">
        <span className="v3-daily-visual">
          <DeferredImage
            src={cardArt.reflection.src}
            alt={cardArt.reflection.alt}
            className="v3-daily-img is-reflection"
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "25% center" }}
          />
        </span>
        <span className="v3-daily-info">
          <span className="v3-daily-label">ข้อคิดวันนี้</span>
          <span className="v3-daily-title">{quote}</span>
          <span className="v3-daily-action">
            อ่านข้อคิด <span aria-hidden="true">↗</span>
          </span>
        </span>
      </Link>
    </section>
  );
}
