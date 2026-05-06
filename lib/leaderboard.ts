export type CuratorRow = {
  rank: number;
  addr: string;
  points: number;
  streak: number;
  backed: boolean;
  tag?: string;
};

export const LEADERBOARD: CuratorRow[] = [
  { rank: 1, addr: "0xA1f4…9c2e", points: 2840, streak: 7, backed: true, tag: "lead" },
  { rank: 2, addr: "Hk3m…pQw1", points: 2640, streak: 6, backed: true },
  { rank: 3, addr: "0x9D2c…11ab", points: 1920, streak: 7, backed: true },
  { rank: 4, addr: "0x77fE…04dd", points: 1280, streak: 5, backed: true },
  { rank: 5, addr: "9XtV…aZ8k", points: 1140, streak: 7, backed: false },
  { rank: 6, addr: "0xC3aa…57e9", points: 980, streak: 4, backed: true },
  { rank: 7, addr: "0xB204…fa12", points: 760, streak: 7, backed: false },
  { rank: 8, addr: "5LbT…N3qP", points: 540, streak: 3, backed: false },
];
