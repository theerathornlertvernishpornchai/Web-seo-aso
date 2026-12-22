export type AboutSource = {
  id: string;
  outlet: string;
  topic: string;
  dateIso: string;
  dateLabel: string;
  url: string;
};

export type AboutFact = {
  label: string;
  value: string;
  sourceIds: string[];
};

export type AboutTimelineEvent = {
  dateIso: string;
  dateLabel: string;
  title: string;
  detail: string;
  sourceIds: string[];
};

export const aboutVerifiedIso = "2026-12-20";
export const aboutVerifiedLabel = "20 ธันวาคม 2569";

export const aboutSources: AboutSource[] = [
  {
    id: "komchadluek-484096",
    outlet: "คมชัดลึก",
    topic: "เลข 35 และ 935 ก่อนงวด 16 กันยายน 2564 และไลฟ์สดวันที่ 8 กันยายน 2564",
    dateIso: "2021-09-17",
    dateLabel: "17 ก.ย. 2564",
    url: "https://www.komchadluek.net/hot-social/484096",
  },
  {
    id: "brighttv-warning",
    outlet: "Bright TV",
    topic: "คลิปเตือนเรื่องเลขปลอมที่ใช้ชื่อเจ๊ฟองเบียร์",
    dateIso: "2021-09-19",
    dateLabel: "19 ก.ย. 2564",
    url: "https://www.brighttv.co.th/social-news/huay-jefongbeer-warning",
  },
  {
    id: "komchadluek-485078",
    outlet: "คมชัดลึก",
    topic: "เพจหน้าตาคล้ายกันสองเพจก่อนงวด 1 ตุลาคม 2564",
    dateIso: "2021-10-01",
    dateLabel: "1 ต.ค. 2564",
    url: "https://www.komchadluek.net/kom-lifestyle/485078",
  },
  {
    id: "dbd-0725564002109",
    outlet: "ข้อมูลทะเบียนนิติบุคคล (companyth.com)",
    topic: "บริษัท เจ้ฟองเบียร์ 888 จำกัด เลขทะเบียน 0725564002109",
    dateIso: "2021-10-11",
    dateLabel: "จดทะเบียน 11 ต.ค. 2564",
    url: "https://companyth.com/company/0725564002109",
  },
  {
    id: "thairath-2289974",
    outlet: "ไทยรัฐ",
    topic: "เลขท้ายสองตัว 92 งวด 17 มกราคม 2565 และไลฟ์ระหว่างออกรางวัล",
    dateIso: "2022-01-17",
    dateLabel: "17 ม.ค. 2565",
    url: "https://www.thairath.co.th/lottery/news/2289974",
  },
  {
    id: "siamrath-2565",
    outlet: "สยามรัฐ",
    topic: "ย้อนถึงเลขท้ายสองตัวที่ตรงในงวดก่อนหน้า",
    dateIso: "2022-02-01",
    dateLabel: "1 ก.พ. 2565",
    url: "https://siamrath.co.th/variety/3382069c-f683-495b-a0f8-5b6a0cb3933f",
  },
  {
    id: "siamrath-สามเจ้าแม่",
    outlet: "สยามรัฐ",
    topic: "จัดเจ๊ฟองเบียร์เป็นหนึ่งในสามเจ้าแม่ใบ้หวยที่ถูกพูดถึงก่อนงวด 17 กุมภาพันธ์ 2565",
    dateIso: "2022-02-16",
    dateLabel: "16 ก.พ. 2565",
    url: "https://siamrath.co.th/variety/cbbc065d-caba-438c-aa68-323d68471d64",
  },
  {
    id: "komchadluek-515605",
    outlet: "คมชัดลึก",
    topic: "โพสต์ขอโทษผู้ติดตามหลังแนวทางไม่เข้าหลายงวด",
    dateIso: "2022-05-19",
    dateLabel: "19 พ.ค. 2565",
    url: "https://www.komchadluek.net/hot-social/515605",
  },
  {
    id: "thaiger-712689",
    outlet: "Thaiger",
    topic: "งานไหว้ครูบวงสรวงประจำปี 2565 จัดโดยบริษัท เจ้ฟองเบียร์ 888 จำกัด",
    dateIso: "2022-11-21",
    dateLabel: "21 พ.ย. 2565",
    url: "https://thethaiger.com/th/news/712689/",
  },
  {
    id: "dailynews-1890036",
    outlet: "เดลินิวส์",
    topic: "ไลฟ์วันที่ 13 มกราคม 2566 ที่เปิดภาพในโทรศัพท์ให้เห็นก่อนงวด 17 มกราคม 2566",
    dateIso: "2023-01-13",
    dateLabel: "13 ม.ค. 2566",
    url: "https://www.dailynews.co.th/news/1890036/",
  },
  {
    id: "mekkhala-profile",
    outlet: "เมขลา",
    topic: "สถิติจากข่าว 116 งวด และข่าวไทยรัฐเรื่องแผงสลากในชัยนาท",
    dateIso: "2026-10-28",
    dateLabel: "28 ต.ค. 2569",
    url: "https://mekkhala.com/บทความ/profile-jae-fong-beer",
  },
  {
    id: "postjung-1745489",
    outlet: "โพสต์จัง",
    topic: "ใบแนวทางและเลขธูปสำหรับงวด 17 ธันวาคม 2569",
    dateIso: "2026-12-12",
    dateLabel: "12 ธ.ค. 2569",
    url: "https://postjung.com/lotto/1745489",
  },
];

