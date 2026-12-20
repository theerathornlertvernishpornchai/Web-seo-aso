import {
  Badge,
  Button,
  Card,
  Container,
  EmptyState,
  ErrorState,
  Input,
  NewsCard,
  PreviewValidatedInput,
  ProfileCard,
  ResultCard,
  Select,
  Skeleton,
} from "@/components/v2";
import { GuideCard } from "@/components/v2/guide-card";
import { groupGuidesByDraw } from "@/lib/guides";
import { getLatestLottery } from "@/lib/lottery";
import { site } from "@/lib/site";
import { assertDesignSystemPreview } from "@/lib/v2/preview-gate";
import { previewGuideFixtures } from "@/lib/v2/preview-guide-fixtures";
import { previewNewsFixtures } from "@/lib/v2/preview-news-fixtures";
import { tokens } from "@/lib/v2/tokens";
import "../v2/guides.css";

const swatches = [
  { name: "Primary", value: tokens.color.primary },
  { name: "Accent", value: tokens.color.accent },
  { name: "Background", value: tokens.color.background },
  { name: "Surface", value: tokens.color.surface },
  { name: "Text", value: tokens.color.text },
];

export const dynamic = "force-dynamic";

export default async function DesignSystemPage() {
  await assertDesignSystemPreview();
  const draw = await getLatestLottery();

  return (
    <main className="fbv2-preview">
      <Container className="fbv2-stack">
        <header>
          <p className="fbv2-kicker">Premium Midnight Editorial</p>
          <h1>Design System V2.0</h1>
          <p>หน้านี้ใช้ตรวจ Tokens และ Components เท่านั้น ยังไม่เปลี่ยนหน้าสาธารณะของเว็บไซต์</p>
        </header>

        <section className="fbv2-stack" aria-labelledby="tokens-heading">
          <h2 id="tokens-heading">Design Tokens</h2>
          <div className="fbv2-preview-grid">
            {swatches.map((item) => (
              <Card key={item.name} className="fbv2-swatch">
                <i style={{ background: item.value }} />
                <strong>{item.name}</strong>
                <span>{item.value}</span>
              </Card>
            ))}
          </div>
          <Card>
            <p>
              ฟอนต์ไทย {tokens.font.thai} · ฟอนต์อังกฤษ {tokens.font.english} · ระยะห่าง {tokens.space[1]} · มุมโค้ง{" "}
              {tokens.radius.sm}–{tokens.radius.lg}
            </p>
          </Card>
        </section>

        <section className="fbv2-stack" aria-labelledby="button-heading">
          <h2 id="button-heading">Button</h2>
          <div className="fbv2-row">
            <Button>ดูแนวทาง</Button>
            <Button variant="accent">ตรวจผล</Button>
            <Button variant="ghost">อ่านประวัติ</Button>
            <Button disabled>ปิดใช้งาน</Button>
            <Button href="/guides">ลิงก์แนวทาง</Button>
          </div>
        </section>

        <section className="fbv2-stack" aria-labelledby="badge-heading">
          <h2 id="badge-heading">Badge และ Card</h2>
          <div className="fbv2-row">
            <Badge tone="primary">ข่าวสาร</Badge>
            <Badge tone="accent">แนวทาง</Badge>
            <Badge>ประกาศทางการ</Badge>
          </div>
          <Card>
            <h3>การ์ดพื้นฐาน</h3>
            <p>ใช้พื้นผิวขาว เงาบาง และมุมโค้งตาม Tokens V2.0</p>
          </Card>
        </section>

        <section className="fbv2-stack" aria-labelledby="form-heading">
          <h2 id="form-heading">Input และ Select</h2>
          <div className="fbv2-preview-grid">
            <Input
              id="preview-ticket-default"
              name="n"
              label="เลขสลาก — Default"
              inputMode="numeric"
              maxLength={6}
              hint="ใส่ได้ไม่เกิน 6 หลัก ตามหน้าตรวจผลเดิม"
            />
            <Input
              id="preview-ticket-focus"
              name="n-focus"
              label="เลขสลาก — Focus"
              inputMode="numeric"
              maxLength={6}
              hint="ใช้แป้น Tab เพื่อตรวจสถานะ Focus"
            />
            <Input id="preview-ticket-disabled" name="n-disabled" label="เลขสลาก — Disabled" defaultValue="" disabled />
            <Input
              id="preview-ticket-error"
              name="n-error"
              label="เลขสลาก — Error"
              defaultValue="12"
              inputMode="numeric"
              maxLength={6}
              error="กรอกเลขสลากเป็นตัวเลขให้ครบ 6 หลัก"
            />
            <PreviewValidatedInput />
            <Select
              name="page"
              label="หน้าในเว็บไซต์"
              defaultValue="/news"
              options={[
                { value: "/news", label: "ข่าวสาร" },
                { value: "/guides", label: "แนวทาง" },
                { value: "/results", label: "ตรวจผล" },
                { value: "/about", label: "ประวัติ" },
              ]}
            />
            <Select
              name="page-disabled"
              label="หน้าในเว็บไซต์"
              disabled
              options={[{ value: "/news", label: "ข่าวสาร" }]}
            />
          </div>
        </section>

        <section className="fbv2-stack" aria-labelledby="news-heading">
          <h2 id="news-heading">News Card</h2>
          <p>ชุดนี้เป็น TEST DATA / ข้อมูลตัวอย่าง สำหรับ Design System Preview เท่านั้น ไม่ดึงฟีด Production และไม่แสดงบนหน้าสาธารณะ</p>
          {previewNewsFixtures.map((item) => (
            <div key={item.id} id={`news-fixture-${item.id}`} className="fbv2-fixture">
              <Badge tone="accent">TEST DATA · {item.caseName}</Badge>
              <NewsCard
                href={item.href}
                title={item.title}
                summary={item.summary}
                publishedAt={item.publishedAt}
                kicker={item.kicker}
                imageUrl={item.imageUrl}
              />
            </div>
          ))}
          <EmptyState
            title="ยังไม่มีข่าวจากฟีด"
            description="Empty State นี้คงไว้สำหรับตรวจรับเมื่อยังไม่มีรายการข่าว"
            action={<Button href="/news">ไปหน้าข่าวสาร</Button>}
          />
          <ErrorState
            title="โหลดข่าวตัวอย่างไม่สำเร็จ"
            description="Error State นี้คงไว้สำหรับตรวจรับเมื่อการแสดงรายการข่าวไม่สำเร็จ"
          />
        </section>

        <section className="fbv2-stack" aria-labelledby="guide-heading">
          <h2 id="guide-heading">Guide Card</h2>
          <p>ชุดนี้เป็น TEST DATA / ข้อมูลตัวอย่าง สำหรับตรวจสถานะของ Guide Card เท่านั้น ไม่ใช่บันทึกจริงและไม่แสดงบนหน้าสาธารณะ</p>
          {previewGuideFixtures.map((fixture, index) => {
            const { groups } = groupGuidesByDraw([fixture.record]);
            const group = groups[0];
            return (
              <div key={fixture.caseName} id={`guide-fixture-${index}`} className="fbv2-fixture">
                <Badge tone="accent">TEST DATA · {fixture.caseName}</Badge>
                {group ? (
                  <GuideCard entry={group.entries[0]} drawLabel={group.drawLabel} drawIso={group.drawIso} />
                ) : (
                  <p>ข้อมูลไม่ถูกต้อง จึงไม่แสดงการ์ด</p>
                )}
              </div>
            );
          })}
          <EmptyState
            title="ยังไม่มีแนวทางที่บันทึกไว้"
            description="Empty State นี้ใช้เมื่อไม่มีบันทึกแนวทางที่ถูกต้องให้แสดง"
            action={<Button href="/">กลับหน้าแรก</Button>}
          />
        </section>

        <section className="fbv2-stack" aria-labelledby="profile-heading">
          <h2 id="profile-heading">Profile Card</h2>
          <ProfileCard
            name={site.name}
            nameEn={site.nameEn}
            description={site.description}
            portrait={site.portrait}
            portraitAlt={site.portraitAlt}
          />
        </section>

        <section className="fbv2-stack" aria-labelledby="result-heading">
          <h2 id="result-heading">Result Card</h2>
          {draw ? (
            <ResultCard draw={draw} />
          ) : (
            <ErrorState
              title="ยังดึงผลประกาศไม่ได้"
              description="ยังดึงผลประกาศจากสำนักงานสลากกินแบ่งรัฐบาลไม่ได้"
              action={<Button href="/results">ไปหน้าตรวจผล</Button>}
            />
          )}
        </section>

        <section className="fbv2-stack" aria-labelledby="state-heading">
          <h2 id="state-heading">Loading, Empty และ Error</h2>
          <Card>
            <Skeleton />
          </Card>
          <EmptyState title="ยังไม่มีรายการ" description="เมื่อยังไม่มีข้อมูล ระบบจะแสดงสถานะว่างแทนการใส่ข้อมูลจำลองบนหน้าสาธารณะ" />
          <ErrorState
            title="เกิดข้อผิดพลาด"
            description="เมื่อดึงข้อมูลไม่สำเร็จ ระบบจะแจ้งตามจริงและไม่แทนที่ด้วยตัวเลขสมมติ"
          />
        </section>
      </Container>
    </main>
  );
}
