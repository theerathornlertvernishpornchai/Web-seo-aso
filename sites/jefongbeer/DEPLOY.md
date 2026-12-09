# Auto deploy — เจ๊ฟองเบียร์

เมื่อ push/merge เข้า `main` ที่แตะ `sites/jefongbeer/`  
GitHub Actions จะ build Next standalone แล้วอัปโหลดเข้า Server Deploy

Workflow: [`.github/workflows/deploy-jefongbeer.yml`](../../.github/workflows/deploy-jefongbeer.yml)

## Secrets

| Name | ความหมาย |
| --- | --- |
| `NEWS_INTAKE_BASE_URL` | เช่น `https://bluedragon-th.xyz` |
| `NEWS_INTAKE_API_KEY` | admin API key (อัปโหลด zip) |
| `JEFONGBEER_SITE_ID` | site id ใน Server Deploy |
| `NEWS_FEED_API_KEY_JEFONGBEER` | consumer key สำหรับดึง `/v1/feed` (ถ้าไม่ตั้ง จะใช้ `NEWS_FEED_API_KEY`) |

## ฟีดข่าว

ไซต์ดึง `GET /v1/feed` และ `GET /v1/stories/:id` จาก News Intake  
หน้าแรก + `/news` + `/news/[id]` แสดงข่าวที่เผยแพร่แล้วตามสิทธิ์ของ key
