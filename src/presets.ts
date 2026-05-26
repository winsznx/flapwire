import { parseUnits } from "viem";

export const STAKE_PRESETS = [
  { label: "$0.05", wei: parseUnits("0.05", 18) },
  { label: "$0.10", wei: parseUnits("0.1", 18) },
  { label: "$0.25", wei: parseUnits("0.25", 18) },
  { label: "$0.50", wei: parseUnits("0.5", 18) },
] as const;

export const DIFFICULTY_LABELS = ["chill", "normal", "beast"] as const;
export type DifficultyLabel = (typeof DIFFICULTY_LABELS)[number];
