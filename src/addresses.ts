export const CELO_CHAIN_ID = 42220 as const;
export const STACKS_NETWORK_ID = "mainnet" as const;

export const CELO_ADDRESSES = {
  flap: "0xf4bff097f8f86e147edcb0167e7c49a1ee6f1c70",
  cUSD: "0x765DE816845861e75A25fCA122bb6898B8B1282a",
} as const;

export const STACKS_DEPLOYER =
  "SP31DP8F8CF2GXSZBHHHK5J6Y061744E1TNFGYWYV" as const;

export const STACKS_CONTRACTS = {
  flap: `${STACKS_DEPLOYER}.flap` as const,
  flapBadges: `${STACKS_DEPLOYER}.flap-badges` as const,
  flapHop: `${STACKS_DEPLOYER}.flap-hop` as const,
  stxFaucet: `${STACKS_DEPLOYER}.stx-faucet` as const,
} as const;
