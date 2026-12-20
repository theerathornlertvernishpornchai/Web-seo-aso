export const aboutUpdatedAt = "2026-12-20";
export const aboutUpdatedLabel = "20 ธันวาคม 2569";
export const aboutBirthDate = "1993-12-19";

export function ageOn(isoBirth: string, isoOn: string) {
  const [birthYear, birthMonth, birthDay] = isoBirth.split("-").map(Number);
  const [onYear, onMonth, onDay] = isoOn.split("-").map(Number);
  let age = onYear - birthYear;
  if (onMonth < birthMonth || (onMonth === birthMonth && onDay < birthDay)) {
    age -= 1;
  }
  return age;
}

export const aboutAge = ageOn(aboutBirthDate, aboutUpdatedAt);

export const aboutToc = [
  { href: "#profile", label: "ข้อมูลประวัติส่วนตัว" },
  { href: "#origin", label: "จุดเริ่มต้นและชื่อเสียง" },
  { href: "#business", label: "เส้นทางธุรกิจ" },
  { href: "#faith", label: "ความศรัทธา" },
  { href: "#music", label: "ผลงานบันเทิง" },
  { href: "#family", label: "ชีวิตครอบครัว" },
  { href: "#legal", label: "เหตุการณ์ปี 2564" },
  { href: "#timeline", label: "ไทม์ไลน์ชีวิต" },
  { href: "#channels", label: "ช่องทางติดตาม" },
  { href: "#faq", label: "คำถามที่พบบ่อย" },
  { href: "#sources", label: "แหล่งข้อมูลอ้างอิง" },
] as const;

export const aboutFacts = [
  { label: "ชื่อที่รู้จัก", value: "แม่น้ำหนึ่ง" },
  { label: "ชื่อปัจจุบันตามข่าว", value: "วรัญญภัทร์ อธิโชติสุรนันท์", ref: "s1" },
  { label: "ชื่อเดิม", value: "ภิรดา ธนโชติจินดา" },
  { label: "วันเกิด", value: "19 ธันวาคม 2536", ref: "s4" },
  { label: "อายุ", value: `${aboutAge} ปี (ณ ${aboutUpdatedLabel})` },
  { label: "ภูมิลำเนา", value: "นครราชสีมา" },
  { label: "พื้นที่ที่ผูกพัน", value: "อำเภอด่านขุนทด" },
  { label: "อาชีพ", value: "ผู้ประกอบการค้าออนไลน์, อินฟลูเอนเซอร์" },
  { label: "บุตร", value: "3 คน (ตามบทสัมภาษณ์ปี 2564)" },
  { label: "การศึกษา", value: "ยังไม่พบข้อมูลที่ยืนยันได้" },
] as const;

export const aboutCompanies = [
  { name: "บริษัท ภิรดา เครื่องรางความรวย 88 จำกัด", date: "25 ก.พ. 2563" },
  { name: "บริษัท พี โคลทติ้ง ช็อป จำกัด", date: "1 พ.ค. 2563" },
  { name: "บริษัท แม่น้ำหนึ่ง 88 จำกัด", date: "14 ธ.ค. 2563" },
] as const;

export const aboutStats = [
  { label: "รายได้รวม", value: "154.75 ล้านบาท" },
  { label: "ขาดทุนสุทธิ", value: "1.71 ล้านบาท" },
  { label: "สินทรัพย์", value: "18.94 ล้านบาท" },
  { label: "หนี้สิน", value: "19.65 ล้านบาท" },
] as const;

export const aboutTimeline = [
  {
    datetime: "1993-12-19",
    when: "19 ธ.ค. 2536",
    title: "วันเกิด",
    text: "วันเกิดตามข้อมูลที่เปิดเผยต่อสื่อ",
  },
  {
    when: "ก่อนปี 2563",
    title: "เริ่มต้นค้าขายออนไลน์",
    text: "ขายสินค้าและเครื่องรางผ่านอินเทอร์เน็ต",
  },
  {
    datetime: "2020",
    when: "2563",
    title: "ขยายกิจการ",
    text: "มีการจดทะเบียนบริษัทด้านการค้าออนไลน์สามแห่ง",
  },
  {
    datetime: "2021-06-17",
    when: "17 มิ.ย. 2564",
    title: "เปิดใจในรายการโหนกระแส",
    text: "เล่าที่มาของชื่อและเส้นทางการค้าขาย",
  },
  {
    datetime: "2021-10",
    when: "ต.ค. 2564",
    title: "ปรากฏตัวในรายการแฉ",
    text: "เล่าประสบการณ์ทำธุรกิจ",
  },
  {
    datetime: "2022-01-12",
    when: "12 ม.ค. 2565",
    title: "ผลงานเพลงกับ Getsunova",
    text: "เผยแพร่มิวสิกวิดีโอเพลง หวย",
  },
  {
    datetime: "2022-02-14",
    when: "14 ก.พ. 2565",
    title: "จดทะเบียนหย่า",
    text: "เหตุการณ์ครอบครัวที่สื่อรายงาน",
  },
  {
    datetime: "2026",
    when: "2569",
    title: "ชื่อปัจจุบันปรากฏในข่าว",
    text: "วรัญญภัทร์ อธิโชติสุรนันท์ ตามรายงานข่าวปี 2569",
  },
] as const;

