import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const dataPath = path.join(root, "data", "lottery-news.json");
const publicDir = path.join(root, "public", "news");
const coverBg = path.join(publicDir, "_cover-bg.jpg");
const innerBg = path.join(publicDir, "_inner-bg.jpg");

const draws = [
  {
    date: "2026-01-02",
    publishedAt: "2026-01-02",
    featured: ["3", "0", "6", "8"],
    twoDigit: ["30", "36", "38", "06", "08", "68"],
    threeDigit: ["306", "068"],
    fourDigit: ["3068"],
    extra: ["ระวังเลข 6 พลิกเป็น 9 เช่น 09 39 98 ตามที่สื่อรายงาน"],
    sources: [
      { name: "ข่าวสด", url: "https://www.khaosod.co.th/lottery/news_10083322", publishedAt: "2026-01-02", note: "รายงานเลข 2 ตัว 30 36 38 06 08 68 และเลข 4 ตัว 3068" },
      { name: "Sanook", url: "https://www.sanook.com/news/9865294/", publishedAt: "2026-01-02", note: "รายงานชุดเดียวกันของงวด 2 มกราคม 2569" },
      { name: "Bright TV", url: "https://www.brighttv.co.th/news/mae-nam-nueng-lottery-new-year-2", publishedAt: "2025-12-29", note: "รายงานแนวทางเลข 3 0 6 8 เลข 3 ตัว 306 068 และเลข 2 ตัวชุดเดียวกัน" },
    ],
  },
  {
    date: "2026-01-17",
    publishedAt: "2026-01-13",
    featured: ["0", "7", "8", "2"],
    twoDigit: ["07", "08", "02", "78", "72", "82"],
    threeDigit: ["078", "782"],
    fourDigit: ["0782"],
    extra: [],
    sources: [
      { name: "เดลินิวส์", url: "https://www.dailynews.co.th/news/5497217/", publishedAt: "2026-01-13", note: "รายงานเลข 4 ตัว 0782 และเลข 2 ตัว 07 08 02 78 72 82" },
      { name: "Bright TV", url: "https://www.brighttv.co.th/news/teacher-day-lottery-by-mae-nam-nueng", publishedAt: "2026-01-12", note: "รายงานแนวทาง 0 7 8 2 เลข 3 ตัว 078 782 และเลข 2 ตัวชุดเดียวกัน" },
      { name: "Sanook", url: "https://www.sanook.com/news/9868270/", publishedAt: "2026-01-15", note: "สรุปเลข 2 ตัวและเลข 4 ตัวของงวดวันครู 17 มกราคม 2569" },
    ],
  },
  {
    date: "2026-02-01",
    publishedAt: "2026-01-30",
    featured: ["4"],
    twoDigit: ["54", "56", "52", "46", "42", "62"],
    threeDigit: ["546", "462"],
    fourDigit: ["5462"],
    extra: [],
    sources: [
      { name: "สยามนิวส์", url: "https://www.siamnews.com/lifestyle/lotto/37502", publishedAt: "2026-01-30", note: "รายงานเลขเด่น 4 เลข 2 ตัว 54 56 52 46 42 62 และเลข 4 ตัว 5462" },
      { name: "Sanook", url: "https://www.sanook.com/news/9870522/", publishedAt: "2026-02-01", note: "สรุปชุดเดียวกันก่อนวันออกรางวัล" },
      { name: "Bright TV", url: "https://www.brighttv.co.th/news/mae-nam-nueng-lottery-predictions-for-february", publishedAt: "2026-01-26", note: "รายงานแนวทาง 5 4 6 2 เลข 3 ตัว 546 462 และเลข 2 ตัวชุดเดียวกัน" },
    ],
  },
  {
    date: "2026-02-16",
    publishedAt: "2026-02-13",
    featured: ["0", "1", "4", "2"],
    twoDigit: ["01", "04", "02", "14", "12", "42"],
    threeDigit: [],
    fourDigit: ["0142"],
    extra: [],
    sources: [
      { name: "Kapook", url: "https://lottery.kapook.com/view298747.html", publishedAt: "2026-02-13", note: "รายงานเลขท้าย 2 ตัว 01 04 02 14 12 42 และเลข 4 ตัว 0142" },
      { name: "Sanook", url: "https://www.sanook.com/news/9873442/", publishedAt: "2026-02-13", note: "สรุปชุดเดียวกันของงวด 16 กุมภาพันธ์ 2569" },
      { name: "เดลินิวส์", url: "https://www.dailynews.co.th/news/5601050/", publishedAt: "2026-02-13", note: "รายงานเลข 2 ตัวและเลข 4 ตัวชุดเดียวกัน" },
    ],
  },
  {
    date: "2026-03-01",
    publishedAt: "2026-02-25",
    featured: ["1"],
    twoDigit: ["13", "12", "16", "32", "36", "26"],
    threeDigit: ["132", "326", "136"],
    fourDigit: ["1326"],
    extra: ["ข่าวสดรายงานเพิ่มว่าเพจของแม่น้ำหนึ่งโพสต์เลข 1087 ก่อนวันหวยออก"],
    sources: [
      { name: "Sanook", url: "https://www.sanook.com/news/9875398/", publishedAt: "2026-02-25", note: "รายงานเลขฟัน 1 เลข 2 ตัว 13 12 16 32 36 26 และเลข 4 ตัว 1326" },
      { name: "ข่าวสด", url: "https://www.khaosod.co.th/lottery/news_10154246", publishedAt: "2026-02-28", note: "รายงานเลขฟัน 1 เลข 2 ตัวชุดเดียวกัน เลข 4 ตัว 1326 และเลข 1087" },
      { name: "เดลินิวส์", url: "https://www.dailynews.co.th/news/5630070/", publishedAt: "2026-02-24", note: "รายงานเลข 3 ตัว 132 136 326 และเลข 2 ตัวชุดเดียวกัน" },
    ],
  },
  {
    date: "2026-03-16",
    publishedAt: "2026-03-15",
    featured: ["7", "1", "4", "0"],
    twoDigit: ["71", "74", "70", "14", "10", "40"],
    threeDigit: [],
    fourDigit: ["7140"],
    extra: [],
    sources: [
      { name: "ข่าวสด", url: "https://www.khaosod.co.th/lottery/news_10172096", publishedAt: "2026-03-15", note: "รายงานเลข 2 ตัว 71 74 70 14 10 40 และเลข 4 ตัว 7140" },
      { name: "Sanook", url: "https://www.sanook.com/news/9878018/", publishedAt: "2026-03-15", note: "สรุปชุดเดียวกันของงวด 16 มีนาคม 2569" },
      { name: "Thaiger", url: "https://thethaiger.com/th/news/1543165/", publishedAt: "2026-03-12", note: "รายงานเลข 2 ตัวและเลข 4 ตัวชุดเดียวกัน" },
    ],
  },
  {
    date: "2026-04-01",
    publishedAt: "2026-03-28",
    featured: ["7", "9", "1", "4"],
    twoDigit: ["79", "74", "71", "41", "94", "19"],
    threeDigit: ["794", "714", "914", "791"],
    fourDigit: ["7914"],
    extra: ["แหล่งรายงานเลขกัน 75", "ข่าวสดรายงานเลขธูป 747 และเลขฟัน 7 ก่อนวันหวยออก"],
    sources: [
      { name: "ข่าวสด", url: "https://www.khaosod.co.th/lottery/news_10188979", publishedAt: "2026-03-28", note: "รายงานเลขฟัน 7 9 1 4 เลขกัน 75 เลข 2 ตัว 3 ตัว และเลข 4 ตัว 7914" },
      { name: "Sanook", url: "https://www.sanook.com/news/9880410/", publishedAt: "2026-03-26", note: "สรุปชุดเดียวกันของงวด 1 เมษายน 2569" },
      { name: "ข่าวสด", url: "https://www.khaosod.co.th/lottery/news_10194472", publishedAt: "2026-04-01", note: "รายงานเลขธูป 747 และเลขฟัน 7 ที่โพสต์ก่อนวันหวยออก" },
    ],
  },
  {
    date: "2026-04-16",
    publishedAt: "2026-04-13",
    featured: ["2", "8", "1", "6"],
    twoDigit: ["82", "12", "62", "86", "18", "61"],
    threeDigit: ["281", "816", "162"],
    fourDigit: ["2816"],
    extra: [],
    sources: [
      { name: "สยามนิวส์", url: "https://www.siamnews.com/lifestyle/lotto/42698", publishedAt: "2026-04-13", note: "รายงานเลข 2 ตัว 82 12 62 86 18 61 เลข 3 ตัว 281 816 162 และเลข 4 ตัว 2816" },
      { name: "ข่าวสด", url: "https://www.khaosod.co.th/lottery/news_10210054", publishedAt: "2026-04-15", note: "รายงานเลข 4 ตัว 2816 และเลข 2 ตัว 82 62 18 12 86 61" },
    ],
  },
  {
    date: "2026-05-02",
    publishedAt: "2026-05-01",
    featured: ["5"],
    twoDigit: ["96", "95", "65"],
    threeDigit: ["965"],
    fourDigit: [],
    extra: ["สยามนิวส์รายงานเลขธูป 396 จากการไลฟ์วันที่ 30 เมษายน 2569"],
    sources: [
      { name: "TNN", url: "https://www.tnnthailand.com/lotto/news/233296/", publishedAt: "2026-05-01", note: "รายงานเลขเดี่ยว 5 เลขท้าย 2 ตัว 96 95 65 และเลขท้าย 3 ตัว 965" },
      { name: "สยามนิวส์", url: "https://www.siamnews.com/lifestyle/lotto/43882", publishedAt: "2026-05-02", note: "รายงานเลขธูป 396 จากการไลฟ์ของแม่น้ำหนึ่ง" },
    ],
  },
  {
    date: "2026-05-16",
    publishedAt: "2026-05-13",
    featured: ["8"],
    twoDigit: ["82", "40", "80", "84", "24", "20"],
    threeDigit: ["816"],
    fourDigit: ["8240"],
    extra: [],
    sources: [
      { name: "สยามนิวส์", url: "https://www.siamnews.com/lifestyle/lotto/44580", publishedAt: "2026-05-13", note: "รายงานเลข 2 ตัว 82 40 80 84 24 20 เลข 3 ตัว 816 และเลข 4 ตัว 8240" },
      { name: "ข่าวสด", url: "https://www.khaosod.co.th/lottery/news_10245532", publishedAt: "2026-05-15", note: "รายงานเลขฟัน 8 เลข 4 ตัว 8240 และเลข 2 ตัวชุดเดียวกัน" },
      { name: "Kapook", url: "https://lottery.kapook.com/view/301113", publishedAt: "2026-05-15", note: "รายงานเลขฟัน 8 เลข 2 ตัว และเลขชุด 8-2-4-0" },
    ],
  },
  {
    date: "2026-06-01",
    publishedAt: "2026-05-29",
    featured: ["7"],
    twoDigit: ["78", "29", "79", "72", "82", "89"],
    threeDigit: ["102"],
    fourDigit: ["7829"],
    extra: ["แหล่งรายงานเลขหางประทัด 99 และ 102"],
    sources: [
      { name: "Kapook", url: "https://lottery.kapook.com/view/301468", publishedAt: "2026-05-30", note: "รายงานเลขฟัน 7 เลข 2 ตัว 78 29 79 72 82 89 เลข 4 ตัว 7829 และเลขหางประทัด 99 102" },
      { name: "เดลินิวส์", url: "https://www.dailynews.co.th/news/5904485/", publishedAt: "2026-05-29", note: "รายงานชุดใบจริงและเลขหางประทัดชุดเดียวกัน" },
      { name: "ข่าวสด", url: "https://www.khaosod.co.th/lottery/news_10263655", publishedAt: "2026-05-29", note: "รายงานเลขหางประทัด 99 102" },
    ],
  },
  {
    date: "2026-06-16",
    publishedAt: "2026-06-14",
    featured: ["5"],
    twoDigit: ["57", "81", "58", "51", "71", "78"],
    threeDigit: [],
    fourDigit: ["5781"],
    extra: [],
    sources: [
      { name: "ข่าวสด", url: "https://www.khaosod.co.th/lottery/news_10282278", publishedAt: "2026-06-14", note: "รายงานเลขฟัน 5 เลข 2 ตัว 57 81 58 51 71 78 และเลข 4 ตัว 5781" },
      { name: "Kapook", url: "https://lottery.kapook.com/view/301791", publishedAt: "2026-06-16", note: "รายงานชุดเดียวกันของงวด 16 มิถุนายน 2569" },
      { name: "สยามนิวส์", url: "https://www.siamnews.com/lifestyle/lotto/46677", publishedAt: "2026-06-16", note: "รายงานเลขเด่น 5 เลข 2 ตัว และเลข 4 ตัว 5781" },
    ],
  },
  {
    date: "2026-07-01",
    publishedAt: "2026-06-30",
    featured: ["1", "2", "3", "9"],
    twoDigit: ["12", "39", "13", "19", "29", "23"],
    threeDigit: ["123", "239"],
    fourDigit: [],
    extra: ["ข่าวสดรายงานโพสต์โค้งสุดท้ายว่า ไทยเม็ดเดียว 739"],
    sources: [
      { name: "ข่าวสด", url: "https://www.khaosod.co.th/lottery/news_10304968", publishedAt: "2026-06-30", note: "รายงานเลขเด่น 1 2 3 9 เลข 2 ตัว 12 39 13 19 29 23 และเลข 3 ตัว 123 239" },
      { name: "Kapook", url: "https://lottery.kapook.com/view/302156", publishedAt: "2026-07-01", note: "รายงานชุดเดียวกันของงวด 1 กรกฎาคม 2569" },
      { name: "ข่าวสด", url: "https://www.khaosod.co.th/lottery/news_10305682", publishedAt: "2026-07-01", note: "รายงานเลข 739 จากโพสต์โค้งสุดท้าย" },
    ],
  },
  {
    date: "2026-07-16",
    publishedAt: "2026-07-14",
    featured: ["3", "9"],
    twoDigit: ["39"],
    threeDigit: ["039", "239", "339", "739", "839"],
    fourDigit: [],
    extra: ["แหล่งรายงานว่าแม่น้ำหนึ่งโชว์สลาก 5 ใบที่เลขท้ายตรงกันเป็น 39"],
    sources: [
      { name: "ข่าวสด", url: "https://www.khaosod.co.th/lottery/news_10322266", publishedAt: "2026-07-14", note: "รายงานเลขท้าย 039 239 339 739 839" },
      { name: "Kapook", url: "https://lottery.kapook.com/view/302455", publishedAt: "2026-07-14", note: "รายงานสลาก 5 ใบที่เลขท้าย 2 ตัวเป็น 39" },
      { name: "TNN", url: "https://www.tnnthailand.com/lotto/news/241103/", publishedAt: "2026-07-15", note: "สรุปเลขท้าย 39 จากภาพสลากที่แม่น้ำหนึ่งโพสต์" },
    ],
  },
  {
    date: "2026-08-01",
    publishedAt: "2026-07-29",
    featured: ["5", "3", "9", "1"],
    twoDigit: ["53", "91", "51", "59", "31", "39"],
    threeDigit: ["539", "391"],
    fourDigit: [],
    extra: [],
    sources: [
      { name: "สยามนิวส์", url: "https://www.siamnews.com/lifestyle/lotto/49912", publishedAt: "2026-07-29", note: "รายงานเลขเด่น 5 3 9 1 เลข 3 ตัว 539 391 และเลข 2 ตัว 53 91 51 59 31 39" },
      { name: "Thaiger", url: "https://thethaiger.com/th/news/1592366/", publishedAt: "2026-07-29", note: "รายงานชุดเดียวกันของงวด 1 สิงหาคม 2569" },
      { name: "เดลินิวส์", url: "https://www.dailynews.co.th/news/6070094/", publishedAt: "2026-07-31", note: "รายงานเลขเด่นและชุดเลขชุดเดียวกัน" },
    ],
  },
  {
    date: "2026-08-16",
    publishedAt: "2026-08-12",
    featured: ["7"],
    twoDigit: ["07", "14", "74", "71", "01", "04"],
    threeDigit: ["071", "714"],
    fourDigit: [],
    extra: ["แหล่งรายงานแนวทางเลข 0 7 1 4"],
    sources: [
      { name: "Kapook", url: "https://lottery.kapook.com/view/303039", publishedAt: "2026-08-12", note: "รายงานเลขเด่น 7 แนวทาง 0 7 1 4 เลข 3 ตัว 071 714 และเลข 2 ตัว 07 14 74 71 01 04" },
      { name: "TNN", url: "https://www.tnnthailand.com/lotto/news/243883/", publishedAt: "2026-08-14", note: "สรุปชุดเดียวกันของงวด 16 สิงหาคม 2569" },
      { name: "สยามนิวส์", url: "https://www.siamnews.com/lifestyle/lotto/51252", publishedAt: "2026-08-16", note: "รายงานชุดเดียวกันก่อนประกาศผล" },
    ],
  },
  {
    date: "2026-09-01",
    publishedAt: "2026-08-31",
    featured: ["8"],
    twoDigit: ["81", "82", "85", "89"],
    threeDigit: ["815", "829"],
    fourDigit: [],
    extra: ["Sanook และสยามรัฐรายงานเลขปิงปอง 739 จากคลิปที่แม่น้ำหนึ่งเผยแพร่"],
    sources: [
      { name: "สยามนิวส์", url: "https://www.siamnews.com/lifestyle/lotto/52371", publishedAt: "2026-09-01", note: "รายงานเลขเด่น 8 เลข 3 ตัว 815 829 และเลข 2 ตัว 81 82 85 89" },
      { name: "TNN", url: "https://www.tnnthailand.com/lotto/news/245544/", publishedAt: "2026-08-31", note: "สรุปชุดเดียวกันของงวด 1 กันยายน 2569" },
      { name: "Sanook", url: "https://www.sanook.com/news/9905563/", publishedAt: "2026-09-01", note: "รายงานทั้งชุดเลขเด่น 8 และเลขปิงปอง 739" },
    ],
  },
  {
    date: "2026-09-16",
    publishedAt: "2026-09-16",
    featured: ["4"],
    twoDigit: ["45", "54", "42", "52", "84"],
    threeDigit: ["452", "845", "542"],
    fourDigit: [],
    extra: [],
    sources: [
      { name: "สยามนิวส์", url: "https://www.siamnews.com/lifestyle/lotto/53368", publishedAt: "2026-09-16", note: "รายงานเลขเด่น 4 เลข 3 ตัว 452 845 542 และเลข 2 ตัว 45 54 42 52 84" },
    ],
  },
  {
    date: "2026-10-01",
    publishedAt: "2026-09-30",
    featured: ["4", "7"],
    twoDigit: ["74", "47", "37", "43", "34", "73"],
    threeDigit: ["473", "743", "374", "347"],
    fourDigit: [],
    extra: ["Bright TV รายงานอีกชุดในงวดเดียวกัน คือเลขเด่น 7 เลข 2 ตัว 70 72 23 02 03 เลข 3 ตัว 702 023 และเลข 4 ตัว 7023"],
    sources: [
      { name: "TNN", url: "https://www.tnnthailand.com/lotto/news/248410/", publishedAt: "2026-09-30", note: "รายงานเลขเด่น 4 7 เลข 2 ตัว 74 47 37 43 34 73 และเลข 3 ตัว 473 743 374 347" },
      { name: "สยามนิวส์", url: "https://www.siamnews.com/lifestyle/lotto/54312", publishedAt: "2026-09-30", note: "รายงานชุดเดียวกับ TNN ก่อนวันออกรางวัล" },
      { name: "Bright TV", url: "https://www.brighttv.co.th/lotto/mae-nam-nueng-lottery-october-2", publishedAt: "2026-09-30", note: "รายงานอีกชุด คือเลขเด่น 7 เลข 2 ตัว 70 72 23 02 03 และเลข 3 ตัว 702 023" },
    ],
  },
  {
    date: "2026-10-16",
    publishedAt: "2026-10-14",
    featured: ["2"],
    twoDigit: ["82", "62", "18", "12", "86", "61"],
    threeDigit: [],
    fourDigit: ["2816"],
    extra: [],
    sources: [
      { name: "TNN", url: "https://www.tnnthailand.com/lotto/news/249724/", publishedAt: "2026-10-14", note: "รายงานเลขเด่น 2 เลข 2 ตัว 82 62 18 12 86 61 และเลข 4 ตัว 2816" },
      { name: "สยามนิวส์", url: "https://www.siamnews.com/lifestyle/lotto/55318", publishedAt: "2026-10-15", note: "รายงานชุดเดียวกันก่อนวันออกรางวัล" },
    ],
  },
  {
    date: "2026-11-01",
    publishedAt: "2026-10-28",
    featured: ["6", "9"],
    twoDigit: ["61", "69", "49", "19", "64"],
    threeDigit: ["691", "469", "196"],
    fourDigit: [],
    extra: ["Huaynews รายงานอีกชุดในงวดเดียวกัน คือเลขฟัน 3 เลข 2 ตัว 30 36 38 06 08 68 และเลข 4 ตัว 3068"],
    sources: [
      { name: "สยามนิวส์", url: "https://www.siamnews.com/lifestyle/lotto/56237", publishedAt: "2026-10-28", note: "รายงานเลขวิ่ง 6 และ 9 เลข 2 ตัว 61 69 49 19 64 และเลข 3 ตัว 691 469 196" },
      { name: "Huaynews", url: "https://huaynews.net/post/%E0%B8%A1%E0%B8%B2%E0%B9%81%E0%B8%A5%E0%B9%89%E0%B8%A7-%E0%B9%80%E0%B8%A5%E0%B8%82%E0%B9%80%E0%B8%94%E0%B9%87%E0%B8%94-%E0%B9%81%E0%B8%A1%E0%B9%88%E0%B8%99%E0%B9%89%E0%B8%B3%E0%B8%AB%E0%B8%99%E0%B8%B6%E0%B9%88%E0%B8%87-11169-%E0%B9%80%E0%B8%AA%E0%B8%B4%E0%B8%A3%E0%B9%8C%E0%B8%9F%E0%B8%84%E0%B8%B3%E0%B9%83%E0%B8%9A%E0%B9%89%E0%B8%9E%E0%B8%A3%E0%B9%89%E0%B8%AD%E0%B8%A1%E0%B8%8A%E0%B8%B8%E0%B8%94%E0%B9%80%E0%B8%A5%E0%B8%82%E0%B8%97%E0%B9%89%E0%B8%B2%E0%B8%A2%E0%B8%87%E0%B8%A7%E0%B8%94%E0%B8%95%E0%B9%89%E0%B8%99%E0%B9%80%E0%B8%94%E0%B8%B7%E0%B8%AD%E0%B8%99", publishedAt: "2026-10-31", note: "รายงานอีกชุด คือเลขฟัน 3 เลข 2 ตัว 30 36 38 06 08 68 และเลข 4 ตัว 3068" },
    ],
  },
  {
    date: "2026-11-16",
    publishedAt: "2026-11-16",
    featured: ["8"],
    twoDigit: ["89", "86", "96"],
    threeDigit: ["896"],
    fourDigit: [],
    extra: ["ข่าวสดรายงานอีกชุดจากไลฟ์เช้าวันหวยออก คือเลขฟัน 6 และ 64 กับเลข 2 ตัว 61 14 47"],
    sources: [
      { name: "Sanook", url: "https://www.sanook.com/news/9911863/", publishedAt: "2026-11-16", note: "รายงานเลขธูป 8 9 6 เลข 2 ตัว 89 86 96 และเลข 3 ตัว 896" },
      { name: "ข่าวสด", url: "https://www.khaosod.co.th/lottery/news_10473814", publishedAt: "2026-11-16", note: "รายงานเลขฟัน 6 และ 64 พร้อมเลข 2 ตัว 61 14 47 จากไลฟ์เช้าวันออกรางวัล" },
    ],
  },
  {
    date: "2026-12-01",
    publishedAt: "2026-11-30",
    featured: ["6", "60"],
    twoDigit: ["60", "69", "62", "90", "20", "92"],
    threeDigit: [],
    fourDigit: [],
    extra: [],
    sources: [
      { name: "TNN", url: "https://www.tnnthailand.com/lotto/news/253747/", publishedAt: "2026-11-30", note: "รายงานเลขฟันเด่น 6 เลขเม็ดเดียว 60 และเลข 2 ตัว 60 69 62 90 20 92" },
      { name: "สยามนิวส์", url: "https://www.siamnews.com/lifestyle/lotto/58471", publishedAt: "2026-12-01", note: "รายงานชุดเดียวกันในเช้าวันออกรางวัล ก่อนเวลาประกาศผล" },
    ],
  },
  {
    date: "2026-12-17",
    publishedAt: "2026-12-11",
    featured: ["8"],
    twoDigit: ["84", "86", "87", "98", "96", "67"],
    threeDigit: [],
    fourDigit: ["8967"],
    extra: ["Kapook แยกเลขท้ายสองตัวบน 84 86 87 และเลขท้ายสองตัวล่าง 98 96 67"],
    upperTwo: ["84", "86", "87"],
    lowerTwo: ["98", "96", "67"],
    sources: [
      { name: "Kapook", url: "https://lottery.kapook.com/view/500941", publishedAt: "2026-12-11", note: "รายงานเลขฟัน 8 เลขบน 84 86 87 เลขล่าง 98 96 67 และเลข 4 ตัว 8967" },
    ],
  },
];

