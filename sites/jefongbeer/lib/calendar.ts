import { bangkokYmd, formatThaiFullDate } from "./mongkol";

export type HolyDayKind = "wan-phra" | "special";

export type HolyDayInfo = {
  lunar: string;
  short: string;
  festival?: string;
  kind: HolyDayKind;
};

type HolyDayInput = {
  lunar: string;
  festival?: string;
  kind?: HolyDayKind;
};

function shortLunar(lunar: string) {
  const match = lunar.match(/^(ขึ้น|แรม)\s*(\d+)\s*ค่ำ/);
  return match ? `${match[1]} ${match[2]}` : lunar;
}

function day({ lunar, festival, kind = "wan-phra" }: HolyDayInput): HolyDayInfo {
  return {
    lunar,
    short: shortLunar(lunar),
    festival,
    kind,
  };
}

export const holyDays: Record<string, HolyDayInfo> = {
  "2026-01-03": day({ lunar: "ขึ้น 15 ค่ำ เดือนยี่" }),
  "2026-01-11": day({ lunar: "แรม 8 ค่ำ เดือนยี่" }),
  "2026-01-18": day({ lunar: "แรม 15 ค่ำ เดือนยี่" }),
  "2026-01-26": day({ lunar: "ขึ้น 8 ค่ำ เดือน 3" }),
  "2026-02-02": day({ lunar: "ขึ้น 15 ค่ำ เดือน 3" }),
  "2026-02-10": day({ lunar: "แรม 8 ค่ำ เดือน 3" }),
  "2026-02-16": day({ lunar: "แรม 14 ค่ำ เดือน 3" }),
  "2026-02-24": day({ lunar: "ขึ้น 8 ค่ำ เดือน 4" }),
  "2026-03-03": day({ lunar: "ขึ้น 15 ค่ำ เดือน 4", festival: "วันมาฆบูชา" }),
  "2026-03-11": day({ lunar: "แรม 8 ค่ำ เดือน 4" }),
  "2026-03-18": day({ lunar: "แรม 15 ค่ำ เดือน 4" }),
  "2026-03-26": day({ lunar: "ขึ้น 8 ค่ำ เดือน 5" }),
  "2026-04-02": day({ lunar: "ขึ้น 15 ค่ำ เดือน 5" }),
  "2026-04-10": day({ lunar: "แรม 8 ค่ำ เดือน 5" }),
  "2026-04-16": day({ lunar: "แรม 14 ค่ำ เดือน 5" }),
  "2026-04-24": day({ lunar: "ขึ้น 8 ค่ำ เดือน 6" }),
  "2026-05-01": day({ lunar: "ขึ้น 15 ค่ำ เดือน 6" }),
  "2026-05-09": day({ lunar: "แรม 8 ค่ำ เดือน 6" }),
  "2026-05-16": day({ lunar: "แรม 15 ค่ำ เดือน 6" }),
  "2026-05-24": day({ lunar: "ขึ้น 8 ค่ำ เดือน 7" }),
  "2026-05-31": day({ lunar: "ขึ้น 15 ค่ำ เดือน 7", festival: "วันวิสาขบูชา" }),
  "2026-06-08": day({ lunar: "แรม 8 ค่ำ เดือน 7", festival: "วันอัฏฐมีบูชา" }),
  "2026-06-14": day({ lunar: "แรม 14 ค่ำ เดือน 7" }),
  "2026-06-22": day({ lunar: "ขึ้น 8 ค่ำ เดือน 8" }),
  "2026-06-29": day({ lunar: "ขึ้น 15 ค่ำ เดือน 8" }),
  "2026-07-07": day({ lunar: "แรม 8 ค่ำ เดือน 8" }),
  "2026-07-14": day({ lunar: "แรม 15 ค่ำ เดือน 8" }),
  "2026-07-22": day({ lunar: "ขึ้น 8 ค่ำ เดือน 8 หลัง" }),
  "2026-07-29": day({ lunar: "ขึ้น 15 ค่ำ เดือน 8 หลัง", festival: "วันอาสาฬหบูชา" }),
  "2026-07-30": day({ lunar: "แรม 1 ค่ำ เดือน 8 หลัง", festival: "วันเข้าพรรษา", kind: "special" }),
  "2026-08-06": day({ lunar: "แรม 8 ค่ำ เดือน 8 หลัง" }),
  "2026-08-13": day({ lunar: "แรม 15 ค่ำ เดือน 8 หลัง" }),
  "2026-08-21": day({ lunar: "ขึ้น 8 ค่ำ เดือน 9" }),
  "2026-08-28": day({ lunar: "ขึ้น 15 ค่ำ เดือน 9" }),
  "2026-09-05": day({ lunar: "แรม 8 ค่ำ เดือน 9" }),
  "2026-09-11": day({ lunar: "แรม 14 ค่ำ เดือน 9" }),
  "2026-09-19": day({ lunar: "ขึ้น 8 ค่ำ เดือน 10" }),
  "2026-09-26": day({ lunar: "ขึ้น 15 ค่ำ เดือน 10" }),
  "2026-10-04": day({ lunar: "แรม 8 ค่ำ เดือน 10" }),
  "2026-10-11": day({ lunar: "แรม 15 ค่ำ เดือน 10" }),
  "2026-10-19": day({ lunar: "ขึ้น 8 ค่ำ เดือน 11" }),
  "2026-10-26": day({ lunar: "ขึ้น 15 ค่ำ เดือน 11", festival: "วันออกพรรษา" }),
  "2026-11-03": day({ lunar: "แรม 8 ค่ำ เดือน 11" }),
  "2026-11-09": day({ lunar: "แรม 14 ค่ำ เดือน 11" }),
  "2026-11-17": day({ lunar: "ขึ้น 8 ค่ำ เดือน 12" }),
  "2026-11-24": day({ lunar: "ขึ้น 15 ค่ำ เดือน 12", festival: "วันลอยกระทง" }),
  "2026-12-02": day({ lunar: "แรม 8 ค่ำ เดือน 12" }),
  "2026-12-09": day({ lunar: "แรม 15 ค่ำ เดือน 12" }),
  "2026-12-17": day({ lunar: "ขึ้น 8 ค่ำ เดือนอ้าย" }),
  "2026-12-24": day({ lunar: "ขึ้น 15 ค่ำ เดือนอ้าย" }),
  "2027-01-01": day({ lunar: "แรม 8 ค่ำ เดือนอ้าย" }),
  "2027-01-07": day({ lunar: "แรม 14 ค่ำ เดือนอ้าย" }),
  "2027-01-15": day({ lunar: "ขึ้น 8 ค่ำ เดือนยี่" }),
  "2027-01-22": day({ lunar: "ขึ้น 15 ค่ำ เดือนยี่" }),
  "2027-01-30": day({ lunar: "แรม 8 ค่ำ เดือนยี่" }),
  "2027-02-06": day({ lunar: "แรม 15 ค่ำ เดือนยี่" }),
  "2027-02-14": day({ lunar: "ขึ้น 8 ค่ำ เดือน 3" }),
  "2027-02-21": day({ lunar: "ขึ้น 15 ค่ำ เดือน 3", festival: "วันมาฆบูชา" }),
  "2027-03-01": day({ lunar: "แรม 8 ค่ำ เดือน 3" }),
  "2027-03-07": day({ lunar: "แรม 14 ค่ำ เดือน 3" }),
  "2027-03-15": day({ lunar: "ขึ้น 8 ค่ำ เดือน 4" }),
  "2027-03-22": day({ lunar: "ขึ้น 15 ค่ำ เดือน 4" }),
  "2027-03-30": day({ lunar: "แรม 8 ค่ำ เดือน 4" }),
  "2027-04-06": day({ lunar: "แรม 15 ค่ำ เดือน 4" }),
  "2027-04-14": day({ lunar: "ขึ้น 8 ค่ำ เดือน 5" }),
  "2027-04-21": day({ lunar: "ขึ้น 15 ค่ำ เดือน 5" }),
  "2027-04-29": day({ lunar: "แรม 8 ค่ำ เดือน 5" }),
  "2027-05-05": day({ lunar: "แรม 14 ค่ำ เดือน 5" }),
  "2027-05-13": day({ lunar: "ขึ้น 8 ค่ำ เดือน 6" }),
  "2027-05-20": day({ lunar: "ขึ้น 15 ค่ำ เดือน 6", festival: "วันวิสาขบูชา" }),
  "2027-05-28": day({ lunar: "แรม 8 ค่ำ เดือน 6", festival: "วันอัฏฐมีบูชา" }),
  "2027-06-04": day({ lunar: "แรม 15 ค่ำ เดือน 6" }),
  "2027-06-12": day({ lunar: "ขึ้น 8 ค่ำ เดือน 7" }),
  "2027-06-19": day({ lunar: "ขึ้น 15 ค่ำ เดือน 7" }),
  "2027-06-27": day({ lunar: "แรม 8 ค่ำ เดือน 7" }),
  "2027-07-03": day({ lunar: "แรม 14 ค่ำ เดือน 7" }),
  "2027-07-11": day({ lunar: "ขึ้น 8 ค่ำ เดือน 8" }),
  "2027-07-18": day({ lunar: "ขึ้น 15 ค่ำ เดือน 8", festival: "วันอาสาฬหบูชา" }),
  "2027-07-19": day({ lunar: "แรม 1 ค่ำ เดือน 8", festival: "วันเข้าพรรษา", kind: "special" }),
  "2027-07-26": day({ lunar: "แรม 8 ค่ำ เดือน 8" }),
  "2027-08-02": day({ lunar: "แรม 15 ค่ำ เดือน 8" }),
  "2027-08-10": day({ lunar: "ขึ้น 8 ค่ำ เดือน 9" }),
  "2027-08-17": day({ lunar: "ขึ้น 15 ค่ำ เดือน 9" }),
  "2027-08-25": day({ lunar: "แรม 8 ค่ำ เดือน 9" }),
  "2027-08-31": day({ lunar: "แรม 14 ค่ำ เดือน 9" }),
  "2027-09-08": day({ lunar: "ขึ้น 8 ค่ำ เดือน 10" }),
  "2027-09-15": day({ lunar: "ขึ้น 15 ค่ำ เดือน 10" }),
  "2027-09-23": day({ lunar: "แรม 8 ค่ำ เดือน 10" }),
  "2027-09-30": day({ lunar: "แรม 15 ค่ำ เดือน 10" }),
  "2027-10-08": day({ lunar: "ขึ้น 8 ค่ำ เดือน 11" }),
  "2027-10-15": day({ lunar: "ขึ้น 15 ค่ำ เดือน 11", festival: "วันออกพรรษา" }),
  "2027-10-23": day({ lunar: "แรม 8 ค่ำ เดือน 11" }),
  "2027-10-29": day({ lunar: "แรม 14 ค่ำ เดือน 11" }),
  "2027-11-06": day({ lunar: "ขึ้น 8 ค่ำ เดือน 12" }),
  "2027-11-13": day({ lunar: "ขึ้น 15 ค่ำ เดือน 12", festival: "วันลอยกระทง" }),
  "2027-11-21": day({ lunar: "แรม 8 ค่ำ เดือน 12" }),
  "2027-11-28": day({ lunar: "แรม 15 ค่ำ เดือน 12" }),
  "2027-12-06": day({ lunar: "ขึ้น 8 ค่ำ เดือนอ้าย" }),
  "2027-12-13": day({ lunar: "ขึ้น 15 ค่ำ เดือนอ้าย" }),
  "2027-12-21": day({ lunar: "แรม 8 ค่ำ เดือนอ้าย" }),
  "2027-12-27": day({ lunar: "แรม 14 ค่ำ เดือนอ้าย" }),
};

