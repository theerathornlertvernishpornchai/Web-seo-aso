# ไซต์ใน monorepo นี้

repo เดียวกัน เครื่องมือ deploy เดียวกัน  
แต่ละโดเมนเป็นโฟลเดอร์ `sites/<slug>/` ของตัวเอง เพื่อไม่ปนเนื้อหาและให้แก้ไซต์ไหนแล้ว deploy แค่ไซต์นั้น

ค่าที่แยกต่อไซต์มีแค่ slug, โดเมน, และ site id  
ค่า Next ที่ต้องตรงกันสำหรับอัปโหลด zip อยู่ใน [`next-preset.mjs`](./next-preset.mjs) (`output: "standalone"`)

| โดเมน | โฟลเดอร์ | สถานะ | site id secret |
| --- | --- | --- | --- |
| แม่น้ำหนึ่ง.com | [`maenamnueng`](./maenamnueng/) | ใช้งานแล้ว | `NEWS_INTAKE_SITE_ID` |
| เจ๊ฟองเบียร์.com | [`jefongbeer`](./jefongbeer/) | โครง Next.js | `JEFONGBEER_SITE_ID` |
| เจ๊นุ๊กบารมีมหาเฮง.com | [`jenukbarami`](./jenukbarami/) | โครง Next.js | `JENUKBARAMI_SITE_ID` |

Secrets ที่ใช้ร่วมกัน: `NEWS_INTAKE_BASE_URL`, `NEWS_INTAKE_API_KEY`

## CI/CD

| รายการ | รายละเอียด |
| --- | --- |
| Workflow | `.github/workflows/deploy-<slug>.yml` |
| Trigger | `push` ไป `main` + `paths: sites/<slug>/**` |
| ปลายทาง | News Intake → Server Deploy (อัปโหลด zip) |

Workflow ของสองไซต์ใหม่จะทำงานหลัง merge เข้า `main` และตั้ง site id แล้ว  
รายละเอียด: [`jefongbeer/DEPLOY.md`](./jefongbeer/DEPLOY.md), [`jenukbarami/DEPLOY.md`](./jenukbarami/DEPLOY.md)
