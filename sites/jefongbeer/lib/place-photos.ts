export type PlacePhoto = {
  src: string;
  alt: string;
  credit: string;
  creditUrl: string;
};

export const placePhotos: Record<string, PlacePhoto> = {
  "wat-saman-rattanaram": {
    src: "/places/wat-saman-rattanaram/wat-saman-rattanaram-01-ganesha-cover.webp",
    alt: "พระพิฆเนศปางนอนสีชมพู มุมกว้าง วัดสมานรัตนาราม จังหวัดฉะเชิงเทรา",
    credit: "Vee Satayamas · CC BY-SA 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Lord_Ganesh_statue_in_Chachoengsao.jpg",
  },
  "kham-chanod": {
    src: "/places/kham-chanot/kham-chanot-01-forest-cover.webp",
    alt: "ป่าคำชะโนดและผืนน้ำ คำชะโนด จังหวัดอุดรธานี",
    credit: "Mekanourak · CC BY-SA 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Wat_Kham_Chanot_Udon_Thani_14_Oct_2022.jpg",
  },
  "wat-chulamani": {
    src: "/places/wat-chulamani/wat-chulamani-01-temple-hall-cover.webp",
    alt: "ภายในอาคารวัดและพระประธานพร้อมจิตรกรรม วัดจุฬามณี จังหวัดสมุทรสงคราม",
    credit: "กสิณธร ราชโอรส · CC BY-SA 4.0",
    creditUrl:
      "https://commons.wikimedia.org/wiki/File:%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%88%E0%B8%B8%E0%B8%AC%E0%B8%B2%E0%B8%A1%E0%B8%93%E0%B8%B5_%E0%B8%AD.%E0%B8%AD%E0%B8%B1%E0%B8%A1%E0%B8%9E%E0%B8%A7%E0%B8%B2_%E0%B8%88.%E0%B8%AA%E0%B8%A1%E0%B8%B8%E0%B8%97%E0%B8%A3%E0%B8%AA%E0%B8%87%E0%B8%84%E0%B8%A3%E0%B8%B2%E0%B8%A1_(5).jpg",
  },
  "erawan-shrine": {
    src: "/places/erawan-shrine.webp",
    alt: "ศาลท้าวมหาพรหมเอราวัณยามค่ำ",
    credit: "Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Erawan_Shrine_at_Night.jpg",
  },
  "wat-sothon": {
    src: "/places/wat-sothon/wat-sothon-01-temple.webp",
    alt: "พระอุโบสถสีขาวและทอง วัดโสธรวรารามวรวิหาร จังหวัดฉะเชิงเทรา",
    credit: "Setthapongp · CC BY-SA 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Sotorn02.jpg",
  },
  "doi-suthep": {
    src: "/places/doi-suthep/wat-phra-that-doi-suthep-01-golden-chedi.webp",
    alt: "พระธาตุสีทอง วัดพระธาตุดอยสุเทพราชวรวิหาร จังหวัดเชียงใหม่",
    credit: "Christophe95 · CC BY-SA 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Chedi_of_Wat_Phra_That_Doi_Suthep_1.jpg",
  },
  "wat-phra-kaew": {
    src: "/places/wat-phra-kaew/wat-phra-kaew-01-evening.webp",
    alt: "อาคารและเจดีย์ประดับไฟยามเย็น วัดพระศรีรัตนศาสดาราม จังหวัดกรุงเทพมหานคร",
    credit: "กสิณธร ราชโอรส · CC BY-SA 4.0",
    creditUrl:
      "https://commons.wikimedia.org/wiki/File:(2022)_%E0%B8%9E%E0%B8%A3%E0%B8%B0%E0%B8%9A%E0%B8%A3%E0%B8%A1%E0%B8%A1%E0%B8%AB%E0%B8%B2%E0%B8%A3%E0%B8%B2%E0%B8%8A%E0%B8%A7%E0%B8%B1%E0%B8%87%E0%B9%81%E0%B8%A5%E0%B8%B0%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%9E%E0%B8%A3%E0%B8%B0%E0%B8%A8%E0%B8%A3%E0%B8%B5%E0%B8%A3%E0%B8%B1%E0%B8%95%E0%B8%99%E0%B8%A8%E0%B8%B2%E0%B8%AA%E0%B8%94%E0%B8%B2%E0%B8%A3%E0%B8%B2%E0%B8%A1_%E0%B9%80%E0%B8%82%E0%B8%95%E0%B8%9E%E0%B8%A3%E0%B8%B0%E0%B8%99%E0%B8%84%E0%B8%A3_%E0%B8%81%E0%B8%A3%E0%B8%B8%E0%B8%87%E0%B9%80%E0%B8%97%E0%B8%9E%E0%B8%A1%E0%B8%AB%E0%B8%B2%E0%B8%99%E0%B8%84%E0%B8%A3_(28).jpg",
  },
  "wat-arun": {
    src: "/places/wat-arun/wat-arun-01-prang.webp",
    alt: "พระปรางค์และอาคารโดยรอบ วัดอรุณราชวรารามราชวรมหาวิหาร จังหวัดกรุงเทพมหานคร",
    credit: "กสิณธร ราชโอรส · CC BY-SA 4.0",
    creditUrl:
      "https://commons.wikimedia.org/wiki/File:(2020)_%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%AD%E0%B8%A3%E0%B8%B8%E0%B8%93%E0%B8%A3%E0%B8%B2%E0%B8%8A%E0%B8%A7%E0%B8%A3%E0%B8%B2%E0%B8%A3%E0%B8%B2%E0%B8%A1%E0%B8%A3%E0%B8%B2%E0%B8%8A%E0%B8%A7%E0%B8%A3%E0%B8%A1%E0%B8%AB%E0%B8%B2%E0%B8%A7%E0%B8%B4%E0%B8%AB%E0%B8%B2%E0%B8%A3_%E0%B9%80%E0%B8%82%E0%B8%95%E0%B8%9A%E0%B8%B2%E0%B8%87%E0%B8%81%E0%B8%AD%E0%B8%81%E0%B9%83%E0%B8%AB%E0%B8%8D%E0%B9%88_%E0%B8%81%E0%B8%A3%E0%B8%B8%E0%B8%87%E0%B9%80%E0%B8%97%E0%B8%9E%E0%B8%A1%E0%B8%AB%E0%B8%B2%E0%B8%99%E0%B8%84%E0%B8%A3_(5).jpg",
  },
  "wat-pho": {
    src: "/places/wat-pho/wat-pho-01-temple-building.webp",
    alt: "อาคารวัดและเสารอบระเบียง วัดพระเชตุพนวิมลมังคลารามราชวรมหาวิหาร จังหวัดกรุงเทพมหานคร",
    credit: "กสิณธร ราชโอรส · CC BY-SA 4.0",
    creditUrl:
      "https://commons.wikimedia.org/wiki/File:(2022)_%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%9E%E0%B8%A3%E0%B8%B0%E0%B9%80%E0%B8%8A%E0%B8%95%E0%B8%B8%E0%B8%9E%E0%B8%99%E0%B8%A7%E0%B8%B4%E0%B8%A1%E0%B8%A5%E0%B8%A1%E0%B8%B1%E0%B8%87%E0%B8%84%E0%B8%A5%E0%B8%B2%E0%B8%A3%E0%B8%B2%E0%B8%A1%E0%B8%A3%E0%B8%B2%E0%B8%8A%E0%B8%A7%E0%B8%A3%E0%B8%A1%E0%B8%AB%E0%B8%B2%E0%B8%A7%E0%B8%B4%E0%B8%AB%E0%B8%B2%E0%B8%A3_%E0%B9%80%E0%B8%82%E0%B8%95%E0%B8%9E%E0%B8%A3%E0%B8%B0%E0%B8%99%E0%B8%84%E0%B8%A3_%E0%B8%81%E0%B8%A3%E0%B8%B8%E0%B8%87%E0%B9%80%E0%B8%97%E0%B8%9E%E0%B8%A1%E0%B8%AB%E0%B8%B2%E0%B8%99%E0%B8%84%E0%B8%A3_(18).jpg",
  },
  "wat-traimit": {
    src: "/places/wat-traimit/wat-traimit-01-golden-spire.webp",
    alt: "อาคารสีขาวยอดสีทอง วัดไตรมิตรวิทยารามวรวิหาร จังหวัดกรุงเทพมหานคร",
    credit: "กสิณธร ราชโอรส · CC BY-SA 4.0",
    creditUrl:
      "https://commons.wikimedia.org/wiki/File:(2022)_%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B9%84%E0%B8%95%E0%B8%A3%E0%B8%A1%E0%B8%B4%E0%B8%95%E0%B8%A3%E0%B8%A7%E0%B8%B4%E0%B8%97%E0%B8%A2%E0%B8%B2%E0%B8%A3%E0%B8%B2%E0%B8%A1%E0%B8%A7%E0%B8%A3%E0%B8%A7%E0%B8%B4%E0%B8%AB%E0%B8%B2%E0%B8%A3_%E0%B9%80%E0%B8%82%E0%B8%95%E0%B8%AA%E0%B8%B1%E0%B8%A1%E0%B8%9E%E0%B8%B1%E0%B8%99%E0%B8%98%E0%B8%A7%E0%B8%87%E0%B8%A8%E0%B9%8C_%E0%B8%81%E0%B8%A3%E0%B8%B8%E0%B8%87%E0%B9%80%E0%B8%97%E0%B8%9E%E0%B8%A1%E0%B8%AB%E0%B8%B2%E0%B8%99%E0%B8%84%E0%B8%A3_(1).jpg",
  },
  "wat-phra-that-phanom": {
    src: "/places/wat-phra-that-phanom/wat-phra-that-phanom-01-stupa.webp",
    alt: "องค์พระธาตุสีขาวและทอง วัดพระธาตุพนมวรมหาวิหาร จังหวัดนครพนม",
    credit: "Mastertongapollo · CC BY-SA 4.0",
    creditUrl:
      "https://commons.wikimedia.org/wiki/File:%E0%B8%9E%E0%B8%A3%E0%B8%B0%E0%B8%98%E0%B8%B2%E0%B8%95%E0%B8%B8%E0%B8%9E%E0%B8%99%E0%B8%A1_%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%9E%E0%B8%A3%E0%B8%B0%E0%B8%98%E0%B8%B2%E0%B8%95%E0%B8%B8%E0%B8%9E%E0%B8%99%E0%B8%A1%E0%B8%A7%E0%B8%A3%E0%B8%A1%E0%B8%AB%E0%B8%B2%E0%B8%A7%E0%B8%B4%E0%B8%AB%E0%B8%B2%E0%B8%A3.jpg",
  },
  "wat-phra-that-chae-haeng": {
    src: "/places/wat-phra-that-chae-haeng/wat-phra-that-chae-haeng-01-golden-stupa.webp",
    alt: "องค์พระธาตุสีทอง วัดพระธาตุแช่แห้ง พระอารามหลวง จังหวัดน่าน",
    credit: "กสิณธร ราชโอรส · CC BY-SA 4.0",
    creditUrl:
      "https://commons.wikimedia.org/wiki/File:(2020)_%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%9E%E0%B8%A3%E0%B8%B0%E0%B8%98%E0%B8%B2%E0%B8%95%E0%B8%B8%E0%B9%81%E0%B8%8A%E0%B9%88%E0%B9%81%E0%B8%AB%E0%B9%89%E0%B8%87_%E0%B8%AD.%E0%B8%A0%E0%B8%B9%E0%B9%80%E0%B8%9E%E0%B8%B5%E0%B8%A2%E0%B8%87_%E0%B8%88.%E0%B8%99%E0%B9%88%E0%B8%B2%E0%B8%99_(6).jpg",
  },
  "wat-rong-khun": {
    src: "/places/wat-rong-khun/wat-rong-khun-01-white-temple.webp",
    alt: "ภาพมุมกว้างอาคารสีขาวและสะพาน วัดร่องขุ่น จังหวัดเชียงราย",
    credit: "CEphoto, Uwe Aranas · CC BY-SA 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Chiang_Rai_Thailand_Wat-Rong-Khun-01.jpg",
  },
  "wat-mahathat-ayutthaya": {
    src: "/places/wat-mahathat-ayutthaya/wat-mahathat-ayutthaya-01-ruins.webp",
    alt: "ภาพมุมกว้างกลุ่มโบราณสถาน วัดมหาธาตุ จังหวัดพระนครศรีอยุธยา",
    credit: "No(0)GoodNamesLeft · CC BY-SA 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:02d_Wat_Mahathat_(NgnL)-08474.jpg",
  },
};

export function placePhoto(slug: string) {
  return placePhotos[slug];
}
