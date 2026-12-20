const thaiMonths = [
  "",
  "มกราคม",
  "กุมภาพันธ์",
  "มีนาคม",
  "เมษายน",
  "พฤษภาคม",
  "มิถุนายน",
  "กรกฎาคม",
  "สิงหาคม",
  "กันยายน",
  "ตุลาคม",
  "พฤศจิกายน",
  "ธันวาคม",
];

export type ParsedDrawId = {
  id: string;
  date: string;
  label: string;
  day: string;
  month: string;
  civilYear: string;
};

export function drawIdFromIsoDate(iso: string) {
  const [year, month, day] = iso.split("-");
  if (!year || !month || !day) return "";
  return `${Number(year) + 543}-${month}-${day}`;
}

export function parseDrawId(id: string): ParsedDrawId | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(id);
  if (!match) return null;
  const buddhistYear = Number(match[1]);
  const month = match[2];
  const day = match[3];
  const monthIndex = Number(month);
  const dayIndex = Number(day);
  if (buddhistYear < 2500 || monthIndex < 1 || monthIndex > 12 || dayIndex < 1 || dayIndex > 31) {
    return null;
  }
  const civilYear = String(buddhistYear - 543);
  return {
    id,
    date: `${civilYear}-${month}-${day}`,
    label: `${dayIndex} ${thaiMonths[monthIndex]} ${buddhistYear}`,
    day,
    month,
    civilYear,
  };
}
