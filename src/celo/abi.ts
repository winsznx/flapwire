export const flapAbi = [
  {
    type: "function",
    name: "startPlay",
    stateMutability: "nonpayable",
    inputs: [{ name: "stake", type: "uint256" }],
    outputs: [{ type: "uint256" }],
  },
  {
    type: "function",
    name: "settlePlay",
    stateMutability: "nonpayable",
    inputs: [{ name: "playId", type: "uint256" }],
    outputs: [],
  },
  {
    type: "function",
    name: "cancelPlay",
    stateMutability: "nonpayable",
    inputs: [{ name: "playId", type: "uint256" }],
    outputs: [],
  },
  {
    type: "function",
    name: "dailyHop",
    stateMutability: "nonpayable",
    inputs: [],
    outputs: [],
  },
  {
    type: "function",
    name: "today",
    stateMutability: "view",
    inputs: [],
    outputs: [{ type: "uint256" }],
  },
  {
    type: "function",
    name: "scoreThreshold",
    stateMutability: "view",
    inputs: [],
    outputs: [{ type: "uint128" }],
  },
  {
    type: "event",
    name: "PlayOpened",
    inputs: [
      { name: "playId", type: "uint256", indexed: true },
      { name: "player", type: "address", indexed: true },
      { name: "stake", type: "uint256", indexed: false },
      { name: "day", type: "uint256", indexed: false },
    ],
  },
  {
    type: "event",
    name: "PlaySettled",
    inputs: [
      { name: "playId", type: "uint256", indexed: true },
      { name: "player", type: "address", indexed: true },
      { name: "won", type: "bool", indexed: false },
      { name: "payout", type: "uint256", indexed: false },
    ],
  },
] as const;
