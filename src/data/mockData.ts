export interface AgentData {
  id: string;
  name: string;
  role: string;
  status: "idle" | "active" | "completed";
  task: string;
  earnings: number;
  lastAction: string;
  wallet: string;
  stakedMnt: number;
  rewardsEarned: number;
  performanceScore: number;
  slashes: number;
}

export interface YieldPosition {
  protocol: string;
  allocation: number;
  apy: number;
  profit: number;
  status: string;
  zkFinalized: boolean;
}

export interface X402Payment {
  id: string;
  timestamp: string;
  from: string;
  to: string;
  amount: number;
  zkProof: string;
  status: string;
}

export interface ZkCheckpoint {
  id: string;
  operation: string;
  proofId: string;
  latency: string;
  status: "pending" | "proving" | "finalized";
  timestamp: string;
}

export interface GasReserve {
  balance: number;
  usdValue: number;
  consumed: number;
  remaining: number;
}

export interface RewardCycle {
  cycle: number;
  mntDistributed: number;
  stablecoinPool: number;
  mntConverted: number;
  agentRewards: { agent: string; amount: number }[];
  governanceAllocation: number;
}

export interface GovernanceTreasury {
  balance: number;
  usdValue: number;
  allocations: number;
}

export const AGENTS: AgentData[] = [
  {
    id: "orch",
    name: "Orchestrator Agent",
    role: "orchestrator",
    status: "idle",
    task: "Awaiting deposit",
    earnings: 0,
    lastAction: "—",
    wallet: "0xOrch...E5F6",
    stakedMnt: 0,
    rewardsEarned: 0,
    performanceScore: 80,
    slashes: 0,
  },
  {
    id: "analysis",
    name: "Analysis Agent",
    role: "analysis",
    status: "idle",
    task: "Standby",
    earnings: 0,
    lastAction: "—",
    wallet: "0xAnlys...B2A1",
    stakedMnt: 0,
    rewardsEarned: 0,
    performanceScore: 80,
    slashes: 0,
  },
  {
    id: "trading",
    name: "Trading Agent",
    role: "trading",
    status: "idle",
    task: "Standby",
    earnings: 0,
    lastAction: "—",
    wallet: "0xTrade...5E6F",
    stakedMnt: 0,
    rewardsEarned: 0,
    performanceScore: 80,
    slashes: 0,
  },
  {
    id: "yield",
    name: "Yield Agent",
    role: "yield",
    status: "idle",
    task: "Standby",
    earnings: 0,
    lastAction: "—",
    wallet: "0xYield...2B1A",
    stakedMnt: 0,
    rewardsEarned: 0,
    performanceScore: 80,
    slashes: 0,
  },
];

export const YIELD_POSITIONS: YieldPosition[] = [
  { protocol: "Aave (Mantle)", allocation: 4000, apy: 8.2, profit: 0, status: "Pending", zkFinalized: false },
  { protocol: "Merchant Moe", allocation: 3500, apy: 12.5, profit: 0, status: "Pending", zkFinalized: false },
  { protocol: "INIT Capital", allocation: 2500, apy: 15.1, profit: 0, status: "Pending", zkFinalized: false },
];

export const PROFIT_SHARES = [
  { name: "Analysis Agent", share: 5, amount: 0 },
  { name: "Trading Agent", share: 10, amount: 0 },
  { name: "Yield Agent", share: 10, amount: 0 },
  { name: "Orchestrator", share: 5, amount: 0 },
  { name: "User", share: 70, amount: 0 },
];

export const ZK_TIMELINE_STEPS = [
  "Deposit Detected",
  "Wait ZK Finality",
  "24h Safety Delay",
  "Agent Staking",
  "Hire Analysis Agent",
  "Deploy Wave 1",
  "Deploy Wave 2",
  "Monitor Yield",
  "Profit Distribution",
  "MNT Reward Distribution",
  "Stake & Score Update",
];

export const DEMO_DEPOSIT = {
  amount: 10000,
  token: "mUSD",
  txHash: "0x7a3b...f91e2d4c8b0a5e7f3d1c9b2a8e6f4d0c7b5a3e",
  sender: "0x1234...5678",
  blockNumber: 68421337,
};

export const INITIAL_GAS_RESERVE: GasReserve = {
  balance: 50,
  usdValue: 37.50,
  consumed: 0,
  remaining: 50,
};

export const AGENT_STAKE_AMOUNTS: Record<string, number> = {
  analysis: 50,
  trading: 75,
  yield: 75,
  orch: 100,
};

export const INITIAL_GOVERNANCE: GovernanceTreasury = {
  balance: 0,
  usdValue: 0,
  allocations: 0,
};
