import { Badge } from "@/components/v2/badge";
import { Card } from "@/components/v2/card";
import type { LotteryDraw } from "@/lib/lottery";
import { site } from "@/lib/site";

type Props = {
  draw: LotteryDraw;
};

export function ResultCard({ draw }: Props) {
  return (
    <Card className="fbv2-result">
      <p className="fbv2-kicker">ประกาศทางการ</p>
      <Badge tone="accent">งวด {draw.label}</Badge>
      <h3>รางวัลที่ 1</h3>
      <p className="fbv2-result-number">{draw.prizes.first}</p>
      <div className="fbv2-result-meta">
        <span>ท้าย 2 ตัว {draw.prizes.back2}</span>
        <span>หน้า 3 ตัว {draw.prizes.front3.join(" ")}</span>
        <span>ท้าย 3 ตัว {draw.prizes.back3.join(" ")}</span>
      </div>
      <a href={draw.pdfUrl || site.gloUrl} rel="noopener noreferrer">
        ไฟล์ประกาศสำนักงานสลากกินแบ่งรัฐบาล
      </a>
    </Card>
  );
}
