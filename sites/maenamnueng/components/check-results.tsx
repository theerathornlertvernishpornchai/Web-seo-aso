export type CheckRow = { number: string; won: boolean; rewards: string[] };

const prizeBaht: [RegExp, number][] = [
  [/ข้างเคียง/, 100000],
  [/รางวัลที่ 1/, 6000000],
  [/รางวัลที่ 2/, 200000],
  [/รางวัลที่ 3/, 80000],
  [/รางวัลที่ 4/, 40000],
  [/รางวัลที่ 5/, 20000],
  [/หน้า\s*3/, 4000],
  [/ท้าย\s*3/, 4000],
  [/ท้าย\s*2/, 2000],
  [/สามตรง/, 3900],
  [/สามสลับ/, 739],
  [/สองตรง/, 484],
];

const baht = new Intl.NumberFormat("th-TH");

function badgeName(reward: string) {
  return reward.startsWith("รางวัล") ? `ถูก${reward}` : `ถูกรางวัล${reward}`;
}

function amountFor(reward: string) {
  return prizeBaht.find(([pattern]) => pattern.test(reward))?.[1] ?? null;
}

function hitFlags(length: number, rewards: string[]) {
  const flags = Array.from({ length }, () => false);
  let specific = false;
  for (const reward of rewards) {
    if (/หน้า\s*3/.test(reward)) {
      flags.fill(true, 0, Math.min(3, length));
      specific = true;
    } else if (/ท้าย\s*3|สามตรง|สามสลับ/.test(reward)) {
      flags.fill(true, Math.max(0, length - 3), length);
      specific = true;
    } else if (/ท้าย\s*2|สองตรง/.test(reward)) {
      flags.fill(true, Math.max(0, length - 2), length);
      specific = true;
    }
  }
  if (!specific && rewards.length > 0) flags.fill(true);
  return flags;
}

function TicketNumber({ number, rewards, won }: { number: string; rewards: string[]; won: boolean }) {
  const digits = number.padStart(6, "0").slice(-6);
  const flags = won ? hitFlags(digits.length, rewards) : [];
  return (
    <span className="check-num">
      {digits.split("").map((digit, index) => (
        <span key={`${digit}-${index}`}>
          {index === 3 ? " " : null}
          <span className={flags[index] ? "is-hit" : ""}>{digit}</span>
        </span>
      ))}
    </span>
  );
}

export function CheckResults({ rows }: { rows: CheckRow[] }) {
  const ordered = [...rows].sort((left, right) => Number(right.won) - Number(left.won));
  const wins = ordered.filter((row) => row.won);
  const totals = wins.map((row) => row.rewards.reduce((sum, reward) => sum + (amountFor(reward) ?? 0), 0));
  const known = wins.every((row) => row.rewards.every((reward) => amountFor(reward) !== null));
  const total = totals.reduce((sum, value) => sum + value, 0);

  return (
    <div className="check-board">
      {wins.length > 0 ? (
        <p className="check-summary">
          🎉 ถูกรางวัล {wins.length} รายการ!{known ? ` · รวมเงินรางวัล ${baht.format(total)} บาท` : ""}
        </p>
      ) : null}
      <ul>
        {ordered.map((row) => {
          const amounts = row.rewards.map(amountFor);
          const rowTotal = amounts.reduce<number>((sum, value) => sum + (value ?? 0), 0);
          const rowKnown = amounts.every((value) => value !== null);
          return (
            <li key={row.number} className={row.won ? "check-win" : "check-miss"}>
              <div>
                <TicketNumber number={row.number} rewards={row.rewards} won={row.won} />
                {row.won ? (
                  <p className="check-badge">
                    ✓ {row.rewards.map(badgeName).join(" และ ")}
                    {rowKnown ? ` · ได้รับ ${baht.format(rowTotal)} บาท` : ""}
                  </p>
                ) : (
                  <p>ไม่ถูกรางวัล</p>
                )}
              </div>
              {row.won && rowKnown ? <strong className="check-plus">+{baht.format(rowTotal)} บ.</strong> : null}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
