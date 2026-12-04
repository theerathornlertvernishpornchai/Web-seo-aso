const dateFormatter = new Intl.DateTimeFormat("th-TH", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "Asia/Bangkok",
});

export function formatThaiDate(isoDate: string) {
  return dateFormatter.format(new Date(`${isoDate}T00:00:00+07:00`));
}