export const aboutFacts: AboutFact[] = [
  {
    label: "ชื่อที่สื่อใช้",
    value: "เจ๊ฟองเบียร์ และเจ๊ฟองเบียร์ 888",
    sourceIds: ["komchadluek-484096", "komchadluek-515605"],
  },
  {
    label: "เป็นที่รู้จักจาก",
    value: "การให้แนวทางเลขสลากกินแบ่งรัฐบาลผ่านเพจเฟซบุ๊กและไลฟ์สด",
    sourceIds: ["komchadluek-485078", "mekkhala-profile"],
  },
  {
    label: "ข่าวแรกที่พบ",
    value: "กันยายน 2564 หลังงวด 16 กันยายน 2564",
    sourceIds: ["komchadluek-484096"],
  },
  {
    label: "บริษัทที่สื่อเชื่อมโยง",
    value: "บริษัท เจ้ฟองเบียร์ 888 จำกัด จดทะเบียน 11 ตุลาคม 2564",
    sourceIds: ["dbd-0725564002109", "thaiger-712689"],
  },
];

export const aboutWithheld = "ชื่อจริง วันเกิด ที่อยู่ และเรื่องส่วนตัวอื่น ๆ";

export const aboutTimeline: AboutTimelineEvent[] = [
  {
    dateIso: "2021-09-08",
    dateLabel: "8 ก.ย. 2564",
    title: "ไลฟ์สดให้แนวทางงวด 16 กันยายน 2564",
    detail: "คมชัดลึกรายงานตามคำชี้แจงของเจ้าตัวว่าเลขชุดนี้ให้ไว้ในไลฟ์สดตั้งแต่วันที่ 8 กันยายน",
    sourceIds: ["komchadluek-484096"],
  },
  {
    dateIso: "2021-09-16",
    dateLabel: "16 ก.ย. 2564",
    title: "รางวัลที่ 1 ลงท้ายด้วย 935",
    detail: "รางวัลที่ 1 คือ 070935 ซึ่งสามตัวท้ายและสองตัวท้ายตรงกับเลข 935 และ 35 ที่สื่อรายงานว่าเธอให้ไว้",
    sourceIds: ["komchadluek-484096"],
  },
  {
    dateIso: "2021-09-19",
    dateLabel: "19 ก.ย. 2564",
    title: "โพสต์คลิปเตือนเลขปลอม",
    detail: "หลังชื่อเริ่มดัง มีเลขที่อ้างชื่อเธอแพร่ในโซเชียล เจ้าตัวจึงโพสต์คลิปชี้แจงว่าเลขที่เห็นก่อนหน้านั้นเป็นของปลอม",
    sourceIds: ["brighttv-warning"],
  },
  {
    dateIso: "2021-10-01",
    dateLabel: "1 ต.ค. 2564",
    title: "สื่อเตือนเรื่องเพจหน้าตาคล้ายกัน",
    detail: "คมชัดลึกพบเพจที่หน้าตาแทบเหมือนกันสองเพจ เพจหนึ่งมีหมื่นกว่าไลค์ อีกเพจมี 7 แสนกว่าไลค์ในตอนนั้น",
    sourceIds: ["komchadluek-485078"],
  },
  {
    dateIso: "2021-10-11",
    dateLabel: "11 ต.ค. 2564",
    title: "จดทะเบียนบริษัท เจ้ฟองเบียร์ 888 จำกัด",
    detail: "ทุนจดทะเบียน 2,000,000 บาท วัตถุประสงค์คือผลิตและขายสินค้าอุปโภคบริโภคทางออนไลน์",
    sourceIds: ["dbd-0725564002109"],
  },
  {
    dateIso: "2021-11-16",
    dateLabel: "16 พ.ย. 2564",
    title: "เลขชุดนี้ขายหมดที่แผงสลากชัยนาท",
    detail: "เมขลาอ้างข่าวไทยรัฐว่าแผงสลากในตัวเมืองชัยนาทขายเลขของเจ๊ฟองเบียร์หมด เพราะงวดก่อนมีคนถูกจากเลขชุดนั้น",
    sourceIds: ["mekkhala-profile"],
  },
  {
    dateIso: "2022-01-17",
    dateLabel: "17 ม.ค. 2565",
    title: "เลขท้ายสองตัว 92",
    detail: "ไทยรัฐรายงานว่าเลขท้ายสองตัวออก 92 ตรงกับเลขที่แนะไว้ และเธอไลฟ์ระหว่างออกรางวัล สยามรัฐย้อนถึงงวดนี้อีกครั้งในต้นเดือนกุมภาพันธ์",
    sourceIds: ["thairath-2289974", "siamrath-2565"],
  },
  {
    dateIso: "2022-05-19",
    dateLabel: "19 พ.ค. 2565",
    title: "โพสต์ขอโทษผู้ติดตาม",
    detail: "เธอโพสต์ในเพจว่าแนวทางไม่เข้าหลายงวดติดต่อกัน ขอโทษผู้ที่ตามเลขแล้วผิดหวัง และบอกว่าช่วงนั้นยังไม่ต้องตาม",
    sourceIds: ["komchadluek-515605"],
  },
  {
    dateIso: "2022-11-20",
    dateLabel: "20–21 พ.ย. 2565",
    title: "งานไหว้ครูบวงสรวงประจำปี",
    detail: "บริษัท เจ้ฟองเบียร์ 888 จำกัด จัดงานสองวัน คืนแรกมีศิลปินลูกทุ่งขึ้นแสดง คืนที่สองเป็นพิธีบวงสรวง",
    sourceIds: ["thaiger-712689"],
  },
  {
    dateIso: "2023-01-13",
    dateLabel: "13 ม.ค. 2566",
    title: "ไลฟ์เปิดภาพในโทรศัพท์ก่อนงวดแรกของปี",
    detail: "เดลินิวส์รายงานว่าเธอไม่เอ่ยตัวเลข แต่เปิดภาพในโทรศัพท์ให้เห็นผ่านกล้อง และให้เครดิตเพจเจ๊ฟองเบียร์ 888",
    sourceIds: ["dailynews-1890036"],
  },
  {
    dateIso: "2026-10-28",
    dateLabel: "28 ต.ค. 2569",
    title: "เมขลาสรุปสถิติจากข่าว 116 งวด",
    detail: "นับข่าวตั้งแต่งวด 16 พฤศจิกายน 2564 ถึง 16 ตุลาคม 2569 และสรุปว่าจำนวนครั้งที่ตรงยังอยู่ในช่วงที่โชคทำได้",
    sourceIds: ["mekkhala-profile"],
  },
  {
    dateIso: "2026-12-12",
    dateLabel: "12 ธ.ค. 2569",
    title: "ยังมีข่าวแนวทางเลขต่อเนื่อง",
    detail: "โพสต์จังรายงานใบแนวทางและเลขธูปในชื่อเจ๊ฟองเบียร์สำหรับงวด 17 ธันวาคม 2569",
    sourceIds: ["postjung-1745489"],
  },
];

const sourceById = new Map(aboutSources.map((source) => [source.id, source]));

export function findAboutSources(ids: string[]) {
  return ids.flatMap((id) => {
    const source = sourceById.get(id);
    return source ? [source] : [];
  });
}

export function mentionsJeFongBeer(text: string) {
  return text.replace(/\s+/g, "").includes("ฟองเบียร์");
}
