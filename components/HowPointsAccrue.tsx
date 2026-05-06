"use client";

import {
  BACK_POINTS,
  DAILY_BASE_TOTAL,
  DAILY_REWARDS,
  DAY7_BONUS,
  SEAT_POINTS,
} from "@/lib/constants";
import type { CuratorState } from "@/lib/use-curator";

type Derived = {
  seatDone: boolean;
  streakCount: number;
  streakComplete: boolean;
  dailyEarned: number;
};

type Props = { state: CuratorState; derived: Derived };

export function HowPointsAccrue({ state, derived }: Props) {
  const rows = [
    {
      move: "01",
      action: "open seat + stake conviction (≥ 10 USDC)",
      unit: `${SEAT_POINTS} pts`,
      cap: "one-time",
      status: derived.seatDone ? "Earned" : "Pending",
      on: derived.seatDone,
    },
    {
      move: "02",
      action: "back an agent · ≥ 1 verified fill",
      unit: `${BACK_POINTS.toLocaleString()} pts`,
      cap: "one-time",
      status: state.backed ? "Earned" : "Pending",
      on: state.backed,
    },
    {
      move: "03",
      action: `daily pulse · ${DAILY_REWARDS.join("/")}`,
      unit: "8–20 pts/day",
      cap: `${DAILY_BASE_TOTAL} pts`,
      status: `${derived.streakCount}/7 · ${derived.dailyEarned} pts`,
      on: derived.streakCount > 0,
    },
    {
      move: "04",
      action: "day-7 streak bonus",
      unit: `+${DAY7_BONUS} pts`,
      cap: "one-time",
      status: derived.streakComplete ? "Unlocked" : "Locked",
      on: derived.streakComplete,
    },
  ];

  return (
    <section id="points" className="py-16 md:py-20">
      <div className="mx-auto max-w-[1280px] px-5 md:px-10">
        <div className="flex items-end justify-between gap-4 flex-wrap mb-8">
          <h2 className="font-sans text-[32px] md:text-[44px] font-medium tracking-[-0.02em] leading-[1.05] text-text">
            How points accrue
          </h2>
          <span className="font-sans text-[12px] uppercase tracking-[0.04em] text-text-3">
            settles to OKX season pool · 1 pt ≈ 0.05 OKX
          </span>
        </div>

        <div className="surface overflow-x-auto">
          <table className="w-full min-w-[640px] font-sans text-[14px]">
            <thead>
              <tr className="bg-bg-2 border-b border-line-2">
                <Th className="w-20">move</Th>
                <Th>action</Th>
                <Th align="right">per-unit</Th>
                <Th align="right">cap</Th>
                <Th align="right">status</Th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => {
                const isPending = r.status === "Pending";
                const tinted = r.on && r.move !== "03";
                return (
                  <tr
                    key={i}
                    className={`border-b border-line-2 last:border-b-0 ${
                      tinted ? "bg-brand-soft/[0.30]" : ""
                    }`}
                  >
                    <td className="px-5 py-4 text-text-3 tnum">{r.move}</td>
                    <td className="px-5 py-4 text-text">{r.action}</td>
                    <td className="px-5 py-4 text-right text-text tnum">
                      {r.unit}
                    </td>
                    <td className="px-5 py-4 text-right text-text-2 tnum">
                      {r.cap}
                    </td>
                    <td className="px-5 py-4 text-right">
                      <span
                        className={`inline-flex items-center gap-2 ${
                          isPending
                            ? "text-orange-600"
                            : r.on
                              ? "text-text"
                              : "text-text-3"
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            isPending
                              ? "bg-orange-500"
                              : r.on
                                ? "bg-brand"
                                : "bg-line-2"
                          }`}
                        />
                        {r.status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

function Th({
  children,
  align = "left",
  className = "",
}: {
  children: React.ReactNode;
  align?: "left" | "right";
  className?: string;
}) {
  return (
    <th
      className={`px-5 py-3 text-${align} text-[12px] uppercase tracking-[0.06em] text-text-3 font-normal ${className}`}
    >
      {children}
    </th>
  );
}
