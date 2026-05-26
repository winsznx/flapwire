/**
 * Daily hop reward math. Matches the EVM Flap contract's dailyHop tiers:
 *   default: 1 credit
 *   every 7: 5
 *   every 30: 20
 */
export function hopReward(run: number): number {
  if (run % 30 === 0) return 20;
  if (run % 7 === 0) return 5;
  return 1;
}

export function nextHopBump(run: number): { atRun: number; reward: number } {
  for (let next = run + 1; next <= run + 30; next++) {
    if (next % 30 === 0) return { atRun: next, reward: 20 };
    if (next % 7 === 0) return { atRun: next, reward: 5 };
  }
  return { atRun: run + 1, reward: 1 };
}
