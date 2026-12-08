# Auto deploy — เจ๊นุ๊กบารมีมหาเฮง

โฟลเดอร์นี้เป็น Next.js (`output: "standalone"`) สำหรับให้ CI อัปโหลดเข้า News Intake  
เนื้อหาหน้าเว็บยังเป็นโครงเปล่า ปรับทีหลังได้โดยไม่ต้องเปลี่ยนวิธี deploy

Workflow: [`.github/workflows/deploy-jenukbarami.yml`](../../.github/workflows/deploy-jenukbarami.yml)

Trigger เมื่อ push เข้า `main` และมีไฟล์ใต้ `sites/jenukbarami/**` เปลี่ยน

## Secrets

ใช้ URL กับ admin key ร่วมกับไซต์อื่น แยกเฉพาะรหัสไซต์

| Name | ความหมาย |
| --- | --- |
| `NEWS_INTAKE_BASE_URL` | เช่น `https://bluedragon-th.xyz` |
| `NEWS_INTAKE_API_KEY` | admin API key |
| `JENUKBARAMI_SITE_ID` | รหัสไซต์ใน Server Deploy หลังสร้างไซต์โดเมน เจ๊นุ๊กบารมีมหาเฮง.com |
