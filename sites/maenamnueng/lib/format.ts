const dateFormatter = new Intl.DateTimeFormat("th-TH", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "Asia/Bangkok",
});

/** รองรับทั้งวันที่อย่างเดียว (YYYY-MM-DD) และ ISO เต็มจาก News Intake */
export function formatThaiDate(isoDate: string) {
  const raw = isoDate.trim();
  const date = /^\d{4}-\d{2}-\d{2}$/.test(raw)
    ? new Date(`${raw}T00:00:00+07:00`)
    : new Date(raw);
  if (Number.isNaN(date.getTime())) return raw;
  return dateFormatter.format(date);
}

export function visibleKicker(kicker: string): string {
  return /^hauy-\d+$/i.test(kicker.trim()) ? "" : kicker.trim();
}
