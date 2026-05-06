"use client";

import * as React from "react";
import { Toggle } from "./ui/Toggle";
import { AgentGrid } from "./AgentGrid";
import type { CuratorAction, CuratorState } from "@/lib/use-curator";
import {
  BACK_POINTS,
  DAILY_BASE_TOTAL,
  DAILY_REWARDS,
  DAY7_BONUS,
  SEAT_POINTS,
} from "@/lib/constants";

type Derived = {
  seatDone: boolean;
  streakCount: number;
  streakComplete: boolean;
  dailyEarned: number;
};

type Props = {
  state: CuratorState;
  derived: Derived;
  dispatch: React.Dispatch<CuratorAction>;
};

export function CuratorPath({ state, derived, dispatch }: Props) {
  return (
    <section id="path" className="pt-20 md:pt-28 pb-10 md:pb-12">
      <div className="mx-auto max-w-[1280px] px-5 md:px-10">
        <SectionHead
          eyebrow="// curator-path.ts"
          title="Initialize Agentic Wallet"
          right="three moves · no quests"
        />

        <div className="mt-10 grid gap-8">
          <MoveCard
            id="move-01"
            num="01"
            title="Open your seat"
            reward={`${SEAT_POINTS} pts`}
            step={derived.seatDone ? "✓ done" : "step 1 of 3"}
          >
            <Move01 state={state} derived={derived} dispatch={dispatch} />
          </MoveCard>

          <MoveCard
            id="move-02"
            num="02"
            title="Back conviction"
            reward={`${BACK_POINTS.toLocaleString()} pts`}
            step={state.backed ? "✓ done" : "step 2 of 3"}
          >
            <Move02 state={state} dispatch={dispatch} />
          </MoveCard>

          <MoveCard
            id="move-03"
            num="03"
            title="Send your signal"
            reward={`${DAILY_BASE_TOTAL + DAY7_BONUS} pts`}
            step={derived.streakComplete ? "✓ streak full" : "step 3 of 3"}
          >
            <Move03 state={state} derived={derived} dispatch={dispatch} />
          </MoveCard>
        </div>
      </div>
    </section>
  );
}

function SectionHead({
  eyebrow,
  title,
  right,
  className,
}: {
  eyebrow: string;
  title: string;
  right?: string;
  className?: string;
}) {
  return (
    <div
      className={`flex items-end justify-between gap-4 flex-wrap ${className ?? ""}`}
    >
      <div>
        <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-brand-2">
          {eyebrow}
        </div>
        <h2 className="mt-2 font-sans text-[32px] md:text-[44px] font-medium tracking-[-0.02em] leading-[1.05] text-text">
          {title}
        </h2>
      </div>
      {right && (
        <span className="font-sans text-[12px] uppercase tracking-[0.06em] text-text-3">
          {right}
        </span>
      )}
    </div>
  );
}

const ORDINAL_DOTS: Record<string, number> = { "01": 1, "02": 2, "03": 3 };

function MoveCard({
  id,
  num,
  title,
  reward,
  step,
  children,
}: {
  id: string;
  num: string;
  title: string;
  reward: string;
  step: string;
  children: React.ReactNode;
}) {
  const dotCount = ORDINAL_DOTS[num] ?? 1;
  return (
    <div id={id} className="surface scroll-mt-24">
      {/* 40px header strip */}
      <div className="h-10 px-4 md:px-5 flex items-center justify-between bg-bg-2 border-b border-line-2">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5">
            {Array.from({ length: 3 }).map((_, i) => (
              <span
                key={i}
                aria-hidden
                className={`block h-[10px] w-[10px] rounded-full ${
                  i < dotCount ? "bg-text" : "bg-bg-3"
                }`}
              />
            ))}
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-text-3 tnum">
            {num}
          </span>
        </div>
        <span className="font-sans text-[12px] uppercase tracking-[0.06em] text-text-3">
          {step}
        </span>
      </div>

      {/* Content area */}
      <div className="p-5 md:p-8">
        <div className="flex items-center gap-3 flex-wrap">
          <h3 className="font-sans text-[24px] md:text-[28px] font-medium tracking-[-0.015em] text-text">
            {title}
          </h3>
          <span className="pill pill-brand font-mono text-[12px]">+{reward}</span>
        </div>
        {children}
      </div>
    </div>
  );
}

