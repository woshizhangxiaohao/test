"use client";

import type { CuratorState } from "@/lib/use-curator";
import { MAX_POINTS, SEASON } from "@/lib/constants";

type Derived = {
  earned: number;
  remaining: number;
  streakCount: number;
  completedMoves: number;
  pct: number;
};

type Props = { state: CuratorState; derived: Derived };

type Cell = {
  key: string;
  ann: { kw: string; pr: string; tail: string };
  value: string;
};

export function Stats({ derived }: Props) {
  const cells: Cell[] = [
    {
      key: "moves",
      ann: { kw: "Const", pr: "Tasks_Completed", tail: ": int =" },
      value: `${derived.completedMoves}/3`,
    },
    {
      key: "streak",
      ann: { kw: "Const", pr: "Daily_Streak", tail: ": int =" },
      value: `${derived.streakCount}/7`,
    },
    {
      key: "earned",
      ann: { kw: "Const", pr: "Points_Earned", tail: ": int =" },
      value: derived.earned.toLocaleString(),
    },
    {
      key: "remaining",
      ann: { kw: "Const", pr: "Points_Remaining", tail: ": int =" },
      value: derived.remaining.toLocaleString(),
    },
  ];

  const maxLabel = MAX_POINTS.toLocaleString();

  const endsIn = (
    <span className="inline-flex items-center gap-2 font-sans text-[13px] md:text-[14px] uppercase whitespace-nowrap">
      <span className="dot" />
      <span className="text-text-3 font-medium">Ends in</span>
      <span className="text-text font-medium tnum">{SEASON.countdown}</span>
    </span>
  );

  return (
    <section className="pt-6 pb-4 md:pt-8 md:pb-12 lg:pt-0 lg:pb-5">
      <div className="mx-auto max-w-[1280px] px-5 md:px-10">
        {/* Top bar — H5: only the pill (ENDS IN moves below the cards).
            md+: row, pill on left + ENDS IN on right, sits flush on top of cards. */}
        <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between md:h-7 md:gap-4">
          {/* Pill row — left aligned. ALL text preserved, never wraps. */}
          <div className="flex justify-start min-w-0">
            <span
              className="inline-flex items-baseline h-7 px-2 font-sans bg-text whitespace-nowrap"
              style={{ color: "var(--bg-1)" }}
            >
              <span className="text-[13px] md:text-[14px] leading-7 text-text-4">
                Your points
              </span>
              <span className="text-[14px] md:text-[16px] leading-7 font-medium tnum text-bg-1 ml-1">
                {derived.earned.toLocaleString()}
              </span>
              <span className="text-[13px] md:text-[14px] leading-7 text-text-4 ml-1">
                of <span className="tnum">{maxLabel}</span> max ·{" "}
                <span className="tnum">{derived.pct}%</span>
              </span>
            </span>
          </div>

          {/* ENDS IN — md+ only (right side of top bar). H5 renders it below the cards instead. */}
          <div className="hidden md:flex md:justify-end min-w-0">{endsIn}</div>
        </div>

        {/* Stat cards.
            Layout strategy (each card needs ~250px of content width for the full label
            "Const Tasks_Completed: int =" at 12px to fit comfortably without truncation):
              - <sm  (<640px) : 1-col, each card full width
              - sm-lg (640-1023): 2-col 2-row (cards are 280-460px wide → label fits)
              - lg   (≥1024px) : 4-col 1-row (Figma spec: 4×300×120, fits at 1280+ design width)
            Border strategy:
              - parent has bg-line-2 (the divider color) and a 1px outer border
              - children have bg-bg-1 and gap-px between them
              - the 1px gaps reveal the parent bg → perfect shared hairlines
                between rows AND columns at every breakpoint with zero per-card logic. */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px border border-line-2 bg-line-2">
          {cells.map((c) => (
            <div
              key={c.key}
              className="h-[88px] p-4 sm:h-[120px] sm:p-6 bg-bg-1 flex flex-col justify-between"
            >
              {/* Label — full text "Const Tasks_Completed: int =" preserved at all sizes.
                  Use Tailwind classes (NOT .codeLabel) so responsive sizing wins. */}
              <div className="font-mono text-[12px] text-text-4 leading-none whitespace-nowrap">
                <span className="text-syn-keyword">{c.ann.kw}</span>{" "}
                <span className="text-syn-prop">{c.ann.pr}</span>
                <span>{c.ann.tail}</span>
              </div>
              {/* Value font scales with viewport so it never dwarfs the H1 above
                  (H5 h1 = 28px, so card value stays smaller at 24px to keep proper hierarchy). */}
              <div className="font-sans text-[24px] sm:text-[40px] lg:text-[44px] font-medium tracking-[-0.01em] tnum leading-none text-text">
                {c.value}
              </div>
            </div>
          ))}
        </div>

        {/* ENDS IN — H5 only (sits below the cards, left aligned to match pill). */}
        <div className="mt-3 flex justify-start md:hidden">{endsIn}</div>
      </div>
    </section>
  );
}