export const calendarSources = [
  {
    label: "วันพระ 2569 — Thai PBS NOW",
    href: "https://www.thaipbs.or.th/now/content/564524",
    note: "รายการวันพระปี 2569 ครบ 12 เดือน พร้อมขึ้นแรม และคำอธิบายวันธรรมสวนะ",
  },
  {
    label: "วันพระ 2570 — MyHora",
    href: "https://myhora.com/calendar/buddhist-2570.aspx",
    note: "ปฏิทินวันพระปี 2570 ตามจันทรคติไทย รวมวันมาฆบูชา วิสาขบูชา อาสาฬหบูชา เข้าพรรษา ออกพรรษา และลอยกระทง",
  },
] as const;

export const calendarFestivals = [
  {
    id: "magha",
    name: "วันมาฆบูชา",
    lunar: "ขึ้น 15 ค่ำ เดือน 3",
    dates: { 2569: "2026-03-03", 2570: "2027-02-21" },
    summary:
      "วันสำคัญทางพระพุทธศาสนาที่ระลึกถึงการประชุมพระอรหันต์ 1,250 รูป ซึ่งมาประชุมพร้อมกันโดยมิได้นัดหมาย และพระพุทธเจ้าทรงแสดงโอวาทปาติโมกข์",
  },
  {
    id: "visakha",
    name: "วันวิสาขบูชา",
    lunar: "ขึ้น 15 ค่ำ เดือน 6",
    dates: { 2569: "2026-05-31", 2570: "2027-05-20" },
    summary:
      "วันคล้ายวันประสูติ ตรัสรู้ และปรินิพพานของพระพุทธเจ้า ตามคติที่นับทั้งสามเหตุการณ์ในวันเพ็ญเดือนวิสาขะ",
  },
  {
    id: "atthami",
    name: "วันอัฏฐมีบูชา",
    lunar: "แรม 8 ค่ำ เดือน 6",
    dates: { 2569: "2026-06-08", 2570: "2027-05-28" },
    summary:
      "วันที่ระลึกถึงการถวายพระเพลิงพระพุทธสรีระ หลังวันวิสาขบูชา 8 วัน บางปฏิทินเน้นวันนี้ชัด บางแหล่งกล่าวถึงน้อยกว่าวันสำคัญหลัก",
  },
  {
    id: "asalha",
    name: "วันอาสาฬหบูชา",
    lunar: "ขึ้น 15 ค่ำ เดือน 8",
    dates: { 2569: "2026-07-29", 2570: "2027-07-18" },
    summary:
      "วันที่ระลึกถึงปฐมเทศนา ธัมมจักกัปปวัตตนสูตร และการเกิดขึ้นของพระรัตนตรัยครบองค์สาม คือ พระพุทธ พระธรรม และพระสงฆ์",
  },
  {
    id: "lent-start",
    name: "วันเข้าพรรษา",
    lunar: "แรม 1 ค่ำ หลังวันอาสาฬหบูชา",
    dates: { 2569: "2026-07-30", 2570: "2027-07-19" },
    summary:
      "วันที่พระสงฆ์อธิษฐานอยู่ประจำที่ตลอด 3 เดือนในฤดูฝน เป็นวันสำคัญทางศาสนา แต่มิใช่วันพระ เพราะตรงกับแรม 1 ค่ำ",
  },
  {
    id: "lent-end",
    name: "วันออกพรรษา",
    lunar: "ขึ้น 15 ค่ำ เดือน 11",
    dates: { 2569: "2026-10-26", 2570: "2027-10-15" },
    summary:
      "วันสิ้นสุดการจำพรรษาของพระสงฆ์ ตรงกับวันเพ็ญเดือน 11 และเป็นวันพระตามปฏิทินจันทรคติ",
  },
  {
    id: "loy-krathong",
    name: "วันลอยกระทง",
    lunar: "ขึ้น 15 ค่ำ เดือน 12",
    dates: { 2569: "2026-11-24", 2570: "2027-11-13" },
    summary:
      "ประเพณีไทยในคืนวันเพ็ญเดือน 12 ผู้คนนิยมลอยกระทงเพื่อขอขมาและแสดงความเคารพต่อแม่น้ำ เป็นวัฒนธรรมที่อยู่คู่กับวันพระของเดือนนั้น",
  },
] as const;

