const thaiMonths = [
  "ม.ค.",
  "ก.พ.",
  "มี.ค.",
  "เม.ย.",
  "พ.ค.",
  "มิ.ย.",
  "ก.ค.",
  "ส.ค.",
  "ก.ย.",
  "ต.ค.",
  "พ.ย.",
  "ธ.ค.",
];

export function visibleKicker(kicker: string): string {
  return /^hauy-\d+$/i.test(kicker.trim()) ? "" : kicker.trim();
}

export function formatThaiDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  const day = date.getDate();
  const month = thaiMonths[date.getMonth()] ?? "";
  const year = date.getFullYear() + 543;
  return `${day} ${month} ${year}`;
}

export function formatThaiDateTime(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  const time = date.toLocaleTimeString("th-TH", { hour: "2-digit", minute: "2-digit" });
  return `เผยแพร่: ${formatThaiDate(iso)} เวลา ${time} น.`;
}
