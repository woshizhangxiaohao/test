export const DAILY_REWARDS = [8, 10, 12, 14, 16, 18, 20] as const;
export const DAY7_BONUS = 14;
export const DAILY_BASE_TOTAL = DAILY_REWARDS.reduce((a, b) => a + b, 0);
export const STREAK_TOTAL = DAILY_BASE_TOTAL + DAY7_BONUS;
export const SEAT_POINTS = 100;
export const BACK_POINTS = 1000;
export const MAX_POINTS = SEAT_POINTS + STREAK_TOTAL + BACK_POINTS;

export const SEASON = {
  index: 1,
  label: "Curator Season 01",
  endsAt: "Apr 30, 2026",
  pool: "1,500,000 XPOINTS",
  poolShort: "1.5M XPOINTS",
  countdown: "13d 04h 22m",
  partner: "OKX × X-Agent",
};

export const SLOGAN = "Speak to Build. Share to Connect.";