function Move01({
  state,
  dispatch,
}: {
  state: CuratorState;
  derived: Pick<Derived, "seatDone">;
  dispatch: React.Dispatch<CuratorAction>;
}) {
  return (
    <>
      <p className="mt-6 max-w-[648px] text-[15px] leading-[1.6] text-text-2">
        Spin up an OKX Agentic Wallet on Base, Solana or BSC, then stake at
        least <span className="text-text font-medium">10 USDC</span> as your
        conviction deposit. Keys never leave the TEE — the seat is yours, signing
        is the agent&apos;s.
      </p>

      <div className="mt-8 border border-line-2 bg-bg-2">
        <ActionRow
          label="Initialize OKX Agentic Wallet"
          done={state.walletInit}
          onClick={() => dispatch({ type: "toggle-init" })}
          actionLabel={state.walletInit ? "Initialized" : "Initialize"}
        />
        <ActionRow
          label="Deposit ≥ 10 USDC"
          done={state.deposited}
          onClick={() => dispatch({ type: "toggle-deposit" })}
          actionLabel={state.deposited ? "Staked" : "Deposit"}
          disabled={!state.walletInit}
          last
        />
      </div>
    </>
  );
}

function Move02({
  state,
  dispatch,
}: {
  state: CuratorState;
  dispatch: React.Dispatch<CuratorAction>;
}) {
  return (
    <>
      <p className="mt-6 max-w-[648px] text-[15px] leading-[1.6] text-text-2">
        Browse the Arena, find a verified agent whose taste matches yours, and
        let it execute one fill through your wallet. That single trade is your
        first co-build signal — it tells the network whose taste you&apos;re
        betting on.
      </p>

      <div className="mt-8">
        <AgentGrid
          followedIds={state.followedAgentIds}
          onFollow={(agentId) => dispatch({ type: "back-agent", agentId })}
        />
      </div>
    </>
  );
}

function Move03({
  state,
  derived,
  dispatch,
}: {
  state: CuratorState;
  derived: Derived;
  dispatch: React.Dispatch<CuratorAction>;
}) {
  return (
    <>
      <p className="mt-6 max-w-[648px] text-[15px] leading-[1.6] text-text-2">
        Show up daily for 7 days. Each pulse sharpens your curator weight and
        the agent&apos;s confidence score. Escalating reward{" "}
        <span className="text-text font-medium tnum">
          {DAILY_REWARDS.join(" → ")}
        </span>{" "}
        + Day-7 bonus{" "}
        <span className="text-text font-medium tnum">+{DAY7_BONUS}</span>. Or
        hand it to your agent — set once, signal forever.
      </p>

      <div className="mt-8 grid grid-cols-4 sm:grid-cols-7 gap-2">
        {state.checkins.map((done, i) => {
          const isBonus = i === 6;
          const points = DAILY_REWARDS[i];
          const total = points + (isBonus ? DAY7_BONUS : 0);
          return (
            <div
              key={i}
              aria-label={`Day ${i + 1} ${done ? "claimed" : "pending"}`}
              className={`relative h-[88px] flex flex-col items-center justify-between py-3 px-2 border ${
                done
                  ? "bg-brand-soft border-brand"
                  : "bg-bg-2 border-line-2"
              }`}
            >
              <span className="font-sans text-[12px] uppercase tracking-[0.04em] text-text-4">
                day {i + 1}
              </span>
              <span className="font-sans text-[20px] font-medium tnum text-text">
                {total}
              </span>
              <span
                className={`font-sans text-[12px] ${
                  done ? "text-brand-2" : "text-text-4"
                }`}
              >
                {done ? "claimed" : "Pending"}
              </span>
            </div>
          );
        })}
      </div>

      <PulseAction state={state} derived={derived} dispatch={dispatch} />

      <div
        className={`mt-4 border border-line-2 bg-bg-2 p-5 md:p-6 flex items-start md:items-center gap-5 ${
          state.autoPulse ? "border-brand bg-brand-soft" : ""
        }`}
      >
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 flex-wrap">
            <span className="pill pill-brand-soft">7-Day Auto</span>
            <h4 className="font-sans text-[15px] md:text-[16px] font-medium text-text">
              Agent Automation
            </h4>
          </div>
          <div className="mt-2 codeLabel text-[12px]">
            <span className="kw">flag</span>{" "}
            <span className="pr">--auto-pulse</span>{" "}
            <span className={state.autoPulse ? "text-text" : "text-text-3"}>
              {state.autoPulse ? "ON" : "OFF"}
            </span>
          </div>
          <p className="mt-3 text-[14px] leading-[1.6] text-text-2 max-w-[640px]">
            Let your agent fire the daily pulse. Claims at{" "}
            <span className="font-mono text-text">00:01 UTC</span>, gas paid by
            the wallet. Switch off any time — the streak keeps going.
          </p>
        </div>
        <Toggle
          on={state.autoPulse}
          onToggle={() => dispatch({ type: "toggle-auto" })}
          label="Auto-pulse"
        />
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-1 font-sans text-[14px] text-text-3">
        <span>
          Daily earned ={" "}
          <span className="text-text font-medium tnum">
            {derived.dailyEarned}
          </span>{" "}
          / <span className="tnum">{DAILY_BASE_TOTAL}</span> pts
        </span>
        <span>
          Day-7 bonus ={" "}
          <span
            className={`font-medium tnum ${
              derived.streakComplete ? "text-brand-2" : "text-text-3"
            }`}
          >
            {derived.streakComplete ? `+${DAY7_BONUS}` : `0/${DAY7_BONUS}`}
          </span>{" "}
          pts
        </span>
      </div>
    </>
  );
}

