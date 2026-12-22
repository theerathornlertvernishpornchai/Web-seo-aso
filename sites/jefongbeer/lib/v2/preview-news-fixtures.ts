export type PreviewNewsFixture = {
  id: string;
  caseName: string;
  href: string;
  title: string;
  summary: string;
  publishedAt: string;
  kicker: string;
  imageUrl?: string;
};

export const previewNewsFixtures: PreviewNewsFixture[] = [
  {
    id: "with-image",
    caseName: "มีรูปภาพ",
    href: "#news-fixture-with-image",
    title: "TEST DATA — ข่าวตัวอย่างที่มีรูปภาพ",
    summary: "ข้อมูลตัวอย่างสำหรับตรวจ News Card กรณีมีรูป ไม่ใช่ข่าวจากฟีด Production",
    publishedAt: "2026-12-12T05:22:00.000Z",
    kicker: "TEST DATA",
    imageUrl: "/portrait-a.webp",
  },
  {
    id: "without-image",
    caseName: "ไม่มีรูปภาพ",
    href: "#news-fixture-without-image",
    title: "TEST DATA — ข่าวตัวอย่างที่ไม่มีรูปภาพ",
    summary: "ข้อมูลตัวอย่างสำหรับตรวจ News Card กรณีไม่มีรูป ไม่ใช่ข่าวจากฟีด Production",
    publishedAt: "2026-12-09T05:00:00.000Z",
    kicker: "ข้อมูลตัวอย่าง",
  },
  {
    id: "long-title",
    caseName: "หัวข้อยาว",
    href: "#news-fixture-long-title",
    title:
      "TEST DATA — หัวข้อข่าวตัวอย่างที่ยาวมากสำหรับตรวจการตัดบรรทัดบนการ์ดข่าวของ Design System โดยไม่ใช้ชื่อเรื่องจากหน้าสาธารณะหรือฟีดจริง",
    summary: "ข้อมูลตัวอย่างสำหรับตรวจหัวข้อยาวบน Desktop, Tablet และ Mobile",
    publishedAt: "2026-12-01T03:00:00.000Z",
    kicker: "TEST DATA",
  },
  {
    id: "details",
    caseName: "รายละเอียดข่าว",
    href: "#news-fixture-details",
    title: "TEST DATA — ข่าวตัวอย่างที่มีรายละเอียด",
    summary:
      "ข้อมูลตัวอย่างสำหรับตรวจย่อหน้าข่าวที่ยาวขึ้น การ์ดนี้ใช้ข้อความสมมติที่ติดป้าย TEST DATA ชัดเจน ไม่ดึงเนื้อหาจาก CMS API หรือหน้า /news และไม่ใช้แทนข่าวจริงบนเว็บไซต์",
    publishedAt: "2026-11-16T04:30:00.000Z",
    kicker: "ข้อมูลตัวอย่าง",
    imageUrl: "/portrait-b.webp",
  },
];
