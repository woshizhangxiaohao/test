export const RULES: string[] = [
  "Wallet must be initialized with the OKX Agentic Wallet SDK on supported chains (Base, Solana, BSC).",
  "Deposit must remain ≥ 10 USDC for at least 24h to qualify; withdrawals before settlement forfeit points.",
  "Daily check-in resets at 00:00 UTC. Missing a day resets the streak counter to 0.",
  "Copy-trading reward unlocks after the user completes ≥ 1 fill on any verified Agent Arena agent.",
  "Points convert to OKX rewards at season end. 1 point ≈ 0.05 OKX (subject to pool size).",
  "Sybil, wash-trading, and self-copy activity will be slashed during the audit window.",
];
