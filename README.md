# flapwire

TypeScript SDK for **Flap** — stake-to-play arcade on Celo (cUSD) + Stacks. Play lifecycle, score-threshold payout math, daily bounty roll, daily-hop streak counter.

```bash
pnpm add @winsznx/flapwire viem
```

`viem` is a peer dependency. The Stacks subpath is dependency-free.

## What's in the box

- **`payoutWei(stake, score, threshold)`** — mirrors the contract's 2x-on-win rule
- **`bountyContributionWei`** — what the day's bounty pool earns from a losing play
- **`todayId()`, `timeUntilNextRoll()`, `formatRollover()`** — UTC-midnight day boundary helpers
- **`hopReward(run)`** — daily-hop tier (default / every 7 / every 30)
- **`streakBadgeReward`, `podiumLabel`** — badge label helpers
- **`STAKE_PRESETS`, `DIFFICULTY_LABELS`** — start-play form defaults
- **Celo bindings** — `readTodayId`, `readScoreThreshold`, `writeStartPlay`, `writeSettlePlay`, `writeCancelPlay`, `writeDailyHop`
- **Stacks call shapes** — `startPlayCall`, `submitScoreCall`, `dailyHopCall`, `claimPodiumBadgeCall`, `claimStreakBadgeCall`, `claimStxCall`

## Layout

```
@winsznx/flapwire           chain-neutral utilities
@winsznx/flapwire/celo      viem reads/writes for Flap.sol
@winsznx/flapwire/stacks    hiro v2 + Clarity call-shape builders
```

## Quick start — Celo

```ts
import { makePublicClient, readTodayId, readScoreThreshold } from "@winsznx/flapwire/celo";
import { payoutWei, formatCusd, parseCusd } from "@winsznx/flapwire";

const client = makePublicClient({ selector: "mainnet" });
const today = await readTodayId(client);
const threshold = await readScoreThreshold(client);
console.log(`Day ${today}, threshold ${threshold}`);

const stake = parseCusd("0.10");
const myScore = 72;
const payout = payoutWei(stake, myScore, threshold);
console.log(`Score ${myScore} pays ${formatCusd(payout)} cUSD`);
```

## Bounty rollover countdown

```ts
import { formatRollover, timeUntilNextRoll } from "@winsznx/flapwire";

setInterval(() => {
  console.log("Next roll in", formatRollover(timeUntilNextRoll()));
}, 1_000);
```

## Stacks — open a play

```ts
import { startPlayCall, dailyHopCall } from "@winsznx/flapwire/stacks";

const shape = startPlayCall(100_000n, "mainnet");
// Hand `shape` to @stacks/connect's request("stx_callContract", shape).
```

## Addresses

- Flap — [`0xf4bff097f8f86e147edcb0167e7c49a1ee6f1c70`](https://celoscan.io/address/0xf4bff097f8f86e147edcb0167e7c49a1ee6f1c70)
- cUSD — [`0x765DE816845861e75A25fCA122bb6898B8B1282a`](https://celoscan.io/address/0x765DE816845861e75A25fCA122bb6898B8B1282a)
- Stacks deployer — `SP31DP8F8CF2GXSZBHHHK5J6Y061744E1TNFGYWYV`

## Develop

```bash
pnpm install
pnpm typecheck
pnpm test
pnpm build
```

## License

MIT — see [LICENSE](./LICENSE).
