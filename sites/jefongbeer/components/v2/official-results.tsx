import { type OfficialDraw, type PrizeGroup, type TicketOutcome, formatBaht } from "@/lib/lottery-results";

function Amount({ group }: { group: PrizeGroup }) {
  return <p className="fbv2-prize-amount">{group.amount ? `รางวัลละ ${formatBaht(group.amount)}` : "ประกาศไม่ได้ระบุจำนวนเงินรางวัล"}</p>;
}

function Numbers({ group, size = "md" }: { group: PrizeGroup; size?: "xl" | "lg" | "md" | "sm" }) {
  if (group.numbers.length === 0) return <p className="fbv2-prize-missing">ยังไม่มีข้อมูลรางวัลนี้จากสำนักงานสลากกินแบ่งรัฐบาล</p>;
  return (
    <ul className={`fbv2-prize-numbers fbv2-prize-numbers-${size}`} aria-label={`เลข${group.label}`}>
      {group.numbers.map((number, index) => (
        <li key={`${number}-${index}`}>{number}</li>
      ))}
    </ul>
  );
}

function GroupNote({ group }: { group: PrizeGroup }) {
  return group.status === "ok" ? null : <p className="fbv2-prize-missing">ข้อมูลรางวัลนี้ยังไม่ครบตามประกาศ</p>;
}

export function PrizeBoard({ draw }: { draw: OfficialDraw }) {
  const { first, near1, last3f, last3b, last2 } = draw.groups;
  return (
    <div className="fbv2-prize-board">
      <article className="fbv2-prize fbv2-prize-first" aria-labelledby="prize-first-heading">
        <h3 id="prize-first-heading">{first.label}</h3>
        <Numbers group={first} size="xl" />
        <Amount group={first} />
      </article>
      {[last3f, last3b, last2, near1].map((group) => (
        <article key={group.key} className={`fbv2-prize fbv2-prize-${group.key}`} aria-labelledby={`prize-${group.key}-heading`}>
          <h3 id={`prize-${group.key}-heading`}>{group.label}</h3>
          <Numbers group={group} size={group.key === "near1" ? "md" : "lg"} />
          <GroupNote group={group} />
          <Amount group={group} />
        </article>
      ))}
    </div>
  );
}

export function PrizeLists({ draw }: { draw: OfficialDraw }) {
  const lists = [draw.groups.second, draw.groups.third, draw.groups.fourth, draw.groups.fifth];
  return (
    <div className="fbv2-prize-lists">
      {lists.map((group) => (
        <article key={group.key} className="fbv2-prize-list" aria-labelledby={`prize-${group.key}-heading`}>
          <div className="fbv2-prize-list-head">
            <h3 id={`prize-${group.key}-heading`}>{group.label}</h3>
            <p>
              {group.numbers.length} รางวัล · {group.amount ? `รางวัลละ ${formatBaht(group.amount)}` : "ประกาศไม่ได้ระบุจำนวนเงินรางวัล"}
            </p>
          </div>
          <GroupNote group={group} />
          {group.numbers.length > 10 ? (
            <details className="fbv2-prize-details">
              <summary>แสดงเลข{group.label}ทั้ง {group.numbers.length} รางวัล</summary>
              <Numbers group={group} size="sm" />
            </details>
          ) : (
            <Numbers group={group} size="sm" />
          )}
        </article>
      ))}
    </div>
  );
}

export function N3Board({ draw }: { draw: OfficialDraw }) {
  return (
    <div className="fbv2-prize-n3">
      {draw.n3.map((group) => (
        <article key={group.key} className="fbv2-prize" aria-labelledby={`prize-n3-${group.key}-heading`}>
          <h3 id={`prize-n3-${group.key}-heading`}>{group.label}</h3>
          <Numbers group={group} size="md" />
          <GroupNote group={group} />
          <Amount group={group} />
        </article>
      ))}
    </div>
  );
}

export function TicketOutcomePanel({ outcome, drawLabel }: { outcome: TicketOutcome; drawLabel: string | null }) {
  if (outcome.kind === "empty" || outcome.kind === "invalid") return null;
  if (outcome.kind === "unavailable") {
    return (
      <div className="fbv2-ticket-outcome fbv2-ticket-unavailable" role="alert">
        <h3>ยังตรวจเลข {outcome.number} ไม่ได้</h3>
        <p>ยังไม่มีผลรางวัลทางการของงวดนี้ให้เทียบ จึงยังบอกไม่ได้ว่าเลขนี้ถูกหรือไม่ถูกรางวัล</p>
      </div>
    );
  }
  if (outcome.kind === "win") {
    return (
      <div className="fbv2-ticket-outcome fbv2-ticket-win" role="status">
        <h3>
          เลข {outcome.number} ถูกรางวัล{drawLabel ? ` งวด ${drawLabel}` : ""}
        </h3>
        <ul className="fbv2-ticket-hits">
          {outcome.hits.map((hit) => (
            <li key={hit.key}>
              <span className="fbv2-ticket-hit-label">{hit.label}</span>
              <span className="fbv2-ticket-hit-number">{hit.matched}</span>
              <span className="fbv2-ticket-hit-amount">{hit.amount ? `รางวัลละ ${formatBaht(hit.amount)}` : "ประกาศไม่ได้ระบุจำนวนเงินรางวัล"}</span>
            </li>
          ))}
        </ul>
        {outcome.incomplete.length ? (
          <p>ข้อมูล{outcome.incomplete.join(" ")}ยังไม่ครบ จึงอาจมีรางวัลอื่นที่ยังตรวจไม่ได้</p>
        ) : null}
        <p>ก่อนขึ้นเงินรางวัล โปรดตรวจกับสลากตัวจริงและประกาศของสำนักงานสลากกินแบ่งรัฐบาลอีกครั้ง</p>
      </div>
    );
  }
  if (outcome.kind === "unconfirmed") {
    return (
      <div className="fbv2-ticket-outcome fbv2-ticket-unavailable" role="alert">
        <h3>ยังยืนยันผลของเลข {outcome.number} ไม่ได้</h3>
        <p>ไม่พบเลขนี้ในรางวัลที่มีข้อมูล แต่ข้อมูล{outcome.incomplete.join(" ")}ยังไม่ครบ จึงยังบอกไม่ได้ว่าไม่ถูกรางวัล</p>
      </div>
    );
  }
  return (
    <div className="fbv2-ticket-outcome fbv2-ticket-none" role="status">
      <h3>
        เลข {outcome.number} ไม่ถูกรางวัล{drawLabel ? ` งวด ${drawLabel}` : ""}
      </h3>
      <p>เทียบครบทุกประเภทรางวัลของสลากกินแบ่งรัฐบาลแล้ว ทั้งรางวัลที่ 1 ถึง 5 รางวัลข้างเคียง เลขหน้า 3 ตัว เลขท้าย 3 ตัว และเลขท้าย 2 ตัว</p>
    </div>
  );
}