export const wanPhraPractices = [
  {
    title: "ไปวัดตามกำลัง",
    text: "หลายคนไปทำบุญ ตักบาตร ถวายสังฆทาน หรือฟังธรรมที่วัดใกล้บ้าน หากไปไม่ได้ การสวดมนต์หรือนั่งสงบที่บ้านก็ทำได้",
  },
  {
    title: "รักษาศีลตามที่รับไหว",
    text: "วันธรรมดามักสมาทานศีล 5 ส่วนวันพระบางคนสมาทานศีล 8 หรืออุโบสถศีล เลือกตามความพร้อมของตนเอง ไม่ควรกดดันผู้อื่น",
  },
  {
    title: "ฟังธรรมและทบทวนใจ",
    text: "คำว่าธรรมสวนะหมายถึงการฟังธรรม ใช้วันนี้ทบทวนการพูด การกระทำ และสิ่งที่อยากปรับปรุงในการดำเนินชีวิต",
  },
  {
    title: "ทำบุญโดยไม่ต้องใช้จ่ายมาก",
    text: "การให้ทานมีได้ทั้งเงิน สิ่งของ แรงงาน และเวลา การช่วยงานวัดหรือชุมชนก็เป็นบุญตามกำลัง ไม่จำเป็นต้องจัดชุดใหญ่",
  },
] as const;

