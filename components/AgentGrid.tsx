"use client";

import * as React from "react";
import { AGENTS, type Agent, fmtPct, fmtUsd } from "@/lib/agents";

const MOCK_FOLLOW_URL = "https://www.okx.com/web3";

type Props = {
  followedIds: string[];
  onFollow: (agentId: string) => void;
};

export function AgentGrid({ followedIds, onFollow }: Props) {
  const ranked = React.useMemo(
    () => [...AGENTS].sort((a, b) => b.roi30 - a.roi30),
    [],
  );

  const handleFollow = React.useCallback(
    (agent: Agent) => {
      if (typeof window !== "undefined") {
        window.open(MOCK_FOLLOW_URL, "_blank", "noopener,noreferrer");
      }
      onFollow(agent.id);
    },
    [onFollow],
  );

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {ranked.map((a, i) => (
        <AgentCard
          key={a.id}
          agent={a}
          rank={i + 1}
          followed={followedIds.includes(a.id)}
          onFollow={() => handleFollow(a)}
        />
      ))}
    </div>
  );
}

const CHAIN_TONE: Record<string, string> = {
  Solana:
    "bg-[rgba(153,69,255,0.08)] border-[rgba(153,69,255,0.4)] text-[#7a3cff]",
  Base: "bg-[rgba(0,82,255,0.08)] border-[rgba(0,82,255,0.4)] text-[#0052ff]",
  ETH: "bg-[rgba(98,126,234,0.08)] border-[rgba(98,126,234,0.4)] text-[#4d63d4]",
  BSC: "bg-[rgba(243,186,47,0.1)] border-[rgba(243,186,47,0.45)] text-[#a07a14]",
};

function AgentCard({
  agent,
  rank,
  followed,
  onFollow,
}: {
  agent: Agent;
  rank: number;
  followed: boolean;
  onFollow: () => void;
}) {
  const roi = agent.roi30;
  const roiPositive = roi >= 0;
  const chainClass = CHAIN_TONE[agent.chain] ?? "border-line-2 text-text-2";

  return (
    <article
      className={`flex flex-col border ${
        followed
          ? "border-brand bg-brand-soft"
          : "border-line-2 bg-bg-1 hover:border-text/40"
      } transition-colors`}
    >
      {/* Header strip */}
      <div className="px-4 py-3 flex items-center justify-between gap-3 border-b border-line-2/70">
        <div className="flex items-center gap-3 min-w-0">
          <span className="grid place-items-center h-7 min-w-7 px-1.5 font-mono text-[11px] tnum bg-bg-2 border border-line-2 text-text-3">
            #{rank}
          </span>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-sans text-[15px] font-medium text-text truncate">
                {agent.name}
              </span>
              <span className="font-mono text-[11px] text-text-3 truncate">
                {agent.handle}
              </span>
            </div>
            <p className="mt-0.5 text-[12px] text-text-3 leading-snug line-clamp-1">
              {agent.pitch}
            </p>
          </div>
        </div>
        {followed && (
          <span className="shrink-0 inline-flex items-center gap-1.5 px-2 py-1 bg-brand text-text font-mono text-[10px] uppercase tracking-[0.1em]">
            <CheckIcon />
            followed
          </span>
        )}
      </div>

      {/* Tags row */}
      <div className="px-4 pt-3 flex items-center gap-2 flex-wrap">
        <span className="inline-flex items-center px-2 py-0.5 border border-line-2 bg-bg-2 font-mono text-[10px] uppercase tracking-[0.08em] text-text-2">
          {agent.style}
        </span>
        <span
          className={`inline-flex items-center px-2 py-0.5 border font-mono text-[10px] uppercase tracking-[0.08em] ${chainClass}`}
        >
          {agent.chain}
        </span>
        <span className="ml-auto font-mono text-[11px] text-text-3 tnum">
          AUM {fmtUsd(agent.aum)}
        </span>
      </div>

      {/* Stats grid */}
      <dl className="px-4 py-3 grid grid-cols-4 gap-2">
        <Stat
          label="ROI 30D"
          value={fmtPct(roi)}
          tone={roiPositive ? "good" : "bad"}
        />
        <Stat label="Sharpe" value={agent.sharpe.toFixed(2)} />
        <Stat label="Max DD" value={fmtPct(-agent.maxDD, false)} tone="muted" />
        <Stat label="Win" value={`${agent.winRate}%`} />
      </dl>

      {/* Action — pushed to bottom of card so heights align across the row */}
      <div className="mt-auto px-4 pb-4 pt-1 flex items-center gap-3">
        <span className="font-mono text-[11px] text-text-3 tnum">
          {agent.followers.toLocaleString()} followers
        </span>
        <span className="ml-auto" />
        {followed ? (
          <span
            aria-label="Followed"
            className="inline-flex items-center justify-center gap-1.5 h-9 px-4 bg-bg-1 text-brand-2 border border-brand font-sans text-[13px] uppercase tracking-[0.04em] cursor-default select-none"
          >
            <CheckIcon />
            跟单完成
          </span>
        ) : (
          <button
            type="button"
            onClick={onFollow}
            className="inline-flex items-center justify-center h-9 px-4 font-sans text-[13px] uppercase tracking-[0.04em] bg-brand text-text hover:bg-[color:var(--brand-2)] hover:text-white transition-colors"
          >
            跟单 · Follow
          </button>
        )}
      </div>
    </article>
  );
}

function Stat({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone?: "good" | "bad" | "muted";
}) {
  const valueClass =
    tone === "good"
      ? "text-brand-2"
      : tone === "bad"
        ? "text-[#c2410c]"
        : tone === "muted"
          ? "text-text-3"
          : "text-text";
  return (
    <div className="flex flex-col">
      <dt className="font-mono text-[10px] uppercase tracking-[0.08em] text-text-4">
        {label}
      </dt>
      <dd
        className={`mt-0.5 font-sans text-[14px] font-medium tnum ${valueClass}`}
      >
        {value}
      </dd>
    </div>
  );
}

function CheckIcon() {
  return (
    <svg width="10" height="10" viewBox="0 0 12 12" aria-hidden>
      <path
        d="M2.5 6.2 L5 8.5 L9.5 3.5"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
