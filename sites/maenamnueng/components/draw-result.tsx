"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import type { Prizes } from "@/lib/content";

const ease = [0.22, 1, 0.36, 1] as const;

const boardMotion = (delay: number) => ({
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: delay } },
});

const headerMotion = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease } },
};

const markMotion = {
  hidden: { opacity: 0, scale: 0.35, rotate: -18 },
  show: { opacity: 1, scale: 1, rotate: 0, transition: { type: "spring" as const, stiffness: 420, damping: 14 } },
};

const rowMotion = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09 } },
};

const boxMotion = {
  hidden: { opacity: 0, y: 28, scale: 0.94 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring" as const, stiffness: 280, damping: 22, staggerChildren: 0.055, delayChildren: 0.06 },
  },
};

const lineMotion = {
  hidden: { scaleX: 0 },
  show: { scaleX: 1, transition: { duration: 0.5, ease } },
};

function digitMotion(lead: boolean) {
  return {
    hidden: { opacity: 0, y: lead ? "0.75em" : "0.5em" },
    show: {
      opacity: 1,
      y: "0em",
      transition: { type: "spring" as const, stiffness: lead ? 380 : 480, damping: lead ? 18 : 24 },
    },
  };
}

function Figure({ value, lead = false, long = false }: { value: string; lead?: boolean; long?: boolean }) {
  const chars = Array.from(value);

  return (
    <motion.span
      className={lead ? "prize-figure prize-figure-lead" : long ? "prize-figure prize-figure-long" : "prize-figure"}
      variants={{ hidden: {}, show: { transition: { staggerChildren: lead ? 0.07 : 0.04 } } }}
    >
      {chars.map((char, index) => (
        <motion.span key={`${value}-${index}`} className="prize-digit" variants={digitMotion(lead)}>
          {char}
        </motion.span>
      ))}
      {lead ? <motion.span aria-hidden className="prize-lead-line" variants={lineMotion} /> : null}
    </motion.span>
  );
}

function Cell({
  label,
  amount,
  values,
  lead = false,
}: {
  label: string;
  amount: string;
  values: string[];
  lead?: boolean;
}) {
  const long = values.some((value) => value.length > 8);
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={lead ? "prize-cell prize-cell-lead" : "prize-cell"}
      variants={boxMotion}
      whileHover={reduce ? undefined : { y: -4 }}
    >
      <p className="text-sm text-charcoal/70">{label}</p>
      <p className="mt-0.5 text-xs text-charcoal/45">{amount}</p>
      <div className="mt-3 flex flex-wrap items-baseline justify-center gap-x-3 gap-y-1">
        {values.map((value) => (
          <Figure key={value} value={value} lead={lead} long={long} />
        ))}
      </div>
    </motion.div>
  );
}

function Board({
  mark,
  title,
  fresh = false,
  delay = 0,
  lead,
  children,
}: {
  mark: string;
  title: string;
  fresh?: boolean;
  delay?: number;
  lead: ReactNode;
  children: ReactNode;
}) {
  const reduce = useReducedMotion();

  return (
    <motion.section
      className="prize-board"
      initial={reduce ? "show" : "hidden"}
      whileInView="show"
      viewport={{ once: true, amount: 0.28 }}
      variants={boardMotion(delay)}
    >
      <motion.header className="flex items-center gap-3 px-1 pb-4" variants={headerMotion}>
        <motion.span className="prize-mark" variants={markMotion}>
          {mark}
        </motion.span>
        <h3 className="text-lg font-semibold text-burgundy">{title}</h3>
        {fresh ? (
          <motion.span className="prize-fresh" variants={markMotion}>
            ใหม่
          </motion.span>
        ) : null}
      </motion.header>
      <motion.div className="prize-stack" variants={rowMotion}>
        {lead}
        <motion.div className="prize-row" variants={rowMotion}>
          {children}
        </motion.div>
      </motion.div>
    </motion.section>
  );
}

export function DrawResult({ prizes }: { prizes: Prizes }) {
  return (
    <div className="grid gap-8">
      <Board
        mark="6"
        title="สลากหกหลัก"
        lead={<Cell label="รางวัลที่ 1" amount="รางวัลละ 6,000,000 บาท" values={[prizes.first]} lead />}
      >
        <Cell label="รางวัลเลขหน้า 3 ตัว" amount="รางวัลละ 4,000 บาท" values={[...prizes.front3]} />
        <Cell label="รางวัลเลขท้าย 3 ตัว" amount="รางวัลละ 4,000 บาท" values={[...prizes.back3]} />
        <Cell label="รางวัลเลขท้าย 2 ตัว" amount="รางวัลละ 2,000 บาท" values={[prizes.back2]} />
      </Board>
      {prizes.n3 ? (
        <Board
          mark="3"
          title="สลากตัวเลขสามหลัก"
          fresh
          delay={0.15}
          lead={<Cell label="รางวัลสามตรง" amount="รางวัลละ 3,900 บาท" values={[prizes.n3.straight]} lead />}
        >
          <Cell label="รางวัลสามสลับหลัก" amount="รางวัลละ 739 บาท" values={prizes.n3.shuffle} />
          <Cell label="รางวัลสองตรง" amount="รางวัลละ 484 บาท" values={[prizes.n3.pair]} />
          {prizes.n3.special ? (
            <Cell label="รางวัลพิเศษ" amount="เป็นเงิน 845,924 บาท" values={[prizes.n3.special]} />
          ) : null}
        </Board>
      ) : null}
    </div>
  );
}
