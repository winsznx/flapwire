import type { Address } from "viem";

export const PLAY_STATUS = ["Open", "Scored", "Settled", "Cancelled"] as const;
export type PlayStatus = (typeof PLAY_STATUS)[number];
export type PlayStatusCode = 0 | 1 | 2 | 3;

export type PlayData = {
  player: Address;
  stake: bigint;
  score: number;
  status: PlayStatusCode;
  day: bigint;
};

export type StartPlayInput = {
  stakeWei: bigint;
};