const thaiMonths = ["", "มกราคม", "กุมภาพันธ์", "มีนาคม", "เมษายน", "พฤษภาคม", "มิถุนายน", "กรกฎาคม", "สิงหาคม", "กันยายน", "ตุลาคม", "พฤศจิกายน", "ธันวาคม"];

function labelOf(date) {
  const [year, month, day] = date.split("-");
  return `${Number(day)} ${thaiMonths[Number(month)]} ${Number(year) + 543}`;
}

function drawId(date) {
  const [year, month, day] = date.split("-");
  return `${Number(year) + 543}-${month}-${day}`;
}

function escapeXml(value) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

function coverSvg(item) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg width="1200" height="675" viewBox="0 0 1200 675" xmlns="http://www.w3.org/2000/svg">
  <rect x="70" y="150" width="1060" height="380" rx="28" fill="rgba(8,28,22,0.62)"/>
  <text x="600" y="230" text-anchor="middle" fill="#e7cb96" font-size="28" font-family="Thonburi, sans-serif">แนวทางหวยแม่น้ำหนึ่ง</text>
  <text x="600" y="320" text-anchor="middle" fill="#fff8f2" font-size="54" font-family="Thonburi, sans-serif">งวด ${escapeXml(item.drawLabel)}</text>
  <text x="600" y="400" text-anchor="middle" fill="#f3e2b8" font-size="32" font-family="Thonburi, sans-serif">${escapeXml(item.summaryLine)}</text>
  <text x="600" y="470" text-anchor="middle" fill="#d8ccb4" font-size="22" font-family="Thonburi, sans-serif">รวบรวมจากแหล่งข่าว ไม่ใช่คำรับรองผลรางวัล</text>
