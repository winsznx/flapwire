const DAY_SECS = 86_400;

/**
 * Day-id math + countdowns for the daily bounty pool. Uses UTC-midnight as
 * the boundary so users in different timezones see the same roll-over.
 */
export function todayId(nowSec: number = Math.floor(Date.now() / 1000)): number {
  return Math.floor(nowSec / DAY_SECS);
}

export function timeUntilNextRoll(nowSec: number = Math.floor(Date.now() / 1000)): number {
  return DAY_SECS - (nowSec % DAY_SECS);
}

export function formatRollover(secondsLeft: number): string {
  const h = Math.floor(secondsLeft / 3600);
  const m = Math.floor((secondsLeft % 3600) / 60);
  const s = secondsLeft % 60;
  const pad = (n: number) => n.toString().padStart(2, "0");
  return `${pad(h)}:${pad(m)}:${pad(s)}`;
}
