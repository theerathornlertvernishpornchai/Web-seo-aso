export const previewGuideFixtures: { caseName: string; record: unknown }[] = [
  {
    caseName: "ข้อมูลครบ",
    record: {
      draw: "TEST DATA — ใบแนวทางงวด 16 มกราคม 2570",
      published: "10 มกราคม 2570",
      note: "ข้อมูลตัวอย่างสำหรับตรวจ Guide Card กรณีข้อมูลครบ ไม่ใช่บันทึกจริง",
      chips: ["12", "345"],
      source: "TEST DATA แหล่งตัวอย่าง",
      href: "https://example.invalid/guide",
    },
  },
  {
    caseName: "ไม่มีวันที่เผยแพร่และแหล่งที่มา",
    record: {
      draw: "TEST DATA — บันทึกงวด 1 กุมภาพันธ์ 2570",
      note: "ข้อมูลตัวอย่างที่ไม่มีวันที่เผยแพร่และไม่มีแหล่งที่มา การ์ดต้องไม่เติมข้อมูลแทน",
      chips: ["67"],
    },
  },
  {
    caseName: "มีชื่อแหล่งแต่ไม่มีลิงก์ปลอดภัย",
    record: {
      draw: "TEST DATA — บันทึกที่ไม่ระบุงวด",
      published: "ไม่ทราบเวลาแน่ชัด",
      note: "ลิงก์ javascript: ต้องถูกตัดออก เหลือเพียงชื่อแหล่งที่มาแบบข้อความ",
      chips: [],
      source: "TEST DATA แหล่งที่ไม่มีลิงก์",
      href: "javascript:alert(1)",
    },
  },
  {
    caseName: "ชื่อยาวและคำยาวไม่มีช่องว่าง",
    record: {
      draw: "TEST DATA — ใบแนวทางงวด 16 มีนาคม 2570 ที่มีชื่อยาวมากเพื่อทดสอบการตัดบรรทัด https://example.invalid/averyveryverylongtokenwithoutanyspacesatall",
      published: "1 มีนาคม 2570",
      note: "AVERYVERYVERYLONGTOKENWITHOUTANYSPACESTOVERIFYWRAPPINGONSMALLSCREENS ข้อมูลตัวอย่างสำหรับตรวจการตัดคำ",
      chips: ["1", "22", "333", "4444", "55555", "666666", "7777777"],
      source: "TEST DATA https://example.invalid/averyveryverylongsourcenamewithoutspaces",
      href: "https://example.invalid/long",
    },
  },
  { caseName: "ข้อมูลไม่ถูกต้อง (ไม่มีหมายเหตุ)", record: { draw: "TEST DATA — ไม่มีหมายเหตุ" } },
  { caseName: "ข้อมูลไม่ถูกต้อง (ไม่ใช่ object)", record: 42 },
];
