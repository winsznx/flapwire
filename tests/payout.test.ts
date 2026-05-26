import { describe, expect, it } from "vitest";
import { bountyContributionWei, isWinningPlay, payoutWei } from "../src/payout.js";

describe("isWinningPlay", () => {
  it("only wins on strict greater-than", () => {
    expect(isWinningPlay(51, 50)).toBe(true);
    expect(isWinningPlay(50, 50)).toBe(false);
    expect(isWinningPlay(0, 50)).toBe(false);
  });
});

describe("payoutWei", () => {
  it("returns 2x stake on a win", () => {
    expect(payoutWei(1_000n, 100, 50)).toBe(2_000n);
  });
  it("returns 0 on a loss", () => {
    expect(payoutWei(1_000n, 49, 50)).toBe(0n);
  });
});

describe("bountyContributionWei", () => {
  it("routes the stake to bounty when the player loses", () => {
    expect(bountyContributionWei(1_000n, 10, 50)).toBe(1_000n);
  });
  it("returns 0 on a win", () => {
    expect(bountyContributionWei(1_000n, 100, 50)).toBe(0n);
  });
});