function PulseAction({
  state,
  derived,
  dispatch,
}: {
  state: CuratorState;
  derived: Derived;
  dispatch: React.Dispatch<CuratorAction>;
}) {
  // Three states: agent on duty (highest priority), streak complete, normal pulse.
  let leftLabel: React.ReactNode;
  let actionLabel: string;
  let disabled = false;

  if (state.autoPulse) {
    leftLabel = (
      <>
        <span className="text-text font-medium">Auto-pulse handling</span>{" "}
        <span className="text-text-3">
          · agent will claim at{" "}
          <span className="font-mono text-text-2">00:01 UTC</span>
        </span>
      </>
    );
    actionLabel = "Agent on duty";
    disabled = true;
  } else if (derived.streakComplete) {
    leftLabel = (
      <>
        <span className="text-text font-medium">Streak complete</span>{" "}
        <span className="text-text-3">
          · +{DAY7_BONUS} day-7 bonus claimed
        </span>
      </>
    );
    actionLabel = "Done";
    disabled = true;
  } else {
    const nextDay = derived.streakCount + 1;
    const isBonus = nextDay === 7;
    const reward = DAILY_REWARDS[derived.streakCount] + (isBonus ? DAY7_BONUS : 0);
    leftLabel = (
      <>
        <span className="text-text font-medium">
          Day {nextDay} of 7
        </span>{" "}
        <span className="text-text-3">
          · +{reward} pts {isBonus ? "(includes day-7 bonus)" : "ready to claim"}
        </span>
      </>
    );
    actionLabel = "Send today's pulse";
  }

  return (
    <div className="mt-8 border border-line-2 bg-bg-2 px-4 md:px-5 py-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
        <span className="flex-1 font-sans text-[14px] leading-snug">
          {leftLabel}
        </span>
        <button
          type="button"
          onClick={() => dispatch({ type: "pulse-next" })}
          disabled={disabled}
          className="w-full sm:w-auto inline-flex items-center justify-center bg-brand text-text px-4 h-10 font-sans text-[14px] uppercase tracking-[0.02em] hover:bg-[color:var(--brand-2)] hover:text-white transition-colors disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-brand disabled:hover:text-text"
        >
          {actionLabel}
        </button>
      </div>
    </div>
  );
}

function ActionRow({
  label,
  done,
  onClick,
  actionLabel,
  disabled,
  last,
}: {
  label: string;
  done: boolean;
  onClick: () => void;
  actionLabel: string;
  disabled?: boolean;
  last?: boolean;
}) {
  return (
    <div
      className={`px-4 md:px-5 py-4 ${
        last ? "" : "border-b border-line-2"
      }`}
    >
      {/* H5: stack vertically (label + button on separate rows so long labels don't get squeezed into a tall narrow column).
          sm+: original horizontal row layout. */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
        {/* Top row on H5: checkbox + label */}
        <div className="flex items-start gap-3 sm:flex-1 sm:items-center sm:gap-4">
          <span
            className={`mt-0.5 sm:mt-0 grid h-5 w-5 place-items-center rounded-full border shrink-0 ${
              done ? "bg-brand border-brand" : "border-line-2 bg-bg-1"
            }`}
          >
            {done && (
              <svg width="11" height="11" viewBox="0 0 12 12" aria-hidden>
                <path
                  d="M2.5 6.2 L5 8.5 L9.5 3.5"
                  stroke="#171b1a"
                  strokeWidth="2"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )}
          </span>
          <span
            className={`flex-1 font-sans text-[14px] leading-snug ${
              done ? "text-text-3 line-through" : "text-text"
            }`}
          >
            {label}
          </span>
        </div>
        {/* Button: H5 full-width below the label, sm+ inline at the right */}
        <button
          type="button"
          onClick={onClick}
          disabled={disabled}
          className="w-full sm:w-auto inline-flex items-center justify-center bg-brand text-text px-4 h-10 font-sans text-[14px] uppercase tracking-[0.02em] hover:bg-[color:var(--brand-2)] hover:text-white transition-colors disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-brand disabled:hover:text-text"
        >
          {actionLabel}
        </button>
      </div>
    </div>
  );
}
