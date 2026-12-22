import { site } from "./site";

/**
 * Centralized Configuration for Jenukbarami — Amethyst Fortune App Website (/app)
 *
 * ข้อมูลผู้พัฒนา ช่องทางติดต่อ และลิงก์ดาวน์โหลดถูกตั้งค่าเป็นค่าว่างโดยเจตนา
 * เพื่อไม่ให้มีข้อมูลสมมติ (No Mock / Placeholder Info)
 * เจ้าของโปรเจกต์สามารถกำหนดค่าจริงก่อนขึ้น Production ผ่าน Environment Variables
 * หรือแก้ไขโดยตรงในไฟล์นี้
 */

export const AMETHYST_BASE_PATH = "/app";

export const amethystConfig = {
  appNameTh: "เจ๊นุ๊กบารมี",
  appNameEn: "Jenukbarami",
  themeName: "Amethyst Fortune",
  themeSubtitleTh: "อัญมณีแห่งโชคลาภ",
  packageId: "com.jenukbarami.app",
  appVersion: "1.0.0-pre",
  androidVersionName: "1.0",
  basePath: AMETHYST_BASE_PATH,
  canonicalBase: `${site.url}${AMETHYST_BASE_PATH}`,
  gloUrl: "https://www.glo.or.th/",
  gloName: "สำนักงานสลากกินแบ่งรัฐบาล (GLO)",

  /**
   * ข้อมูลเจ้าของโปรเจกต์ — ต้องระบุข้อมูลจริงก่อนส่งตรวจ Google Play / App Store
   */
  developer: {
    name: process.env.NEXT_PUBLIC_APP_DEVELOPER_NAME?.trim() || "",
    supportEmail: process.env.NEXT_PUBLIC_APP_SUPPORT_EMAIL?.trim() || "",
    privacyEmail: process.env.NEXT_PUBLIC_APP_PRIVACY_EMAIL?.trim() || "",
    website: `${site.url}${AMETHYST_BASE_PATH}`,
  },

  /**
   * ลิงก์ดาวน์โหลด — หากยังว่าง ระบบจะแสดงสถานะ Coming Soon ตามความจริง
   */
  stores: {
    googlePlayUrl: process.env.NEXT_PUBLIC_APP_GOOGLE_PLAY_URL?.trim() || "",
    appStoreUrl: process.env.NEXT_PUBLIC_APP_APP_STORE_URL?.trim() || "",
  },

  /**
   * กลุ่มอายุผู้ใช้งานที่เสนอ (18+ สำหรับเนื้อหาที่เกี่ยวข้องกับสลากกินแบ่งรัฐบาล)
   */
  ageRating: {
    proposed: "18+",
    note: "เสนอให้กำหนดเกณฑ์อายุผู้ใช้งานเป็น 18+ (หรือ 17+ บน Apple App Store ตามหมวดหมู่) เนื่องจากเนื้อหาเกี่ยวข้องกับการตรวจสอบผลสลากกินแบ่งรัฐบาล แม้แอปไม่มีระบบซื้อขายสลากหรือการเดิมพันใด ๆ ทั้งนี้ให้ตรวจสอบความเหมาะสมกับแบบประเมินเนื้อหาของ Google Play และ Apple App Store อีกครั้งก่อนเผยแพร่จริง",
  },

  /**
   * วันที่ของนโยบายความเป็นส่วนตัว
   */
  policyDates: {
    effectiveDate: "15 ธันวาคม 2569",
    lastUpdated: "15 ธันวาคม 2569",
  },

  /**
   * ข้อความ Disclaimer มาตรฐาน (Google Play Government Apps & Misleading Claims Compliance)
   */
  disclaimer:
    "เจ๊นุ๊กบารมี เป็นแอปพลิเคชันที่พัฒนาโดยผู้พัฒนาอิสระ ไม่ใช่แอปพลิเคชันอย่างเป็นทางการของสำนักงานสลากกินแบ่งรัฐบาล และไม่ได้เป็นตัวแทนหรือได้รับการรับรองจากหน่วยงานรัฐบาล",

  /**
   * ตำแหน่ง Asset จริงทั้ง 28 ไฟล์ และ Slot รองรับ Asset เพิ่มเติม 4 ไฟล์
   * เมื่อนำไฟล์เพิ่มเติมทั้ง 4 ไฟล์มาวางใน /public/amethyst/images/ สามารถสลับมาใช้ได้ทันที
   */
  assets: {
    // Artwork หลักจากแอป (11 ไฟล์)
    brandEmblem: "/amethyst/images/brand-emblem.webp",
    bgNebulaPortrait: "/amethyst/images/bg-amethyst-nebula.webp",
    heroFortune: "/amethyst/images/hero-fortune.webp",
    winCelebration: "/amethyst/images/win-celebration.webp",
    activityOracle: "/amethyst/images/activity-oracle.webp",
    activityCalendar: "/amethyst/images/activity-calendar.webp",
    activityStats: "/amethyst/images/activity-stats.webp",
    activityCards: "/amethyst/images/activity-cards.webp",
    activityMatch: "/amethyst/images/activity-match.webp",
    cardBackAmethyst: "/amethyst/images/card-back-amethyst.webp",
    newsBanner: "/amethyst/images/news-banner.webp",

    // Optional Future Asset Slots (ใช้ Asset จริงจากแอปทดแทนระหว่างรอไฟล์เพิ่มเติม)
    // เมื่อเตรียมไฟล์จริงแล้ว ให้วางที่ public/amethyst/images/<filename> และเปลี่ยน active เป็น target
    optionalSlots: {
      ogShare: {
        target: "/amethyst/images/og-amethyst-share.webp",
        active: "/amethyst/images/hero-fortune.webp",
      },
      myTicketsBanner: {
        target: "/amethyst/images/my-tickets-banner.webp",
        active: "/amethyst/screenshots/04-my-tickets-batch-check.webp",
      },
      bgNebulaWide: {
        target: "/amethyst/images/bg-amethyst-nebula-wide.webp",
        active: "/amethyst/images/hero-fortune.webp",
      },
      crystalCtaAltar: {
        target: "/amethyst/images/crystal-cta-altar.webp",
        active: "/amethyst/images/hero-fortune.webp",
      },
    },

    // อัญมณีทั้ง 6 ชนิด (6 ไฟล์)
    gems: [
      { id: "amethyst", name: "อเมทิสต์", src: "/amethyst/images/gems/gem-amethyst.webp" },
      { id: "gold", name: "โทแพซทองคำ", src: "/amethyst/images/gems/gem-gold.webp" },
      { id: "emerald", name: "มรกต", src: "/amethyst/images/gems/gem-emerald.webp" },
      { id: "sapphire", name: "ไพลิน", src: "/amethyst/images/gems/gem-sapphire.webp" },
      { id: "ruby", name: "ทับทิม", src: "/amethyst/images/gems/gem-ruby.webp" },
      { id: "amber", name: "อำพัน", src: "/amethyst/images/gems/gem-amber.webp" },
    ],

    // Screenshot จริงจากแอป (11 ไฟล์)
    screenshots: [
      {
        id: "01",
        src: "/amethyst/screenshots/01-home-screen.webp",
        title: "หน้าหลักและผลสลากงวดล่าสุด",
        caption: "ดูรางวัลที่ 1 เลขหน้า 3 ตัว เลขท้าย 3 ตัว เลขท้าย 2 ตัว และเวลานับถอยหลังงวดถัดไปทันที",
      },
      {
        id: "02",
        src: "/amethyst/screenshots/02-draw-date-picker.webp",
        title: "เลือกตรวจผลสลากย้อนหลัง 24 งวด",
        caption: "สลับดูผลสลากย้อนหลังได้สะดวก รองรับวันเลื่อนออกรางวัลอัตโนมัติ",
      },
      {
        id: "03",
        src: "/amethyst/screenshots/03-checker-win-result.webp",
        title: "ตรวจสลากครบทุกรางวัลในคลิกเดียว",
        caption: "กรอกเลข 6 หลัก ตรวจสอบครบตั้งแต่รางวัลที่ 1–5, ข้างเคียง, 3 ตัวหน้า/ท้าย และ 2 ตัวท้าย",
      },
      {
        id: "04",
        src: "/amethyst/screenshots/04-my-tickets-batch-check.webp",
        title: "สมุดบันทึกสลากของฉัน (My Tickets)",
        caption: "เก็บหมายเลขสลากไว้ในเครื่องส่วนตัว ระบุจำนวนใบ และตรวจผลพร้อมกันทั้งชุด",
      },
      {
        id: "05",
        src: "/amethyst/screenshots/05-activities-hub.webp",
        title: "วิหารกิจกรรม Amethyst Fortune",
        caption: "ศูนย์รวมกิจกรรมเพื่อความบันเทิงและสถิติครบทั้ง 5 โหมดในธีมอเมทิสต์",
      },
      {
        id: "06",
        src: "/amethyst/screenshots/06-amethyst-oracle.webp",
        title: "ลูกแก้วพยากรณ์ (Amethyst Oracle)",
        caption: "รับข้อความพลังบวกและคำแนะนำประจำวันเพื่อความบันเทิงและเสริมกำลังใจ",
      },
      {
        id: "07",
        src: "/amethyst/screenshots/07-celestial-calendar.webp",
        title: "ปฏิทินดวงดาว (Celestial Calendar)",
        caption: "ดูวันออกรางวัล ดิถีจันทร์ และสีมงคลประจำวัน เปลี่ยนเดือนและปีได้อิสระ",
      },
      {
        id: "08",
        src: "/amethyst/screenshots/08-mystic-cards.webp",
        title: "ไพ่แห่งมนตรา (Mystic Cards)",
        caption: "เปิดไพ่ออราเคิล 3 มิติวันละ 1 ใบเพื่อรับข้อความให้กำลังใจประจำวัน",
      },
      {
        id: "09",
        src: "/amethyst/screenshots/09-crystal-match-6x6.webp",
        title: "เกมจับคู่อัญมณี 6×6 (Crystal Match)",
        caption: "มินิเกม Match-3 เล่นออฟไลน์ได้ 100% สะสมคอมโบ ไม่มีเดิมพันและไม่มีรางวัลเงินจริง",
      },
      {
        id: "10",
        src: "/amethyst/screenshots/10-live-news-rss.webp",
        title: "ข่าวสารสลากกินแบ่งรัฐบาล",
        caption: "อัปเดตข่าวประกาศและกำหนดการจากสำนักข่าวไทยผ่าน RSS พร้อมเปิดอ่านต้นฉบับโดยตรง",
      },
      {
        id: "11",
        src: "/amethyst/screenshots/11-settings-notifications.webp",
        title: "แจ้งเตือนวันออกรางวัลและการตั้งค่า",
        caption: "ตั้งค่าแจ้งเตือน 3 ช่วงเวลาตามเวลาประเทศไทย และล้างข้อมูลบนเครื่องได้ทุกเมื่อ",
      },
    ],
  },
} as const;