export const calendarFaqs = [
  {
    question: "วันพระคือวันอะไร",
    answer:
      "วันพระหรือวันธรรมสวนะคือวันที่พุทธศาสนิกชนนิยมไปวัดเพื่อฟังธรรม ทำบุญ และรักษาศีล ตามปฏิทินจันทรคติไทย มักตรงกับขึ้น 8 ค่ำ ขึ้น 15 ค่ำ แรม 8 ค่ำ และแรม 14 หรือ 15 ค่ำ",
  },
  {
    question: "ทำไมบางเดือนวันพระเป็นแรม 14 ค่ำ",
    answer:
      "เดือนจันทรคติมีทั้งเดือนเต็มและเดือนขาด เดือนขาดมีข้างแรม 14 วัน จึงถือเอาแรม 14 ค่ำเป็นวันพระแทนแรม 15 ค่ำ",
  },
  {
    question: "วันเข้าพรรษาเป็นวันพระหรือไม่",
    answer:
      "วันเข้าพรรษาตรงกับแรม 1 ค่ำ หลังวันอาสาฬหบูชา จึงเป็นวันสำคัญทางศาสนา แต่มิใช่วันพระ ปฏิทินนี้แสดงวันนี้แยกจากวันพระทั่วไป",
  },
  {
    question: "เดือน 8 หลังคืออะไร",
    answer:
      "ปีที่มีอธิกมาสจะเพิ่มเดือน 8 อีกหน เรียกว่าเดือน 8 หลัง ปี 2569 มีเดือน 8 หลัง จึงมีวันอาสาฬหบูชาและเข้าพรรษาช้ากว่าปีปกติ ส่วนปี 2570 เป็นปีปกติ จึงไม่มีเดือน 8 หลัง",
  },
  {
    question: "วันพระควรทำอะไรบ้าง",
    answer:
      "ทำได้ตามกำลัง เช่น ไปวัด ตักบาตร รักษาศีล สวดมนต์ ฟังธรรม หรือช่วยงานส่วนรวม หากติดภารกิจ การตั้งใจไม่เบียดเบียนผู้อื่นในวันนั้นก็เป็นการปฏิบัติที่ทำได้",
  },
  {
    question: "ข้อมูลในหน้านี้มาจากไหน",
    answer:
      "วันพระปี 2569 อ้างอิงรายการของ Thai PBS NOW ส่วนปี 2570 อ้างอิงปฏิทินวันพระของ MyHora หากหน่วยงานศาสนาหรือปฏิทินหลวงประกาศต่างจากนี้ ให้ยึดประกาศล่าสุดเป็นหลัก",
  },
  {
    question: "วันหวยออกดูจากไหน และผลรางวัลมาจากไหน",
    answer:
      "วันออกสลากในปฏิทินนี้ดึงจากรายการงวดของสำนักงานสลากกินแบ่งรัฐบาล ผลรางวัลของงวดที่ประกาศแล้วก็ดึงจากแหล่งเดียวกัน หากงวดยังไม่ออก ปฏิทินจะแสดงเฉพาะวันหวยออกและยังไม่มีผล",
  },
] as const;