</svg>`;
}

function innerSvg(item) {
  const rows = [
    item.featured.length ? `เลขเด่น  ${item.featured.join("  ")}` : "",
    item.twoDigit.length ? `เลข 2 ตัว  ${item.twoDigit.join("  ")}` : "",
    item.threeDigit.length ? `เลข 3 ตัว  ${item.threeDigit.join("  ")}` : "",
    item.fourDigit.length ? `เลข 4 ตัว  ${item.fourDigit.join("  ")}` : "",
  ].filter(Boolean);
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg width="1200" height="675" viewBox="0 0 1200 675" xmlns="http://www.w3.org/2000/svg">
  <rect x="90" y="70" width="1020" height="535" rx="24" fill="rgba(255,250,240,0.88)"/>
  <text x="600" y="140" text-anchor="middle" fill="#6b1d2a" font-size="34" font-family="Thonburi, sans-serif">สรุปเลขที่สื่อรายงาน งวด ${escapeXml(item.drawLabel)}</text>
  ${rows
    .map(
      (row, index) =>
        `<text x="600" y="${220 + index * 70}" text-anchor="middle" fill="#0b382b" font-size="36" font-family="Thonburi, sans-serif">${escapeXml(row)}</text>`,
    )
    .join("")}
  <text x="600" y="560" text-anchor="middle" fill="#6b6254" font-size="20" font-family="Thonburi, sans-serif">ใช้เป็นข้อมูลวัฒนธรรมและความเชื่อ ไม่รับประกันผลรางวัล</text>
</svg>`;
}