export const aboutFaqs = [
  {
    question: "แม่น้ำหนึ่งชื่อจริงว่าอะไร?",
    answer:
      "ตามรายงานข่าวล่าสุดปี 2569 ใช้ชื่อ วรัญญภัทร์ อธิโชติสุรนันท์ โดยชื่อเดิมที่เป็นที่รู้จักคือ ภิรดา ธนโชติจินดา",
  },
  {
    question: "แม่น้ำหนึ่งอายุเท่าไหร่?",
    answer: `${aboutAge} ปี ณ วันที่ ${aboutUpdatedLabel}`,
  },
  {
    question: "แม่น้ำหนึ่งเกิดวันที่เท่าไหร่?",
    answer: "19 ธันวาคม 2536 ตามข้อมูลที่เจ้าตัวเปิดเผยต่อสื่อ",
  },
  {
    question: "แม่น้ำหนึ่งเป็นคนจังหวัดอะไร?",
    answer: "จังหวัดนครราชสีมา และมีความผูกพันกับอำเภอด่านขุนทด",
  },
  {
    question: "แม่น้ำหนึ่งมีลูกกี่คน?",
    answer: "3 คน ตามข้อมูลจากบทสัมภาษณ์ปี 2564",
  },
  {
    question: "ชื่อแม่น้ำหนึ่งมาจากไหน?",
    answer: "เป็นชื่อที่ผู้ติดตามเรียกในช่วงที่เธอตั้งครรภ์และไลฟ์สดขายสินค้า",
  },
  {
    question: "แม่น้ำหนึ่งทำธุรกิจอะไร?",
    answer: "เป็นที่รู้จักจากการค้าออนไลน์และการจำหน่ายเครื่องราง",
  },
  {
    question: "แม่น้ำหนึ่งเคยร้องเพลงอะไร?",
    answer: "ร่วมร้องเพลง หวย กับ Getsunova ในปี 2565",
  },
  {
    question: "แม่น้ำหนึ่งเรียนจบอะไร?",
    answer: "ยังไม่มีแหล่งข้อมูลที่น่าเชื่อถือเพียงพอสำหรับยืนยัน",
  },
] as const;

export const aboutSources = [
  {
    id: "s1",
    href: "https://www.khaosod.co.th/lottery/news_10305682",
    label: "ข่าวสด — ข่าวที่ระบุชื่อปัจจุบัน (1 ก.ค. 2569)",
  },
  {
    id: "s2",
    href: "https://www.sanook.com/news/8398370/",
    label: "Sanook — บทสัมภาษณ์โหนกระแส (17 มิ.ย. 2564)",
  },
  {
    id: "s3",
    href: "https://www.naewna.com/entertain/610406",
    label: "แนวหน้า — บทสัมภาษณ์รายการแฉ (21 ต.ค. 2564)",
  },
  {
    id: "s4",
    href: "https://www.sanook.com/news/8434286/",
    label: "Sanook — ข้อมูลวันเกิด (28 ส.ค. 2564)",
  },
  {
    id: "s5",
    href: "https://www.isranews.org/article/investigative/investigate-news-person/99674-waterone.html",
    label: "สำนักข่าวอิศรา — รายงานธุรกิจ (19 มิ.ย. 2564)",
  },
  {
    id: "s6",
    href: "https://thethaiger.com/th/news/808638/",
    label: "Thaiger — ประวัติและกิจกรรมความเชื่อ (2566)",
  },
  {
    id: "s7",
    href: "https://thestandard.co/getsunova-new-lottery-single/",
    label: "THE STANDARD — ผลงานเพลง (14 ม.ค. 2565)",
  },
  {
    id: "s8",
    href: "https://www.dailynews.co.th/news/765526/",
    label: "เดลินิวส์ — ข่าวการจดทะเบียนหย่า (ก.พ. 2565)",
  },
  {
    id: "s9",
    href: "https://www.thaipbs.or.th/news/content/305236",
    label: "Thai PBS — รายงานคำพิพากษา (มิ.ย. 2564)",
  },
  {
    id: "s10",
    href: "https://www.thairath.co.th/news/local/northeast/2140397",
    label: "ไทยรัฐ — ข่าวรูปปั้นพญานาค (14 ก.ค. 2564)",
  },
  {
    id: "s11",
    href: "https://www.naewna.com/local/608257",
    label: "แนวหน้า — รายงานการไต่สวน (12 ต.ค. 2564)",
  },
  {
    id: "s12",
    href: "https://thethaiger.com/th/news/1625827/",
    label: "Thaiger — ชื่อบัญชีที่สื่ออ้างอิงในปี 2569",
  },
] as const;
