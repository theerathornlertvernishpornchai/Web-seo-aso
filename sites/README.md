# ไซต์ใน monorepo นี้

<<<<<<< HEAD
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
=======
แต่ละโฟลเดอร์ใต้ `sites/<ชื่อ>/` เป็นเว็บหนึ่งโปรเจกต์  
**CI/CD แยกต่อไซต์** — แก้ไซต์ไหน deploy แค่ไซต์นั้น

## กติกา

| รายการ | รายละเอียด |
| --- | --- |
| โค้ด | `sites/<slug>/` มี `package.json` ของตัวเอง |
>>>>>>> origin/main
| Workflow | `.github/workflows/deploy-<slug>.yml` |
| Trigger | `push` ไป `main` + `paths: sites/<slug>/**` |
| ปลายทาง | News Intake → Server Deploy (อัปโหลด zip) |

<<<<<<< HEAD
Workflow ของสองไซต์ใหม่จะทำงานหลัง merge เข้า `main` และตั้ง site id แล้ว  
รายละเอียด: [`jefongbeer/DEPLOY.md`](./jefongbeer/DEPLOY.md), [`jenukbarami/DEPLOY.md`](./jenukbarami/DEPLOY.md)
=======
ตัวอย่างที่ใช้งานแล้ว: [`maenamnueng/`](./maenamnueng/) + [`deploy-maenamnueng.yml`](../.github/workflows/deploy-maenamnueng.yml)

## เพิ่มไซต์ใหม่ + auto deploy

1. สร้างโฟลเดอร์ `sites/<slug>/` (Next.js ใส่ `output: "standalone"` ถ้าเป็น Next)
2. สร้างไซต์ในแอดมิน News Intake → Server Deploy จด **site id**
3. คัดลอก `.github/workflows/deploy-maenamnueng.yml` เป็น `deploy-<slug>.yml` แล้วแก้:
   - `paths` → `sites/<slug>/**`
   - `working-directory` / ชื่อ zip
   - secrets ของไซต์นั้น (หรือใช้ชื่อ secret แยก เช่น `<SLUG>_SITE_ID`)
4. ตั้ง GitHub Actions secrets ให้ครบ
5. Merge เข้า `main` ที่แตะไฟล์ใต้ `sites/<slug>/` → Actions จะ deploy ให้

รายละเอียดของไซต์แม่น้ำหนึ่ง: [`maenamnueng/DEPLOY.md`](./maenamnueng/DEPLOY.md)
>>>>>>> origin/main
