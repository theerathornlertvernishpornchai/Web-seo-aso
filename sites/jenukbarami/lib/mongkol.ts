export const bangkokTimeZone = "Asia/Bangkok";

export const weekDays = ["อาทิตย์", "จันทร์", "อังคาร", "พุธ", "พฤหัสบดี", "ศุกร์", "เสาร์"] as const;

export const dayColors = [
  { day: "อาทิตย์", name: "แดง", hex: "#c74646", ink: "#fff" },
  { day: "จันทร์", name: "เหลือง", hex: "#f1cb51", ink: "#322d1e" },
  { day: "อังคาร", name: "ชมพู", hex: "#ef9db8", ink: "#40232e" },
  { day: "พุธ", name: "เขียว", hex: "#4d9a71", ink: "#fff" },
  { day: "พฤหัสบดี", name: "ส้ม", hex: "#e99142", ink: "#252119" },
  { day: "ศุกร์", name: "ฟ้า", hex: "#64aee2", ink: "#193b54" },
  { day: "เสาร์", name: "ม่วง", hex: "#8965a8", ink: "#fff" },
] as const;

export const dailyQuotes = [
  "วันนี้ลองทำสิ่งเล็ก ๆ ให้สำเร็จหนึ่งอย่าง",
  "ความก้าวหน้าเล็ก ๆ ก็มีความหมาย",
  "ไม่ต้องรีบร้อน ทุกอย่างเริ่มจากก้าวแรก",
  "ให้เวลากับตัวเองและคนสำคัญ",
  "สิ่งที่ควบคุมได้ เริ่มจากการกระทำของเรา",
  "พักเมื่อเหนื่อย แล้วกลับมาเริ่มใหม่ได้",
  "ความใจดีที่ให้คนอื่น เริ่มจากความใจดีต่อตัวเอง",
] as const;

export const colorSource = {
  label: "สีประจำวัน — Thai PBS NOW",
  href: "https://www.thaipbs.or.th/now/content/564056",
} as const;

export type SacredPlace = {
  slug: string;
  name: string;
  province: string;
  category: string;
  location: string;
  summary: string;
  note: string;
  mapUrl: string;
  sourceLabel: string;
  sourceUrl: string;
};

