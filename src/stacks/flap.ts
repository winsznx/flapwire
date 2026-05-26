import { STACKS_CONTRACTS } from "../addresses.js";
import type { StacksNetwork } from "./network.js";

export type ContractCallShape = {
  contract: `${string}.${string}`;
  functionName: string;
  functionArgs: unknown[];
  network: StacksNetwork;
};

export function startPlayCall(
  stake: bigint,
  network: StacksNetwork = "mainnet",
): ContractCallShape {
  return {
    contract: STACKS_CONTRACTS.flap,
    functionName: "start-play",
    functionArgs: [stake],
    network,
  };
}

export function submitScoreCall(
  args: { playId: bigint; score: bigint },
  network: StacksNetwork = "mainnet",
): ContractCallShape {
  return {
    contract: STACKS_CONTRACTS.flap,
    functionName: "submit-score",
    functionArgs: [args.playId, args.score],
    network,
  };
}

export function dailyHopCall(network: StacksNetwork = "mainnet"): ContractCallShape {
  return {
    contract: STACKS_CONTRACTS.flapHop,
    functionName: "daily-hop",
    functionArgs: [],
    network,
  };
}

export function claimPodiumBadgeCall(
  args: { season: bigint; rank: bigint },
  network: StacksNetwork = "mainnet",
): ContractCallShape {
  return {
    contract: STACKS_CONTRACTS.flapBadges,
    functionName: "claim-podium-badge",
    functionArgs: [args.season, args.rank],
    network,
  };
}

export function claimStreakBadgeCall(
  length: bigint,
  network: StacksNetwork = "mainnet",
): ContractCallShape {
  return {
    contract: STACKS_CONTRACTS.flapBadges,
    functionName: "claim-streak-badge",
    functionArgs: [length],
    network,
  };
}

export function claimStxCall(network: StacksNetwork = "mainnet"): ContractCallShape {
  return {
    contract: STACKS_CONTRACTS.stxFaucet,
    functionName: "claim",
    functionArgs: [],
    network,
  };
}
