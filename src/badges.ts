export const BADGE_KINDS = ["podium", "participation", "streak"] as const;
export type BadgeKind = (typeof BADGE_KINDS)[number];

export const PODIUM_LABELS: Record<number, string> = {
  1: "Gold",
  2: "Silver",
  3: "Bronze",
};

export function streakBadgeReward(length: number): "streak-7" | "streak-30" | null {
  if (length >= 30) return "streak-30";
  if (length >= 7) return "streak-7";
  return null;
}

export function podiumLabel(rank: number): string | null {
  return PODIUM_LABELS[rank] ?? null;
}