export const sacredPlaces: SacredPlace[] = [
  {
    slug: "wat-saman-rattanaram",
    name: "วัดสมานรัตนาราม",
    province: "ฉะเชิงเทรา",
    category: "พระพิฆเนศ",
    location: "ตำบลบางแก้ว",
    summary:
      "วัดริมแม่น้ำบางปะกงที่มีพระพิฆเนศปางพักผ่อนองค์สีชมพูขนาดใหญ่ เป็นสถานที่เยี่ยมชมศิลปะและความเชื่อร่วมสมัย",
    note: "พระพิฆเนศเป็นสัญลักษณ์ของการเริ่มต้นและการขจัดอุปสรรคในคติฮินดู",
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%AA%E0%B8%A1%E0%B8%B2%E0%B8%99%E0%B8%A3%E0%B8%B1%E0%B8%95%E0%B8%99%E0%B8%B2%E0%B8%A3%E0%B8%B2%E0%B8%A1%20%E0%B8%89%E0%B8%B0%E0%B9%80%E0%B8%8A%E0%B8%B4%E0%B8%87%E0%B9%80%E0%B8%97%E0%B8%A3%E0%B8%B2",
    sourceLabel: "ททท.",
    sourceUrl:
      "https://thai.tourismthailand.org/Attraction/%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%AA%E0%B8%A1%E0%B8%B2%E0%B8%99%E0%B8%A3%E0%B8%B1%E0%B8%95%E0%B8%99%E0%B8%B2%E0%B8%A3%E0%B8%B2%E0%B8%A1",
  },
  {
    slug: "kham-chanod",
    name: "คำชะโนด",
    province: "อุดรธานี",
    category: "พญานาค",
    location: "บ้านม่วง บ้านดุง",
    summary: "ป่าชะโนดในอำเภอบ้านดุง มีเรื่องเล่าในท้องถิ่นเกี่ยวกับปู่ศรีสุทโธและย่าศรีปทุมมา",
    note: "เคารพวิถีท้องถิ่นและรักษาสภาพแวดล้อมของป่า",
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=%E0%B8%84%E0%B8%B3%E0%B8%8A%E0%B8%B0%E0%B9%82%E0%B8%99%E0%B8%94%20%E0%B8%AD%E0%B8%B8%E0%B8%94%E0%B8%A3%E0%B8%98%E0%B8%B2%E0%B8%99%E0%B8%B5",
    sourceLabel: "ททท.",
    sourceUrl:
      "https://thai.tourismthailand.org/Attraction/%E0%B8%84%E0%B8%B3%E0%B8%8A%E0%B8%B0%E0%B9%82%E0%B8%99%E0%B8%94",
  },
  {
    slug: "wat-chulamani",
    name: "วัดจุฬามณี",
    province: "สมุทรสงคราม",
    category: "ท้าวเวสสุวรรณ",
    location: "ตำบลท่าช้าง อัมพวา",
    summary: "วัดเก่าบริเวณพื้นที่อัมพวา มีองค์ท้าวเวสสุวรรณที่ผู้คนให้ความเคารพตามความเชื่อ",
    note: "เป็นสถานที่เรียนรู้ความเชื่อเกี่ยวกับผู้คุ้มครองตามคติพุทธ",
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%88%E0%B8%B8%E0%B8%AC%E0%B8%B2%E0%B8%A1%E0%B8%93%E0%B8%B5%20%E0%B8%AA%E0%B8%A1%E0%B8%B8%E0%B8%97%E0%B8%A3%E0%B8%AA%E0%B8%87%E0%B8%84%E0%B8%A3%E0%B8%B2%E0%B8%A1",
    sourceLabel: "ททท.",
    sourceUrl:
      "https://thai.tourismthailand.org/Attraction/%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%88%E0%B8%B8%E0%B8%AC%E0%B8%B2%E0%B8%A1%E0%B8%93%E0%B8%B5",
  },
  {
    slug: "erawan-shrine",
    name: "ศาลท้าวมหาพรหม",
    province: "กรุงเทพมหานคร",
    category: "พระพรหม",
    location: "ถนนราชดำริ เขตปทุมวัน",
    summary: "ศาลพระพรหมที่แยกราชประสงค์ ตั้งอยู่บริเวณหน้าโรงแรมเอราวัณ เป็นจุดสักการะที่เป็นที่รู้จัก",
    note: "พระพรหมเป็นสัญลักษณ์แห่งการสร้างสรรค์ในศาสนาฮินดู",
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=%E0%B8%A8%E0%B8%B2%E0%B8%A5%E0%B8%97%E0%B9%89%E0%B8%B2%E0%B8%A7%E0%B8%A1%E0%B8%AB%E0%B8%B2%E0%B8%9E%E0%B8%A3%E0%B8%AB%E0%B8%A1%20%E0%B8%81%E0%B8%A3%E0%B8%B8%E0%B8%87%E0%B9%80%E0%B8%97%E0%B8%9E",
    sourceLabel: "ททท.",
    sourceUrl:
      "https://thai.tourismthailand.org/Attraction/%E0%B8%A8%E0%B8%B2%E0%B8%A5%E0%B8%97%E0%B9%89%E0%B8%B2%E0%B8%A7%E0%B8%A1%E0%B8%AB%E0%B8%B2%E0%B8%9E%E0%B8%A3%E0%B8%AB%E0%B8%A1",
  },
  {
    slug: "wat-sothon",
    name: "วัดโสธรวรารามวรวิหาร",
    province: "ฉะเชิงเทรา",
    category: "หลวงพ่อโสธร",
    location: "ถนนเทพคุณากร เมืองฉะเชิงเทรา",
    summary: "วัดสำคัญของฉะเชิงเทรา เป็นที่ประดิษฐานพระพุทธโสธรและมีความผูกพันกับชุมชนมาอย่างยาวนาน",
    note: "สักการะพระพุทธรูปและเรียนรู้ประวัติชุมชน",
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B9%82%E0%B8%AA%E0%B8%98%E0%B8%A3%E0%B8%A7%E0%B8%A3%E0%B8%B2%E0%B8%A3%E0%B8%B2%E0%B8%A1%E0%B8%A7%E0%B8%A3%E0%B8%A7%E0%B8%B4%E0%B8%AB%E0%B8%B2%E0%B8%A3",
    sourceLabel: "ททท.",
    sourceUrl:
      "https://thai.tourismthailand.org/Attraction/%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B9%82%E0%B8%AA%E0%B8%98%E0%B8%A3%E0%B8%A7%E0%B8%A3%E0%B8%B2%E0%B8%A3%E0%B8%B2%E0%B8%A1%E0%B8%A7%E0%B8%A3%E0%B8%A7%E0%B8%B4%E0%B8%AB%E0%B8%B2%E0%B8%A3",
  },
  {
    slug: "doi-suthep",
    name: "วัดพระธาตุดอยสุเทพราชวรวิหาร",
    province: "เชียงใหม่",
    category: "พระธาตุ",
    location: "ตำบลสุเทพ เมืองเชียงใหม่",
    summary: "วัดบนดอยสุเทพที่สะท้อนศิลปกรรมล้านนา มีพระเจดีย์เป็นสัญลักษณ์สำคัญของเมืองเชียงใหม่",
    note: "ตามประเพณีล้านนาเป็นพระธาตุประจำปีมะแม",
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%9E%E0%B8%A3%E0%B8%B0%E0%B8%98%E0%B8%B2%E0%B8%95%E0%B8%B8%E0%B8%94%E0%B8%AD%E0%B8%A2%E0%B8%AA%E0%B8%B8%E0%B9%80%E0%B8%97%E0%B8%9E",
    sourceLabel: "ททท.",
    sourceUrl:
      "https://thai.tourismthailand.org/Attraction/%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%9E%E0%B8%A3%E0%B8%B0%E0%B8%98%E0%B8%B2%E0%B8%95%E0%B8%B8%E0%B8%94%E0%B8%AD%E0%B8%A2%E0%B8%AA%E0%B8%B8%E0%B9%80%E0%B8%97%E0%B8%9E%E0%B8%A3%E0%B8%B2%E0%B8%8A%E0%B8%A7%E0%B8%A3%E0%B8%A7%E0%B8%B4%E0%B8%AB%E0%B8%B2%E0%B8%A3",
  },
  {
    slug: "wat-phra-kaew",
    name: "วัดพระศรีรัตนศาสดาราม",
    province: "กรุงเทพมหานคร",
    category: "พระแก้วมรกต",
    location: "ในพระบรมมหาราชวัง เขตพระนคร",
    summary: "วัดในพระบรมมหาราชวัง เป็นที่ประดิษฐานพระแก้วมรกต และเป็นศูนย์กลางพิธีสำคัญของแผ่นดิน",
    note: "แต่งกายสุภาพตามระเบียบวัดและพระบรมมหาราชวัง ตรวจเวลาเปิดก่อนเดินทาง",
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%9E%E0%B8%A3%E0%B8%B0%E0%B8%A8%E0%B8%A3%E0%B8%B5%E0%B8%A3%E0%B8%B1%E0%B8%95%E0%B8%99%E0%B8%A8%E0%B8%B2%E0%B8%AA%E0%B8%94%E0%B8%B2%E0%B8%A3%E0%B8%B2%E0%B8%A1",
    sourceLabel: "ททท.",
    sourceUrl:
      "https://thai.tourismthailand.org/Attraction/%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%9E%E0%B8%A3%E0%B8%B0%E0%B8%A8%E0%B8%A3%E0%B8%B5%E0%B8%A3%E0%B8%B1%E0%B8%95%E0%B8%99%E0%B8%A8%E0%B8%B2%E0%B8%AA%E0%B8%94%E0%B8%B2%E0%B8%A3%E0%B8%B2%E0%B8%A1",
  },
  {
    slug: "wat-arun",
    name: "วัดอรุณราชวรารามราชวรมหาวิหาร",
    province: "กรุงเทพมหานคร",
    category: "พระปรางค์",
    location: "ริมแม่น้ำเจ้าพระยา เขตบางกอกใหญ่",
    summary: "วัดริมแม่น้ำเจ้าพระยา มีพระปรางค์เป็นสัญลักษณ์สำคัญ และเป็นจุดชมวิวเมืองยามเย็น",
    note: "ขึ้นพระปรางค์ได้ตามจุดที่วัดเปิดให้เข้าชม ระวังขั้นบันได",
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%AD%E0%B8%A3%E0%B8%B8%E0%B8%93%E0%B8%A3%E0%B8%B2%E0%B8%8A%E0%B8%A7%E0%B8%A3%E0%B8%B2%E0%B8%A3%E0%B8%B2%E0%B8%A1",
    sourceLabel: "ททท.",
    sourceUrl:
      "https://thai.tourismthailand.org/Attraction/%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%AD%E0%B8%A3%E0%B8%B8%E0%B8%93%E0%B8%A3%E0%B8%B2%E0%B8%8A%E0%B8%A7%E0%B8%A3%E0%B8%B2%E0%B8%A3%E0%B8%B2%E0%B8%A1",
  },
  {
    slug: "wat-pho",
    name: "วัดพระเชตุพนวิมลมังคลารามราชวรมหาวิหาร",
    province: "กรุงเทพมหานคร",
    category: "พระพุทธไสยาสน์",
    location: "ถนนมหาราช เขตพระนคร",
    summary: "วัดเก่าแก่ใกล้พระบรมมหาราชวัง มีพระพุทธไสยาสน์ขนาดใหญ่ และเป็นแหล่งเรียนรู้ตำรายาแผนโบราณ",
    note: "เดินชมพระพุทธไสยาสน์และจารึกวัดอย่างสงบ ไม่ส่งเสียงดังในพระอุโบสถ",
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B9%82%E0%B8%9E%E0%B8%98%E0%B8%B4%E0%B9%8C%20%E0%B8%81%E0%B8%A3%E0%B8%B8%E0%B8%87%E0%B9%80%E0%B8%97%E0%B8%9E",
    sourceLabel: "ททท.",
    sourceUrl:
      "https://thai.tourismthailand.org/Attraction/%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%9E%E0%B8%A3%E0%B8%B0%E0%B9%80%E0%B8%8A%E0%B8%95%E0%B8%B8%E0%B8%9E%E0%B8%99%E0%B8%A7%E0%B8%B4%E0%B8%A1%E0%B8%A5%E0%B8%A1%E0%B8%B1%E0%B8%87%E0%B8%84%E0%B8%A5%E0%B8%B2%E0%B8%A3%E0%B8%B2%E0%B8%A1",
  },
  {
    slug: "wat-traimit",
    name: "วัดไตรมิตรวิทยารามวรวิหาร",
    province: "กรุงเทพมหานคร",
    category: "หลวงพ่อทองคำ",
    location: "ใกล้สถานีหัวลำโพง เขตสัมพันธวงศ์",
    summary: "วัดในย่านเยาวราช เป็นที่ประดิษฐานพระพุทธรูปทองคำที่รู้จักในชื่อหลวงพ่อทองคำ",
    note: "เข้าชมพระพุทธรูปทองคำตามเวลาที่วัดกำหนด",
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B9%84%E0%B8%95%E0%B8%A3%E0%B8%A1%E0%B8%B4%E0%B8%95%E0%B8%A3%E0%B8%A7%E0%B8%B4%E0%B8%97%E0%B8%A2%E0%B8%B2%E0%B8%A3%E0%B8%B2%E0%B8%A1",
    sourceLabel: "ททท.",
    sourceUrl:
      "https://thai.tourismthailand.org/Attraction/%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B9%84%E0%B8%95%E0%B8%A3%E0%B8%A1%E0%B8%B4%E0%B8%95%E0%B8%A3%E0%B8%A7%E0%B8%B4%E0%B8%97%E0%B8%A2%E0%B8%B2%E0%B8%A3%E0%B8%B2%E0%B8%A1",
  },
  {
    slug: "wat-phra-that-phanom",
    name: "วัดพระธาตุพนมวรมหาวิหาร",
    province: "นครพนม",
    category: "พระธาตุ",
    location: "อำเภอธาตุพนม",
    summary: "วัดริมฝั่งโขง เป็นที่ประดิษฐานพระธาตุพนม ซึ่งเป็นพระธาตุสำคัญของภาคอีสานและลุ่มน้ำโขง",
    note: "เคารพเขตพุทธาวาส และตรวจงานนมัสการประจำปีก่อนเดินทาง",
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%9E%E0%B8%A3%E0%B8%B0%E0%B8%98%E0%B8%B2%E0%B8%95%E0%B8%B8%E0%B8%9E%E0%B8%99%E0%B8%A1",
    sourceLabel: "ททท.",
    sourceUrl:
      "https://thai.tourismthailand.org/Attraction/%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%9E%E0%B8%A3%E0%B8%B0%E0%B8%98%E0%B8%B2%E0%B8%95%E0%B8%B8%E0%B8%9E%E0%B8%99%E0%B8%A1%E0%B8%A7%E0%B8%A3%E0%B8%A1%E0%B8%AB%E0%B8%B2%E0%B8%A7%E0%B8%B4%E0%B8%AB%E0%B8%B2%E0%B8%A3",
  },
  {
    slug: "wat-phra-that-chae-haeng",
    name: "วัดพระธาตุแช่แห้ง พระอารามหลวง",
    province: "น่าน",
    category: "พระธาตุ",
    location: "อำเภอภูเพียง",
    summary: "พระอารามหลวงของจังหวัดน่าน มีพระธาตุแช่แห้งเป็นปูชนียสถานสำคัญของเมือง",
    note: "ตามคติล้านนาเป็นพระธาตุประจำปีเถาะ",
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%9E%E0%B8%A3%E0%B8%B0%E0%B8%98%E0%B8%B2%E0%B8%95%E0%B8%B8%E0%B9%81%E0%B8%8A%E0%B9%88%E0%B9%81%E0%B8%AB%E0%B9%89%E0%B8%87",
    sourceLabel: "ททท.",
    sourceUrl:
      "https://thai.tourismthailand.org/Attraction/%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%9E%E0%B8%A3%E0%B8%B0%E0%B8%98%E0%B8%B2%E0%B8%95%E0%B8%B8%E0%B9%81%E0%B8%8A%E0%B9%88%E0%B9%81%E0%B8%AB%E0%B9%89%E0%B8%87",
  },
  {
    slug: "wat-rong-khun",
    name: "วัดร่องขุ่น",
    province: "เชียงราย",
    category: "วัดร่วมสมัย",
    location: "อำเภอเมืองเชียงราย",
    summary: "วัดร่วมสมัยที่ออกแบบโดยอาจารย์เฉลิมชัย โฆษิตพิพัฒน์ โดดเด่นด้วยอาคารสีขาวและงานศิลปกรรมร่วมสมัย",
    note: "ภาพในชุดนี้มีงานศิลปะร่วมสมัย ใช้เพื่อแนะนำสถานที่ ไม่ใช่การอนุญาตให้นำงานศิลปะไปใช้ซ้ำ",
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%A3%E0%B9%88%E0%B8%AD%E0%B8%87%E0%B8%82%E0%B8%B8%E0%B9%88%E0%B8%99",
    sourceLabel: "ททท.",
    sourceUrl:
      "https://thai.tourismthailand.org/Attraction/%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%A3%E0%B9%88%E0%B8%AD%E0%B8%87%E0%B8%82%E0%B8%B8%E0%B9%88%E0%B8%99",
  },
  {
    slug: "wat-mahathat-ayutthaya",
    name: "วัดมหาธาตุ",
    province: "พระนครศรีอยุธยา",
    category: "โบราณสถาน",
    location: "อุทยานประวัติศาสตร์พระนครศรีอยุธยา",
    summary: "โบราณสถานสำคัญในเกาะเมืองอยุธยา มีปรางค์และเศียรพระพุทธรูปในรากโพธิ์ที่เป็นที่รู้จัก",
    note: "เป็นโบราณสถาน เดินตามทางที่กำหนด และไม่ปีนป่ายซากอาคาร",
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%A1%E0%B8%AB%E0%B8%B2%E0%B8%98%E0%B8%B2%E0%B8%95%E0%B8%B8%20%E0%B8%9E%E0%B8%A3%E0%B8%B0%E0%B8%99%E0%B8%84%E0%B8%A3%E0%B8%A8%E0%B8%A3%E0%B8%B5%E0%B8%AD%E0%B8%A2%E0%B8%B8%E0%B8%98%E0%B8%A2%E0%B8%B2",
    sourceLabel: "ททท.",
    sourceUrl:
      "https://thai.tourismthailand.org/Attraction/%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%A1%E0%B8%AB%E0%B8%B2%E0%B8%98%E0%B8%B2%E0%B8%95%E0%B8%B8-%E0%B8%9E%E0%B8%A3%E0%B8%B0%E0%B8%99%E0%B8%84%E0%B8%A3%E0%B8%A8%E0%B8%A3%E0%B8%B5%E0%B8%AD%E0%B8%A2%E0%B8%B8%E0%B8%98%E0%B8%A2%E0%B8%B2",
  },
];

