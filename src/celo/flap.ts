import type { Address, Hash, PublicClient, WalletClient } from "viem";
import { flapAbi } from "./abi.js";
import { CELO_ADDRESSES } from "../addresses.js";

export async function readTodayId(
  client: PublicClient,
  flapAddress: Address = CELO_ADDRESSES.flap as Address,
): Promise<bigint> {
  return client.readContract({
    address: flapAddress,
    abi: flapAbi,
    functionName: "today",
  }) as Promise<bigint>;
}

export async function readScoreThreshold(
  client: PublicClient,
  flapAddress: Address = CELO_ADDRESSES.flap as Address,
): Promise<bigint> {
  return client.readContract({
    address: flapAddress,
    abi: flapAbi,
    functionName: "scoreThreshold",
  }) as Promise<bigint>;
}

export async function writeStartPlay(
  wallet: WalletClient,
  stakeWei: bigint,
  flapAddress: Address = CELO_ADDRESSES.flap as Address,
): Promise<Hash> {
  const account = wallet.account;
  if (!account) throw new Error("wallet client has no account");
  return wallet.writeContract({
    chain: wallet.chain,
    account,
    address: flapAddress,
    abi: flapAbi,
    functionName: "startPlay",
    args: [stakeWei],
  });
}

export async function writeSettlePlay(
  wallet: WalletClient,
  playId: bigint,
  flapAddress: Address = CELO_ADDRESSES.flap as Address,
): Promise<Hash> {
  const account = wallet.account;
  if (!account) throw new Error("wallet client has no account");
  return wallet.writeContract({
    chain: wallet.chain,
    account,
    address: flapAddress,
    abi: flapAbi,
    functionName: "settlePlay",
    args: [playId],
  });
}

export async function writeCancelPlay(
  wallet: WalletClient,
  playId: bigint,
  flapAddress: Address = CELO_ADDRESSES.flap as Address,
): Promise<Hash> {
  const account = wallet.account;
  if (!account) throw new Error("wallet client has no account");
  return wallet.writeContract({
    chain: wallet.chain,
    account,
    address: flapAddress,
    abi: flapAbi,
    functionName: "cancelPlay",
    args: [playId],
  });
}

export async function writeDailyHop(
  wallet: WalletClient,
  flapAddress: Address = CELO_ADDRESSES.flap as Address,
): Promise<Hash> {
  const account = wallet.account;
  if (!account) throw new Error("wallet client has no account");
  return wallet.writeContract({
    chain: wallet.chain,
    account,
    address: flapAddress,
    abi: flapAbi,
    functionName: "dailyHop",
    args: [],
  });
}

export { flapAbi } from "./abi.js";
