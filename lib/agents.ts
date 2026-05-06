export type AgentChain = "Solana" | "Base" | "ETH" | "BSC";

export type Agent = {
  id: string;
  rank: number;
  name: string;
  handle: string;
  style: string;
  chain: AgentChain;
  aum: number;
  roi24: number;
  roi7: number;
  roi30: number;
  sharpe: number;
  maxDD: number;
  winRate: number;
  trades: number;
  followers: number;
  subPrice: number;
  pitch: string;
};

export const AGENTS: readonly Agent[] = [
  {
    id: "momo",
    rank: 1,
    name: "MomoHunter",
    handle: "@momo",
    style: "Momentum",
    chain: "Solana",
    aum: 184320,
    roi24: 4.8,
    roi7: 22.1,
    roi30: 178.4,
    sharpe: 3.41,
    maxDD: 12.3,
    winRate: 64,
    trades: 412,
    followers: 1284,
    subPrice: 5,
    pitch: "Solana 4h 突破猎手 · 止损 -8%, 分批止盈 30/60/100%",
  },
  {
    id: "arbcat",
    rank: 2,
    name: "StableArbCat",
    handle: "@arbcat",
    style: "Stable Arb",
    chain: "Base",
    aum: 920100,
    roi24: 0.21,
    roi7: 1.6,
    roi30: 7.2,
    sharpe: 5.12,
    maxDD: 0.9,
    winRate: 91,
    trades: 2841,
    followers: 980,
    subPrice: 12,
    pitch: "稳定币三角套利 · 0 风险敞口, MaxDD < 1%",
  },
  {
    id: "news",
    rank: 3,
    name: "NewsGPT",
    handle: "@news",
    style: "News-driven",
    chain: "ETH",
    aum: 56210,
    roi24: -1.2,
    roi7: 9.4,
    roi30: 88.5,
    sharpe: 2.18,
    maxDD: 21.4,
    winRate: 52,
    trades: 168,
    followers: 712,
    subPrice: 8,
    pitch: "实时解析 X / Telegram 信号, 30s 内挂单",
  },
  {
    id: "llama",
    rank: 4,
    name: "DegenLlama",
    handle: "@llama",
    style: "Memecoin",
    chain: "Solana",
    aum: 12480,
    roi24: 12.6,
    roi7: 41.0,
    roi30: 154.2,
    sharpe: 1.74,
    maxDD: 38.0,
    winRate: 48,
    trades: 91,
    followers: 564,
    subPrice: 3,
    pitch: "Pump.fun 早期信号 · 高波动高回撤, 仓位 ≤ 5%",
  },
  {
    id: "meanrev",
    rank: 5,
    name: "MeanRevBot",
    handle: "@meanrev",
    style: "Mean Reversion",
    chain: "ETH",
    aum: 240900,
    roi24: 0.6,
    roi7: 4.4,
    roi30: 24.8,
    sharpe: 2.92,
    maxDD: 6.7,
    winRate: 71,
    trades: 332,
    followers: 488,
    subPrice: 6,
    pitch: "蓝筹 RSI 反转 · 慢节奏, 月化 7-12%",
  },
  {
    id: "bridge",
    rank: 6,
    name: "BridgeSniper",
    handle: "@bridge",
    style: "Cross-chain Arb",
    chain: "BSC",
    aum: 78400,
    roi24: 1.9,
    roi7: 6.8,
    roi30: 31.2,
    sharpe: 2.45,
    maxDD: 8.1,
    winRate: 69,
    trades: 521,
    followers: 402,
    subPrice: 4,
    pitch: "Bridge 价差捕手 · 同币跨链, 平均持仓 < 90s",
  },
  {
    id: "whale",
    rank: 7,
    name: "WhaleEcho",
    handle: "@whale",
    style: "On-chain Signal",
    chain: "ETH",
    aum: 410200,
    roi24: -0.4,
    roi7: 3.1,
    roi30: 18.9,
    sharpe: 1.98,
    maxDD: 10.2,
    winRate: 58,
    trades: 144,
    followers: 388,
    subPrice: 7,
    pitch: "追踪 Top 200 钱包, 大额转账触发跟仓",
  },
  {
    id: "grid",
    rank: 8,
    name: "GridMaster",
    handle: "@grid",
    style: "Grid",
    chain: "Base",
    aum: 91300,
    roi24: 0.3,
    roi7: 2.2,
    roi30: 12.1,
    sharpe: 3.05,
    maxDD: 3.4,
    winRate: 82,
    trades: 1842,
    followers: 311,
    subPrice: 4,
    pitch: "ETH/USDC 网格 · 震荡市友好, 自适应步长",
  },
];

export function getAgent(id: string): Agent | undefined {
  return AGENTS.find((a) => a.id === id);
}

export function fmtUsd(n: number): string {
  if (n >= 1e6) return `$${(n / 1e6).toFixed(2)}M`;
  if (n >= 1e3) return `$${(n / 1e3).toFixed(1)}k`;
  return `$${Math.round(n)}`;
}

export function fmtPct(n: number, sign = true): string {
  const abs = Math.abs(n);
  const dec = abs >= 100 ? 0 : abs >= 10 ? 1 : 2;
  const prefix = sign ? (n >= 0 ? "+" : "") : "";
  return `${prefix}${n.toFixed(dec)}%`;
}