export { prayers, reflectionLibrary, reflectionTopics, sacredSymbols, tarotCards } from "./tool-catalog";

export const wallpapers = [
  {
    id: "01-naga-emerald",
    title: "พญานาคทองเหนือสายน้ำมรกต",
    summary: "พญานาคเจ็ดเศียรสีทองเหนือสายน้ำและดอกบัว",
    src: "/wallpapers/previews/01-naga-emerald.webp",
    alt: "พญานาคสีทองเหนือผืนน้ำสีเขียวมรกต",
    width: 360,
    height: 640,
    filename: "01-naga-emerald.jpg",
  },
  {
    id: "06-lotus-gold",
    title: "บัวทองแห่งสายน้ำ",
    summary: "ดอกบัวทองลอยบนสายน้ำสีเขียว",
    src: "/wallpapers/previews/06-lotus-gold.webp",
    alt: "ดอกบัวทองบนสายน้ำสีมรกต",
    width: 360,
    height: 640,
    filename: "06-lotus-gold.jpg",
  },
] as const;

export const cardArt = {
  colors: {
    src: "/art/cards/colors.webp",
    alt: "ผ้าไหมหลากสี",
    width: 900,
    height: 600,
  },
  calendar: {
    src: "/art/cards/calendar.webp",
    alt: "จันทร์และปฏิทิน",
    width: 900,
    height: 600,
  },
  tarot: {
    src: "/art/cards/tarot.webp",
    alt: "ไพ่ลายดวงดาวและดวงจันทร์",
    width: 900,
    height: 600,
  },
  places: {
    src: "/art/cards/places.webp",
    alt: "ศาลาไทยในสวน",
    width: 900,
    height: 600,
  },
  prayers: {
    src: "/art/cards/prayers.webp",
    alt: "เทียนและดอกบัวขาว",
    width: 900,
    height: 600,
  },
  reflection: {
    src: "/art/cards/reflection.webp",
    alt: "แสงอาทิตย์ยามเช้าเหนือผืนน้ำ",
    width: 900,
    height: 600,
  },
} as const;