function toItem(draw) {
  const drawLabel = labelOf(draw.date);
  const id = drawId(draw.date);
  const summaryParts = [
    draw.featured.length ? `เลขเด่น ${draw.featured.join(" ")}` : "",
    draw.twoDigit.length ? `เลข 2 ตัว ${draw.twoDigit.join(" ")}` : "",
    draw.threeDigit.length ? `เลข 3 ตัว ${draw.threeDigit.join(" ")}` : "",
    draw.fourDigit.length ? `เลข 4 ตัว ${draw.fourDigit.join(" ")}` : "",
  ].filter(Boolean);
  const summary = `${draw.sources[0].name} และแหล่งอื่นรายงานแนวทางในชื่อแม่น้ำหนึ่ง งวด ${drawLabel}: ${summaryParts.join(" · ")}`;
  return {
    slug: id,
    drawDate: draw.date,
    drawId: id,
    drawLabel,
    publishedAt: draw.publishedAt,
    updatedAt: "2026-12-20",
    kicker: "แนวทางหวย",
    title: `แนวทางหวยแม่น้ำหนึ่ง งวด ${drawLabel} จากแหล่งข่าว`,
    summary,
    summaryLine: summaryParts.slice(0, 2).join(" · "),
    body: [
      `ข่าวนี้รวบรวมเฉพาะเลขที่สื่อรายงานในชื่อแม่น้ำหนึ่งก่อนหรือในวันออกรางวัลของงวด ${drawLabel} ตามวันที่สำนักงานสลากกินแบ่งรัฐบาลประกาศ`,
      summaryParts.join(" · "),
      ...draw.extra,
      `แหล่งหลักที่ใช้ในข่าวนี้คือ ${draw.sources.map((source) => source.name).join(" ")} แต่ละแหล่งมีลิงก์ให้ตรวจย้อนได้`,
      "แนวทางเลขเป็นความเชื่อส่วนบุคคล ไม่ใช่คำรับรองผล ผลรางวัลให้ยึดประกาศของสำนักงานสลากกินแบ่งรัฐบาล",
    ],
    featured: draw.featured,
    twoDigit: draw.twoDigit,
    threeDigit: draw.threeDigit,
    fourDigit: draw.fourDigit,
    upperTwo: draw.upperTwo ?? [],
    lowerTwo: draw.lowerTwo ?? [],
    cover: {
      url: `/news/${id}-cover.webp`,
      width: 1200,
      height: 675,
      alt: `ภาพปกแนวทางหวยแม่น้ำหนึ่ง งวด ${drawLabel}`,
    },
    inner: {
      url: `/news/${id}-inner.webp`,
      width: 1200,
      height: 675,
      alt: `ภาพสรุปเลขที่สื่อรายงาน งวด ${drawLabel}`,
    },
    sources: draw.sources,
    tags: ["แนวทางหวย", "แม่น้ำหนึ่ง", drawLabel],
    author: "กองบรรณาธิการ",
    seoTitle: `แนวทางหวยแม่น้ำหนึ่ง งวด ${drawLabel}`,
    metaDescription: summary,
    status: "published",
  };
}

async function writeImage(background, svg, output) {
  const overlay = await sharp(Buffer.from(svg)).png().toBuffer();
  await sharp(background).resize(1200, 675, { fit: "cover" }).composite([{ input: overlay }]).webp({ quality: 82 }).toFile(output);
}

const items = draws.map(toItem).sort((left, right) => right.drawDate.localeCompare(left.drawDate));
fs.mkdirSync(path.dirname(dataPath), { recursive: true });
fs.mkdirSync(publicDir, { recursive: true });

for (const item of items) {
  await writeImage(coverBg, coverSvg(item), path.join(publicDir, `${item.slug}-cover.webp`));
  await writeImage(innerBg, innerSvg(item), path.join(publicDir, `${item.slug}-inner.webp`));
}

fs.writeFileSync(
  dataPath,
  `${JSON.stringify({ updatedAt: "2026-12-20", source: "compiled-from-news", items }, null, 2)}\n`,
);
console.log(`wrote ${items.length} draws`);