export interface MysticalActivityItem {
  id: "oracle" | "calendar" | "stats" | "cards" | "match";
  number: string;
  enTitle: string;
  thTitle: string;
  badge: string;
  tagline: string;
  description: string;
  highlights: string[];
  artwork: string;
  screenshot: string;
  disclaimer: string;
}

export const MYSTICAL_ACTIVITIES: MysticalActivityItem[] = [
  {
    id: "oracle",
    number: "01",
    enTitle: "AMETHYST ORACLE",
    thTitle: "ลูกแก้วพยากรณ์",
    badge: "รีเซ็ตทุกวัน",
    tagline: "สัมผัสแสงแห่งคริสตัลเพื่อรับข้อความพลังบวกประจำวัน",
    description:
      "แตะลูกแก้วอเมทิสต์เพื่อปลุกพลังแสงและรับข้อความเสริมกำลังใจประจำวัน ระบบบันทึกผลประจำวันไว้บนเครื่องของคุณและรีเซ็ตใหม่อัตโนมัติในวันถัดไป",
    highlights: ["แอนิเมชันลูกแก้วเรืองแสง", "เสียงสังเคราะห์คริสตัลเปิด–ปิดได้", "บันทึกผลประจำวันบนเครื่องเท่านั้น"],
    artwork: amethystConfig.assets.activityOracle,
    screenshot: "/amethyst/screenshots/06-amethyst-oracle.webp",
    disclaimer: "เพื่อความบันเทิงและเสริมกำลังใจเท่านั้น ไม่สามารถทำนายหรือรับประกันผลสลากกินแบ่งรัฐบาลได้",
  },
  {
    id: "calendar",
    number: "02",
    enTitle: "CELESTIAL CALENDAR",
    thTitle: "ปฏิทินดวงดาว",
    badge: "ปฏิทินจริง",
    tagline: "ติดตามวันออกรางวัล วันเลื่อนวันหยุด และดิถีจันทร์ครบในหน้าเดียว",
    description:
      "ตรวจสอบตารางวันออกรางวัลสลากกินแบ่งรัฐบาลตามเวลาประเทศไทย (Asia/Bangkok) ครอบคลุมวันเลื่อนจากวันหยุดนักขัตฤกษ์ พร้อมดิถีจันทร์และสีมงคลประจำวัน",
    highlights: ["แสดงวันออกรางวัลและวันเลื่อน", "เปลี่ยนเดือนและปีได้อิสระ", "ดูสีมงคลและดิถีจันทร์ประจำวัน"],
    artwork: amethystConfig.assets.activityCalendar,
    screenshot: "/amethyst/screenshots/07-celestial-calendar.webp",
    disclaimer: "ข้อมูลสีมงคลและดิถีจันทร์จัดทำเพื่อความบันเทิงทางวัฒนธรรม กำหนดการออกรางวัลอ้างอิงตามประกาศทางการของ GLO",
  },
  {
    id: "stats",
    number: "03",
    enTitle: "ASTRAL STATISTICS",
    thTitle: "สถิติแห่งดวงดาว",
    badge: "ข้อมูล GLO จริง",
    tagline: "วิเคราะห์ความถี่ตัวเลขจากผลสลากย้อนหลังจริงอย่างโปร่งใส",
    description:
      "ประมวลผลสถิติความถี่ตัวเลขรางวัลที่ 1 เลขท้าย 2 ตัว เลขหน้า 3 ตัว และเลขท้าย 3 ตัวจากผลสลากย้อนหลังจริงที่ดึงมาจากสำนักงานสลากกินแบ่งรัฐบาล",
    highlights: ["คำนวณจากผลรางวัลจริงของ GLO", "แสดงความถี่เลขโดด 0–9 และเลขออกบ่อย", "ไม่ใช้ตัวเลขจำลองหรือแต่งข้อมูล"],
    artwork: amethystConfig.assets.activityStats,
    screenshot: "/amethyst/screenshots/05-activities-hub.webp",
    disclaimer: "สถิติย้อนหลังมีไว้เพื่อการวิเคราะห์ข้อมูลในอดีตเท่านั้น ไม่สามารถใช้ทำนายหรือรับประกันผลในงวดถัดไปได้",
  },
  {
    id: "cards",
    number: "04",
    enTitle: "MYSTIC CARDS",
    thTitle: "ไพ่แห่งมนตรา",
    badge: "เปิดได้วันละ 1 ใบ",
    tagline: "เลือกไพ่ออราเคิล 1 ใบจากสำรับอเมทิสต์พร้อมการพลิกไพ่ 3 มิติ",
    description:
      "สัมผัสประสบการณ์เปิดไพ่ออราเคิลพร้อมลายหลังไพ่อเมทิสต์และแอนิเมชันพลิกไพ่ 3 มิติ เพื่อรับข้อความข้อคิดและกำลังใจประจำวัน",
    highlights: ["ลายหลังไพ่เฉพาะของ Amethyst Fortune", "แอนิเมชันพลิกไพ่ 3D นุ่มนวล", "จำกัดการเปิดวันละ 1 ใบเพื่อความหมายพิเศษ"],
    artwork: amethystConfig.assets.activityCards,
    screenshot: "/amethyst/screenshots/08-mystic-cards.webp",
    disclaimer: "จัดทำขึ้นเพื่อความบันเทิงและสร้างแรงบันดาลใจเท่านั้น ไม่เกี่ยวข้องกับการพยากรณ์ผลสลากกินแบ่งรัฐบาล",
  },
  {
    id: "match",
    number: "05",
    enTitle: "CRYSTAL MATCH",
    thTitle: "เกมจับคู่อัญมณี 6×6",
    badge: "Offline 100%",
    tagline: "มินิเกม Match-3 เรียงอัญมณี 6 ชนิด สะสมคอมโบเล่นเพลินแบบออฟไลน์",
    description:
      "ผ่อนคลายกับเกมจับคู่อัญมณี 6 ชนิดบนกระดาน 6×6 ทำคอมโบต่อเนื่องพร้อมเสียงเอฟเฟกต์คริสตัล และบันทึกสถิติคะแนนสูงสุดไว้บนเครื่องของคุณ เล่นได้แม้ไม่มีอินเทอร์เน็ต",
    highlights: ["อัญมณี 6 ชนิดออกแบบเฉพาะธีม", "บันทึก High Score ในเครื่อง", "เล่นออฟไลน์ได้ 100%"],
    artwork: amethystConfig.assets.activityMatch,
    screenshot: "/amethyst/screenshots/09-crystal-match-6x6.webp",
    disclaimer: "มินิเกมเพื่อความบันเทิงเท่านั้น ไม่มีการเดิมพัน ไม่มีการเติมเงิน และไม่มีการแลกรางวัลเป็นเงินจริง",
  },
];