export const mongkolTools = [
  {
    href: "/auspicious-colors",
    title: "สีมงคล",
    text: "สีประจำวัน สีวันเกิด และสีกาลกิณี",
    action: "เช็กสีประจำวัน",
    image: cardArt.colors,
  },
  {
    href: "/auspicious-calendar",
    title: "ปฏิทินมงคล",
    text: "ดูวันพระและวันสำคัญ",
    action: "ดูวันพระ",
    image: cardArt.calendar,
  },
  {
    href: "/daily-tarot",
    title: "ไพ่ประจำวัน",
    text: "เปิดไพ่เพื่อข้อคิด",
    action: "เปิดไพ่วันนี้",
    image: cardArt.tarot,
  },
  {
    href: "/sacred-places",
    title: "พิกัดสายมู",
    text: "ค้นหาตามจังหวัด",
    action: "ค้นหาสถานที่",
    image: cardArt.places,
  },
  {
    href: "/prayers",
    title: "บทสวดมนต์",
    text: "บทสวดและความหมาย",
    action: "อ่านบทสวด",
    image: cardArt.prayers,
  },
  {
    href: "/wallpapers",
    title: "วอลเปเปอร์",
    text: "ดาวน์โหลดภาพมงคล",
    action: "ดาวน์โหลดภาพ",
    image: {
      src: "/wallpapers/previews/06-lotus-gold.webp",
      alt: "ดอกบัวทองบนสายน้ำสีมรกต",
      width: 360,
      height: 640,
    },
    imagePosition: "center 72%",
  },
  {
    href: "/horoscope",
    title: "ดวงและข้อคิด",
    text: "ข้อคิดตามหัวข้อที่สนใจ",
    action: "อ่านข้อคิด",
    image: cardArt.reflection,
    imagePosition: "25% center",
  },
  {
    href: "/sacred-symbols",
    title: "สิ่งมงคล",
    text: "เรียนรู้ความเชื่อและตำนาน",
    action: "เรียนรู้ความเชื่อ",
    image: {
      src: "/wallpapers/previews/01-naga-emerald.webp",
      alt: "พญานาคสีทองเหนือผืนน้ำสีเขียวมรกต",
      width: 360,
      height: 640,
    },
    imagePosition: "center 72%",
  },
] as const;

