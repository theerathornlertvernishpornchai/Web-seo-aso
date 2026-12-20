# ไซต์ใน monorepo นี้

repo เดียวกัน เครื่องมือ deploy เดียวกัน  
แต่ละโดเมนเป็นโฟลเดอร์ `sites/<slug>/` ของตัวเอง เพื่อไม่ปนเนื้อหาและให้แก้ไซต์ไหนแล้ว deploy แค่ไซต์นั้น

ค่าที่แยกต่อไซต์มีแค่ slug, โดเมน, และ site id  
ค่า Next ที่ต้องตรงกันสำหรับอัปโหลด zip อยู่ใน [`next-preset.mjs`](./next-preset.mjs) (`output: "standalone"`)

| โดเมน | โฟลเดอร์ | สถานะ | site id secret |
| --- | --- | --- | --- |
| แม่น้ำหนึ่ง.com | [`maenamnueng`](./maenamnueng/) | ใช้งานแล้ว + ดึง `/v1/feed` | `NEWS_INTAKE_SITE_ID` |
| เจ๊ฟองเบียร์.com | [`jefongbeer`](./jefongbeer/) | ดึง `/v1/feed` แล้ว | `JEFONGBEER_SITE_ID` |
| เจ๊นุ๊กบารมีมหาเฮง.com | [`jenukbarami`](./jenukbarami/) | ดึง `/v1/feed` แล้ว | `JENUKBARAMI_SITE_ID` |

## ฟีดข่าว (News Intake)

ทั้งสามไซต์ดึงข่าวจาก `https://bluedragon-th.xyz` ผ่าน consumer API:

- `GET /v1/feed` — รายการข่าว
- `GET /v1/stories/:id` — ข่าวเดียว
- รูปใช้ `images[].url` ตรง ๆ

Secrets ที่เกี่ยวกับฟีด:

| Secret | ใช้กับ |
| --- | --- |
| `NEWS_FEED_API_KEY` | แม่น้ำหนึ่ง หมวด `hauy-001` |
| `NEWS_FEED_API_KEY_JEFONGBEER` | เจ๊ฟองเบียร์ เท่านั้น |
| `NEWS_FEED_API_KEY_JENUKBARAMI` | เจ๊นุ๊กบารมีมหาเฮง หมวด `hauy-003` |

แต่ละไซต์อ่านเฉพาะ secret ของตัวเอง ไม่ยืมคีย์ของอีกคน คนใหม่ให้เพิ่ม secret `NEWS_FEED_API_KEY_<SLUG>` กับหมวดของคนนั้น

รันบนเครื่องให้สร้าง `sites/<slug>/.env.local` แล้วใส่คีย์ของไซต์นั้น Next โหลดไฟล์นี้เองตอน `npm run dev` ไฟล์ถูก `.gitignore` ด้วยกฎ `.env*` จึงไม่ถูก push

CI ตอน deploy จะเขียน key ลงไฟล์ `news-feed.key` ใน zip standalone (ไม่ใส่ใน git)

Secrets deploy ที่ใช้ร่วมกัน: `NEWS_INTAKE_BASE_URL`, `NEWS_INTAKE_API_KEY`

## CI/CD

| รายการ | รายละเอียด |
| --- | --- |
| Workflow | `.github/workflows/deploy-<slug>.yml` |
| Trigger | `push` ไป `main` + `paths: sites/<slug>/**` |
| ปลายทาง | News Intake → Server Deploy (อัปโหลด zip) |

Workflow ของสองไซต์ใหม่จะทำงานหลัง merge เข้า `main` และตั้ง site id แล้ว  
รายละเอียด: [`jefongbeer/DEPLOY.md`](./jefongbeer/DEPLOY.md), [`jenukbarami/DEPLOY.md`](./jenukbarami/DEPLOY.md)