export interface AppFeatureChapter {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  bullets: string[];
  screenshot: string;
  screenshotAlt: string;
  accentArtwork?: string;
}

export const APP_FEATURE_CHAPTERS: AppFeatureChapter[] = [
  {
    id: "check-all-prizes",
    eyebrow: "INSTANT VERIFICATION",
    title: "ตรวจผลสลากครบทุกรางวัล พร้อมผลย้อนหลัง 24 งวด",
    description:
      "กรอกหมายเลข 6 หลักเพื่อตรวจสอบรางวัลครบทุกประเภท ตั้งแต่รางวัลที่ 1–5 รางวัลข้างเคียง เลขหน้า 3 ตัว เลขท้าย 3 ตัว ไปจนถึงเลขท้าย 2 ตัว พร้อมเลือกตรวจงวดย้อนหลังได้ถึง 24 งวด",
    bullets: [
      "ดึงผลรางวัลตรงจาก Open API ของสำนักงานสลากกินแบ่งรัฐบาล (GLO)",
      "รองรับงวดที่เลื่อนวันออกรางวัลจากวันหยุดนักขัตฤกษ์อัตโนมัติ",
      "เก็บแคชผลสลากบนเครื่องเพื่อเปิดดูย้อนหลังได้แม้ช่วงสัญญาณอ่อน",
    ],
    screenshot: "/amethyst/screenshots/03-checker-win-result.webp",
    screenshotAlt: "หน้าจอตรวจผลสลากกินแบ่งรัฐบาลครบทุกรางวัลในแอปเจ๊นุ๊กบารมี",
    accentArtwork: amethystConfig.assets.winCelebration,
  },
  {
    id: "my-tickets",
    eyebrow: "PERSONAL GRIMOIRE",
    title: "สมุดบันทึกสลากของฉัน (My Tickets) ตรวจยกชุดในครั้งเดียว",
    description:
      "จดบันทึกหมายเลขสลากที่คุณถือครองไว้ในสมุดบันทึกส่วนตัว ระบุจำนวนใบและโน้ตช่วยจำ เมื่อถึงเวลาประกาศผลสามารถตรวจสลากทุกใบในงวดนั้นพร้อมกันได้ทันที",
    bullets: [
      "บันทึกหมายเลขสลากไว้ใน Local Storage บนเครื่องผู้ใช้เท่านั้น ไม่ส่งขึ้นเซิร์ฟเวอร์",
      "ไม่ต้องสมัครสมาชิก ไม่ต้องกรอกเบอร์โทรหรือข้อมูลส่วนตัว",
      "ลบทีละรายการหรือล้างข้อมูลทั้งหมดบนเครื่องได้เองทุกเมื่อ",
    ],
    screenshot: "/amethyst/screenshots/04-my-tickets-batch-check.webp",
    screenshotAlt: "หน้าจอสมุดบันทึกสลากของฉันและการตรวจผลแบบชุดในแอปเจ๊นุ๊กบารมี",
  },
  {
    id: "countdown-alerts",
    eyebrow: "ASTRAL NOTIFICATION",
    title: "นับถอยหลังวันออกรางวัล พร้อมระบบแจ้งเตือน 3 ช่วงเวลา",
    description:
      "ไม่พลาดวันสำคัญด้วยนาฬิกานับถอยหลังตามเขตเวลาประเทศไทย (Asia/Bangkok) และการแจ้งเตือนบนอุปกรณ์ 3 ช่วงเวลาที่คุณเลือกเปิด–ปิดได้เอง",
    bullets: [
      "เช้าวันออกรางวัล 09:00 น. — เตือนเตรียมสลากในสมุดบันทึก",
      "ก่อนออกรางวัล 30 นาที 15:00 น. — เตือนใกล้เวลาออกรางวัล 15:30 น.",
      "ชวนตรวจผล 16:15 น. — เตือนเข้ามาตรวจผลล่าสุดจาก GLO โดยตรง",
    ],
    screenshot: "/amethyst/screenshots/11-settings-notifications.webp",
    screenshotAlt: "หน้าจอตั้งค่าการแจ้งเตือนวันออกรางวัลในแอปเจ๊นุ๊กบารมี",
  },
  {
    id: "news-and-history",
    eyebrow: "CURATED LOTTERY NEWS",
    title: "ติดตามข่าวสารสลากกินแบ่งรัฐบาลและตารางงวดย้อนหลัง",
    description:
      "รวมข่าวประกาศสำคัญ กำหนดการเลื่อนวันออกรางวัล และข่าวสารเกี่ยวกับสลากกินแบ่งรัฐบาลจากสำนักข่าวไทยผ่าน RSS โดยคัดกรองเนื้อหาที่ไม่เหมาะสมออกอัตโนมัติ",
    bullets: [
      "เชื่อมลิงก์เปิดอ่านข่าวฉบับเต็มจากสำนักข่าวต้นฉบับโดยตรง",
      "ระบบคัดกรองคำต้องห้าม ตัดเนื้อหาเว็บพนันและหวยใต้ดินออกอัตโนมัติ",
      "สลับเลือกงวดย้อนหลังได้รวดเร็วผ่านตัวเลือกงวดที่ออกแบบเฉพาะ",
    ],
    screenshot: "/amethyst/screenshots/10-live-news-rss.webp",
    screenshotAlt: "หน้าจอข่าวสารสลากกินแบ่งรัฐบาลในแอปเจ๊นุ๊กบารมี",
    accentArtwork: amethystConfig.assets.newsBanner,
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "แอปเจ๊นุ๊กบารมีคืออะไร?",
    answer:
      "เจ๊นุ๊กบารมี (Jenukbarami — Amethyst Fortune) เป็นแอปพลิเคชันอิสระสำหรับตรวจสอบผลสลากกินแบ่งรัฐบาล ตรวจผลย้อนหลัง บันทึกหมายเลขสลากส่วนตัว ติดตามข่าวสารสลาก และร่วมกิจกรรมเพื่อความบันเทิง 5 รูปแบบในธีมคริสตัลอเมทิสต์",
  },
  {
    question: "ข้อมูลผลสลากมาจากไหน น่าเชื่อถือหรือไม่?",
    answer:
      "แอปดึงข้อมูลผลรางวัลจาก Open API ของสำนักงานสลากกินแบ่งรัฐบาล (https://www.glo.or.th/) โดยตรง อย่างไรก็ตาม แอปเจ๊นุ๊กบารมีพัฒนาโดยผู้พัฒนาอิสระ ไม่ใช่แอปทางการของหน่วยงานรัฐ ผู้ใช้ควรตรวจสอบยืนยันผลรางวัลกับประกาศทางการของสำนักงานสลากกินแบ่งรัฐบาลอีกครั้งก่อนดำเนินการขึ้นเงินรางวัล",
  },
  {
    question: "สามารถตรวจสลากย้อนหลังได้หรือไม่?",
    answer:
      "ได้ครับ แอปรองรับการเลือกดูและตรวจผลสลากย้อนหลัง 24 งวด รวมถึงรองรับการค้นหางวดที่มีการเลื่อนวันออกรางวัลจากวันหยุดนักขัตฤกษ์โดยอัตโนมัติ",
  },
  {
    question: "จำเป็นต้องสมัครสมาชิกหรือเข้าสู่ระบบหรือไม่?",
    answer:
      "ไม่จำเป็นครับ แอปไม่มีระบบสมัครสมาชิก ไม่ขอชื่อ เบอร์โทรศัพท์ อีเมล หรือตำแหน่ง GPS ข้อมูลหมายเลขสลากที่บันทึก การตั้งค่า และคะแนนมินิเกมทั้งหมดถูกจัดเก็บไว้ภายในเครื่องของคุณเท่านั้น (Local Storage)",
  },
  {
    question: "แอปสามารถซื้อขายสลาก หรือรับเดิมพันได้หรือไม่?",
    answer:
      "ไม่ได้ครับ แอปเจ๊นุ๊กบารมีไม่มีระบบซื้อขายสลาก ไม่มีระบบฝาก–ถอนเงิน ไม่มีการเดิมพัน ไม่มีการพนัน และไม่มีลิงก์เชื่อมต่อไปยังเว็บไซต์รับเดิมพันใด ๆ",
  },
  {
    question: "กิจกรรมพยากรณ์และสถิติสามารถทำนายผลสลากได้จริงหรือไม่?",
    answer:
      "ไม่สามารถทำนายหรือรับประกันผลสลากได้ครับ กิจกรรมลูกแก้วพยากรณ์ (Amethyst Oracle), ไพ่แห่งมนตรา (Mystic Cards) และปฏิทินสีมงคลจัดทำขึ้นเพื่อความบันเทิงและเสริมกำลังใจเท่านั้น ส่วนสถิติแห่งดวงดาว (Astral Statistics) เป็นเพียงการสรุปความถี่จากผลในอดีต ไม่สามารถรับประกันผลในอนาคตได้",
  },
  {
    question: "สามารถเปิด–ปิดการแจ้งเตือนวันออกรางวัลได้อย่างไร?",
    answer:
      "สามารถเปิด–ปิดได้ทุกเมื่อจากเมนูตั้งค่าภายในแอป โดยเลือกเปิดหรือปิดได้ทั้งสวิตช์หลักและแยกตามช่วงเวลา 3 ช่วง (09:00 น., 15:00 น. และ 16:15 น.) นอกจากนี้ยังสามารถปิดสิทธิ์การแจ้งเตือนผ่านการตั้งค่าของระบบปฏิบัติการบนมือถือได้โดยตรง",
  },
  {
    question: "ติดต่อผู้พัฒนาหรือสอบถามเรื่องข้อมูลส่วนตัวได้อย่างไร?",
    answer:
      "สามารถดูรายละเอียดช่องทางติดต่อได้ที่หน้า Contact & Support (/app/contact) และอ่านรายละเอียดการจัดการข้อมูลรวมถึงวิธีล้างข้อมูลในเครื่องได้ที่หน้า Privacy Policy (/app/privacy) ครับ",
  },
];

export function buildSoftwareApplicationJsonLd() {
  const hasPlay = Boolean(amethystConfig.stores.googlePlayUrl);
  const hasIos = Boolean(amethystConfig.stores.appStoreUrl);
  const osList = [
    ...(hasPlay || (!hasPlay && !hasIos) ? ["Android"] : []),
    ...(hasIos ? ["iOS"] : []),
  ];

  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: `${amethystConfig.appNameTh} (${amethystConfig.appNameEn})`,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: osList.join(", "),
    inLanguage: "th",
    url: amethystConfig.canonicalBase,
    description:
      "แอปพลิเคชันตรวจผลสลากกินแบ่งรัฐบาลครบทุกรางวัล ผลสลากย้อนหลัง 24 งวด สมุดบันทึกสลากของฉัน ข่าวสารสลาก และกิจกรรมเพื่อความบันเทิงธีม Amethyst Fortune",
    image: new URL(amethystConfig.assets.brandEmblem, site.url).toString(),
    softwareVersion: amethystConfig.androidVersionName,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "THB",
    },
  };

  if (amethystConfig.developer.name) {
    data.author = {
      "@type": "Organization",
      name: amethystConfig.developer.name,
    };
  }

  return data;
}
