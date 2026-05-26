/**
 * Score-vs-threshold math. Mirrors the EVM Flap contract's settlePlay logic
 * so client previews never disagree with the on-chain payout.
 */
export function isWinningPlay(score: number | bigint, threshold: number | bigint): boolean {
  return BigInt(score) > BigInt(threshold);
}

export function payoutWei(stakeWei: bigint, score: number | bigint, threshold: number | bigint): bigint {
  return isWinningPlay(score, threshold) ? stakeWei * 2n : 0n;
}

export function bountyContributionWei(
  stakeWei: bigint,
  score: number | bigint,
  threshold: number | bigint,
): bigint {
  return isWinningPlay(score, threshold) ? 0n : stakeWei;
}
