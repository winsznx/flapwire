import { describe, expect, it } from "vitest";
import { hopReward, nextHopBump } from "../src/hop.js";

describe("hopReward", () => {
  it("returns 1 for non-bump days", () => {
    expect(hopReward(1)).toBe(1);
    expect(hopReward(6)).toBe(1);
  });
  it("returns 5 every 7", () => {
    expect(hopReward(7)).toBe(5);
    expect(hopReward(14)).toBe(5);
  });
  it("returns 20 every 30", () => {
    expect(hopReward(30)).toBe(20);
    expect(hopReward(60)).toBe(20);
  });
});

describe("nextHopBump", () => {
  it("points to the next 7-day tier", () => {
    expect(nextHopBump(1)).toEqual({ atRun: 7, reward: 5 });
  });
  it("points to the next 30-day tier when between", () => {
    expect(nextHopBump(28)).toEqual({ atRun: 30, reward: 20 });
  });
});