export function holyDayLabel(info: HolyDayInfo) {
  return info.festival ? `${info.festival} · ${info.lunar}` : info.lunar;
}

export function holyDayShortLabel(info: HolyDayInfo) {
  return info.festival ? info.festival.replace(/^วัน/, "") : info.short;
}

export function daysUntil(date: string, from = bangkokYmd()) {
  const start = Date.parse(`${from}T00:00:00+07:00`);
  const end = Date.parse(`${date}T00:00:00+07:00`);
  return Math.round((end - start) / 86_400_000);
}

export function formatCalendarDate(date: string) {
  return formatThaiFullDate(new Date(`${date}T12:00:00+07:00`));
}

export function markedDay(date: string) {
  const info = holyDays[date];
  if (!info) return null;
  return {
    date,
    ...info,
    label: holyDayLabel(info),
    display: formatCalendarDate(date),
    daysUntil: daysUntil(date),
  };
}

export function nextHolyDay(from = bangkokYmd()) {
  const next = Object.keys(holyDays)
    .filter((key) => key >= from && holyDays[key]?.kind === "wan-phra")
    .sort()[0];
  if (!next) return null;
  return markedDay(next);
}

export function nextMarkedDay(from = bangkokYmd()) {
  const next = Object.keys(holyDays)
    .filter((key) => key >= from)
    .sort()[0];
  if (!next) return null;
  return markedDay(next);
}

export function upcomingMarkedDays(from = bangkokYmd(), limit = 8) {
  return Object.keys(holyDays)
    .filter((key) => key >= from)
    .sort()
    .slice(0, limit)
    .map((date) => markedDay(date))
    .filter((item) => item !== null);
}

export function holyDaysInMonth(year: number, monthIndex: number) {
  const prefix = `${year}-${String(monthIndex + 1).padStart(2, "0")}-`;
  return Object.keys(holyDays)
    .filter((key) => key.startsWith(prefix))
    .sort()
    .map((date) => markedDay(date))
    .filter((item) => item !== null);
}

export function holyDaysInYear(year: number) {
  const prefix = `${year}-`;
  return Object.keys(holyDays)
    .filter((key) => key.startsWith(prefix))
    .sort()
    .map((date) => {
      const info = holyDays[date];
      return {
        date,
        ...info,
        label: holyDayLabel(info),
        display: formatCalendarDate(date),
      };
    });
}

export function monthHasHolyData(year: number, monthIndex: number) {
  return holyDaysInMonth(year, monthIndex).length > 0;
}

export function daysUntilLabel(days: number) {
  if (days === 0) return "วันนี้";
  if (days === 1) return "พรุ่งนี้";
  return `อีก ${days} วัน`;
}
