import { describe, expect, it } from "vitest";
import { formatRollover, timeUntilNextRoll, todayId } from "../src/bounty.js";

describe("todayId", () => {
  it("is constant within a UTC day", () => {
    expect(todayId(0)).toBe(0);
    expect(todayId(86_399)).toBe(0);
    expect(todayId(86_400)).toBe(1);
  });
});

describe("timeUntilNextRoll", () => {
  it("returns 86400 at midnight", () => {
    expect(timeUntilNextRoll(0)).toBe(86_400);
  });
  it("returns 1s when one second before midnight", () => {
    expect(timeUntilNextRoll(86_399)).toBe(1);
  });
});

describe("formatRollover", () => {
  it("renders zero-padded HH:MM:SS", () => {
    expect(formatRollover(1)).toBe("00:00:01");
    expect(formatRollover(3_725)).toBe("01:02:05");
  });
});
