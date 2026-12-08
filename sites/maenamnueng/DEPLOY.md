# Auto deploy (CI/CD)

แนวทางของ monorepo นี้: **แยก CI/CD ต่อโฟลเดอร์ใน `sites/`**  
(ดูภาพรวมที่ [`../README.md`](../README.md))

เมื่อมีคน merge / push เข้า `main` และแก้ไฟล์ใต้ `sites/maenamnueng/`  
GitHub Actions จะ build Next.js standalone แล้วอัปโหลดเข้า Server Deploy ของ News Intake ให้อัตโนมัติ

Workflow: [`.github/workflows/deploy-maenamnueng.yml`](../../.github/workflows/deploy-maenamnueng.yml)

## Secrets ที่ต้องตั้งใน GitHub

Repo → **Settings → Secrets and variables → Actions**

| Name | ตัวอย่าง | ความหมาย |
| --- | --- | --- |
| `NEWS_INTAKE_BASE_URL` | `https://bluedragon-th.xyz` | URL ของ News Intake |
| `NEWS_INTAKE_API_KEY` | `nik_...` | Admin API key |
| `NEWS_INTAKE_SITE_ID` | `1` | รหัสไซต์ `meanumnueng` ในหน้า Server Deploy |

## ใช้งาน

1. ตั้ง secrets ด้านบนให้ครบ
2. เปิด PR แล้ว merge เข้า `main` (หรือ push ตรงๆ ที่ `main`)
3. ดูผลที่แท็บ **Actions** ใน GitHub และแท็บ **ประวัติ** ของไซต์ในแอดมิน

รันมือได้ที่ Actions → **Deploy maenamnueng** → **Run workflow**
