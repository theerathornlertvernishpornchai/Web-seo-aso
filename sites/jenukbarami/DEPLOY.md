# Auto deploy — เจ๊นุ๊กบารมีมหาเฮง

เมื่อ push/merge เข้า `main` ที่แตะ `sites/jenukbarami/`  
GitHub Actions จะ build Next standalone แล้วอัปโหลดเข้า Server Deploy

Workflow: [`.github/workflows/deploy-jenukbarami.yml`](../../.github/workflows/deploy-jenukbarami.yml)

## Secrets

| Name | ความหมาย |
| --- | --- |
| `NEWS_INTAKE_BASE_URL` | เช่น `https://bluedragon-th.xyz` |
| `NEWS_INTAKE_API_KEY` | admin API key (อัปโหลด zip) |
| `JENUKBARAMI_SITE_ID` | site id ใน Server Deploy |
| `NEWS_FEED_API_KEY_JENUKBARAMI` | consumer key สำหรับดึง `/v1/feed` (ถ้าไม่ตั้ง จะใช้ `NEWS_FEED_API_KEY`) |

## ฟีดข่าว

ไซต์ดึง `GET /v1/feed` และ `GET /v1/stories/:id` จาก News Intake  
หน้าแรก + `/news` + `/news/[id]` แสดงข่าวที่เผยแพร่แล้วตามสิทธิ์ของ key