export function hashText(value: string) {
  return Array.from(value).reduce((sum, char) => (Math.imul(sum, 31) + char.charCodeAt(0)) >>> 0, 0);
}

export function bangkokDateParts(date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: bangkokTimeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);
  const read = (type: string) => Number(parts.find((item) => item.type === type)?.value ?? "0");
  return { year: read("year"), month: read("month"), day: read("day") };
}

export function bangkokYmd(date = new Date()) {
  const { year, month, day } = bangkokDateParts(date);
  return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

export function bangkokWeekdayIndex(date = new Date()) {
  const weekday = new Intl.DateTimeFormat("en-US", {
    timeZone: bangkokTimeZone,
    weekday: "short",
  }).format(date);
  return ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(weekday);
}

export function formatThaiFullDate(date = new Date()) {
  return new Intl.DateTimeFormat("th-TH", {
    dateStyle: "full",
    timeZone: bangkokTimeZone,
  }).format(date);
}

export function todayColor(date = new Date()) {
  return dayColors[bangkokWeekdayIndex(date)] ?? dayColors[0];
}

export function todayQuote(date = new Date()) {
  return dailyQuotes[hashText(bangkokYmd(date)) % dailyQuotes.length];
}

export const mongkolArticles = [
  {
    slug: "start-the-day-with-good-intent",
    kicker: "ไลฟ์สไตล์",
    title: "เริ่มต้นวันด้วยความตั้งใจดี",
    summary: "ไม่จำเป็นต้องรอฤกษ์ในการเริ่มต้นสิ่งที่ดี ลองเลือกหนึ่งสิ่งที่ทำได้ในวันนี้",
    body: [
      "ไม่จำเป็นต้องรอฤกษ์ในการเริ่มต้นสิ่งที่ดี ลองเลือกหนึ่งสิ่งที่ทำได้ในวันนี้ เช่น เตรียมงานสำคัญ ขอบคุณคนใกล้ตัว หรือแบ่งเวลาให้ตัวเอง การลงมือทำเพียงเล็กน้อยช่วยให้เรามีจุดเริ่มต้นที่ชัดเจน",
      "เริ่มด้วยการเขียนเป้าหมายหนึ่งข้อ แล้วทบทวนว่าทำได้มากน้อยเพียงใดก่อนเข้านอน เป้าหมายไม่ต้องใหญ่ ขอให้ทำได้จริงในวันนั้น เช่น โทรหาคนที่ไม่ได้คุยนาน หรือจัดโต๊ะทำงานให้โล่งก่อนเริ่มงาน",
      "ถ้าวันนั้นมีเรื่องค้างหลายอย่าง ให้เรียงจากสิ่งที่กระทบคนอื่นก่อน แล้วค่อยทำเรื่องของตัวเอง การเริ่มจากสิ่งที่ชัดเจนช่วยลดความรู้สึกว่าทั้งวันยังไม่ได้เริ่มอะไรเลย",
      "บางคนรอวันดี ฤกษ์ดี หรือสีที่ถูกใจก่อนลงมือ หากการรอทำให้เรื่องจำเป็นเลื่อนไปหลายวัน การเริ่มจากงานเล็กในวันนี้มักได้ผลกว่าการรอให้ทุกอย่างพร้อม",
      "ก่อนนอน ทบทวนสั้น ๆ ว่าสิ่งที่ตั้งใจไว้ทำได้หรือยัง ถ้ายังไม่เสร็จ ให้ย้ายไปวันถัดไปโดยไม่ต้องตำหนิตัวเองทั้งคืน",
    ],
  },
  {
    slug: "merit-in-proportion",
    kicker: "ทำบุญ",
    title: "ทำบุญอย่างพอดี",
    summary: "การทำบุญมีหลายรูปแบบ ไม่จำกัดเพียงการบริจาคเงิน",
    body: [
      "การทำบุญในวัฒนธรรมพุทธมีหลายรูปแบบ ไม่จำกัดเพียงการบริจาคเงิน การช่วยงานชุมชน การแบ่งปันความรู้ และการไม่เบียดเบียนผู้อื่นเป็นกิจกรรมที่ทำได้ตามกำลัง",
      "เลือกสิ่งที่สอดคล้องกับเวลาและงบประมาณ ไม่ควรกดดันตัวเองหรือผู้อื่นให้บริจาคมากเกินไป คำว่าพอดีหมายถึงทำแล้วไม่เดือดร้อนค่าอาหาร ค่ายา หรือค่าเดินทางของคนในบ้าน",
      "ทานคือการให้สิ่งของ เวลา หรือแรงงาน เช่น ถวายภัตตาหาร ช่วยจัดสถานที่ หรือแบ่งของใช้ที่ยังดีอยู่ให้คนที่ต้องการ ของเล็กที่ให้ด้วยความเต็มใจก็มีความหมาย",
      "ศีลคือการรักษากายวาจาไม่ให้เบียดเบียน เช่น ไม่พูดให้ร้าย และไม่หยิบของผู้อื่น การรักษาศีลทำได้ทุกวันโดยไม่ต้องรอวันสำคัญ",
      "ภาวนาคือการฝึกใจให้อยู่กับปัจจุบัน เช่น นั่งสงบสั้น ๆ ก่อนนอน การฝึกนี้ไม่ต้องใช้อุปกรณ์ และไม่ต้องทำให้ยาวเกินกำลัง",
      "หากมีผู้ชักชวนให้ร่วมบุญผ่านข้อความ ควรตรวจชื่อวัด บัญชี และผู้รับผิดชอบก่อนโอน หลังทำบุญ การกรวดน้ำช่วยให้ใจสงบ แต่ไม่ใช่เงื่อนไขว่าต้องได้โชคทันที",
    ],
  },
  {
    slug: "enjoy-daily-colors",
    kicker: "สีมงคล",
    title: "เลือกสีประจำวันให้สนุก",
    summary: "สีประจำวันเป็นส่วนหนึ่งของวัฒนธรรมไทยที่นำมาประยุกต์กับการแต่งตัวได้",
    body: [
      "สีประจำวันเป็นส่วนหนึ่งของวัฒนธรรมไทยที่นำมาประยุกต์กับการแต่งตัวได้ สีที่ชอบและความสะดวกควรเป็นปัจจัยสำคัญด้วย",
      "ลองเลือกเครื่องประดับเล็ก ๆ เช่น ผ้าพันคอ กระเป๋า หรือเคสมือถือให้เข้ากับสีของวัน หากในตู้ไม่มีสีนั้น ไม่จำเป็นต้องซื้อชุดใหม่",
      "วันทำงานที่ต้องใส่เครื่องแบบ ให้รักษากติกาของที่ทำงานก่อน สีประจำวันใช้เป็นเครื่องเตือนใจได้โดยไม่ต้องฝืนกติกา",
      "สีที่ใส่สบายและเข้ากับงานสำคัญกว่าการฝืนใส่สีที่ไม่ชอบทั้งวัน ความเชื่อเรื่องสีไม่ใช่หลักฐานว่าวันนั้นจะสำเร็จหรือล้มเหลว",
      "หน้าสีมงคลของเว็บนี้แสดงสีประจำวัน สีวันเกิด และสีกาลกิณีตามตารางที่ใช้กันทั่วไป และแยกสีเขียวของใบแนวทางที่สื่อเรียกซ้ำออกจากความชอบส่วนตัวที่ยังไม่มีข่าวรองรับ",
    ],
  },
  {
    slug: "visit-temples-respectfully",
    kicker: "เดินทาง",
    title: "เที่ยววัดอย่างเคารพ",
    summary: "การไปวัดเป็นโอกาสเรียนรู้ประวัติศาสตร์ ศิลปะ และวัฒนธรรมท้องถิ่น",
    body: [
      "การไปวัดเป็นโอกาสเรียนรู้ประวัติศาสตร์ ศิลปะ และวัฒนธรรมท้องถิ่น ควรแต่งกายเหมาะสม เคารพกฎของสถานที่ และหลีกเลี่ยงการถ่ายภาพเมื่อมีข้อห้าม",
      "ตรวจสอบเส้นทางและเวลาเปิดก่อนเดินทาง ไม่ทิ้งขยะ และไม่รบกวนผู้ที่กำลังประกอบศาสนกิจ ชุดที่คลุมไหล่และเข่าใช้ได้กับวัดส่วนใหญ่ รองเท้าที่ถอดง่ายช่วยตอนเข้าโบสถ์",
      "อ่านประวัติย่อของสถานที่ก่อนไป จะแยกได้ว่าที่นั้นเป็นวัด โบราณสถาน หรือจุดท่องเที่ยว เรื่องเล่าพื้นบ้านกับข้อเท็จจริงทางประวัติศาสตร์มีที่ทางของมัน แต่ไม่ควรปนกัน",
      "หากไปกับผู้สูงอายุหรือเด็ก เผื่อเวลาและเลือกทางเดินที่ปลอดภัย ไม่ปีนฐานเจดีย์หรือราวกันตกเพื่อหามุมถ่ายรูป",
      "การขอพรทำได้ตามศรัทธา แต่ไม่ควรสัญญาสิ่งที่ทำไม่ได้ หรือใช้หนี้เพื่อบนบาน หลังกลับ บันทึกสั้น ๆ ว่าไปที่ไหนและเรียนรู้อะไร จะได้ไม่เหลือแค่รูปถ่าย",
    ],
  },
  {
    slug: "check-news-before-sharing",
    kicker: "รู้เท่าทัน",
    title: "เช็กข่าวก่อนแชร์",
    summary: "เนื้อหาเกี่ยวกับบุคคลสาธารณะมักถูกส่งต่อโดยตัดบริบท",
    body: [
      "เนื้อหาเกี่ยวกับบุคคลสาธารณะมักถูกส่งต่อโดยตัดบริบท ควรตรวจชื่อแหล่งข่าว วันที่เผยแพร่ และหลักฐานต้นฉบับก่อนแชร์",
      "หากข่าวระบุคำพูดของบุคคล ควรหาคลิปหรือโพสต์ต้นทางและแยกภาพประกอบออกจากภาพถ่ายจริง ภาพหน้าจอที่ไม่มีชื่อเพจและเวลา ยังตรวจย้อนไม่ได้",
      "เทียบวันที่เผยแพร่กับวันออกรางวัล ข้อความที่ออกหลังประกาศผลคือการพูดถึงผลแล้ว ไม่ใช่แนวทางก่อนงวด คำว่า งวดนี้ โดยไม่มีวันที่ ไม่พอสำหรับคลังที่จัดตามงวด",
      "ข่าวแนวทางของเจ๊นุ๊กมักถูกคัดลอกต่อหลายทอด ให้ดูว่าแหล่งแรกคือสำนักข่าวหรือเพจที่อ้างชื่อเดียวกัน เมขลานับเฉพาะข่าวที่เผยแพร่ก่อนเวลาออกรางวัล และไม่นับเลขที่ไม่มีสื่อรายงาน",
      "ถ้าพบกลุ่มที่อ้างชื่อผู้ให้เลขดังแล้วขอให้โอนเงิน สมัครสมาชิก หรือกดลิงก์ ให้หยุดก่อนแชร์ ผลรางวัลที่ใช้ยืนยันตัวเลขคือประกาศของสำนักงานสลากกินแบ่งรัฐบาลเท่านั้น",
    ],
  },
  {
    slug: "use-belief-with-discernment",
    kicker: "ความเชื่อ",
    title: "ใช้ความเชื่ออย่างมีวิจารณญาณ",
    summary: "ความเชื่อสามารถเป็นแรงบันดาลใจ แต่ไม่ควรใช้แทนข้อมูลที่ตรวจสอบได้",
    body: [
      "ความเชื่อสามารถเป็นแรงบันดาลใจและเครื่องเตือนใจ แต่ไม่ควรใช้แทนข้อมูลที่ตรวจสอบได้ โดยเฉพาะเรื่องสำคัญในชีวิต",
      "ตั้งเป้าหมายที่ลงมือทำได้และปรึกษาผู้เชี่ยวชาญที่เหมาะสมเมื่อจำเป็น เรื่องสุขภาพ ความปลอดภัย และการเงิน ควรใช้ข้อมูลจากหน่วยงานหรือผู้รู้ในเรื่องนั้น",
      "แนวทางเลขที่สื่อรายงานเป็นบันทึกก่อนงวด ไม่ใช่ผลรางวัล เมขลาซึ่งนับข่าวของเจ๊นุ๊ก 78 งวดถึง 16 ตุลาคม 2569 พบเลขตรง 5 เลข เทียบค่าคาดหมายถ้าสุ่มที่ 5.8 เลข จึงไม่ต่างจากการสุ่ม",
      "การนับเฉพาะงวดที่ถูกทำให้ผู้ให้เลขดูแม่นได้ วิธีดูที่ยุติธรรมคือนับทุกงวดแล้วเทียบกับการสุ่ม เลขที่เคยถูกไม่ได้ทำให้งวดต่อไปมีโอกาสมากขึ้น",
      "สีมงคล วันพระ บทสวด และพิกัดสายมูใช้ประกอบความเชื่อได้ แต่ไม่รับประกันโชคลาภ และไม่ควรใช้แทนการตัดสินใจที่ต้องมีหลักฐาน",
    ],
  },
] as const;
