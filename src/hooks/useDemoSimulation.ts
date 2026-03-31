import { useState, useCallback, useRef } from "react";
import {
  AgentData, YieldPosition, X402Payment, ZkCheckpoint, GasReserve, RewardCycle, GovernanceTreasury,
  AGENTS, YIELD_POSITIONS, PROFIT_SHARES, AGENT_STAKE_AMOUNTS,
  INITIAL_GAS_RESERVE, INITIAL_GOVERNANCE,
} from "@/data/mockData";

export type DemoStep =
  | "idle"
  | "deposit-detected"
  | "zk-finality"
  | "safety-delay"
  | "agent-staking"
  | "hire-analysis"
  | "wave-1"
  | "wave-2"
  | "yield-monitoring"
  | "profit-distribution"
  | "x402-payments"
  | "mnt-rewards"
  | "stake-score-update"
  | "complete";

export interface StakeLogEntry {
  agent: string;
  amount: number;
  timestamp: string;
}

export function useDemoSimulation() {
  const [step, setStep] = useState<DemoStep>("idle");
  const [timelineStep, setTimelineStep] = useState(-1);
  const [agents, setAgents] = useState<AgentData[]>(AGENTS);
  const [positions, setPositions] = useState<YieldPosition[]>(YIELD_POSITIONS);
  const [profitShares, setProfitShares] = useState(PROFIT_SHARES);
  const [payments, setPayments] = useState<X402Payment[]>([]);
  const [zkCheckpoints, setZkCheckpoints] = useState<ZkCheckpoint[]>([]);
  const [depositStatus, setDepositStatus] = useState<"none" | "pending" | "zk-proving" | "finalized">("none");
  const [capitalDeployed, setCapitalDeployed] = useState({ wave1: 0, wave2: 0, reserve: 100 });
  const [delayProgress, setDelayProgress] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [totalProfit, setTotalProfit] = useState(0);

  // New MNT state
  const [gasReserve, setGasReserve] = useState<GasReserve>(INITIAL_GAS_RESERVE);
  const [stakeLogs, setStakeLogs] = useState<StakeLogEntry[]>([]);
  const [rewardCycles, setRewardCycles] = useState<RewardCycle[]>([]);
  const [governance, setGovernance] = useState<GovernanceTreasury>(INITIAL_GOVERNANCE);

  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const delay = (ms: number) => new Promise((r) => (timerRef.current = setTimeout(r, ms) as any));

  const addZkCheckpoint = (operation: string, status: "pending" | "proving" | "finalized") => {
    const cp: ZkCheckpoint = {
      id: `zk-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      operation,
      proofId: `SP1-${Math.random().toString(36).slice(2, 10).toUpperCase()}`,
      latency: status === "finalized" ? `${(1.2 + Math.random() * 0.8).toFixed(1)}s` : "—",
      status,
      timestamp: new Date().toISOString().slice(11, 19),
    };
    setZkCheckpoints((prev) => [cp, ...prev]);
    return cp;
  };

  const addPayment = (from: string, to: string, amount: number, proofId: string) => {
    const p: X402Payment = {
      id: `x402-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      timestamp: new Date().toISOString().slice(11, 19),
      from, to, amount, zkProof: proofId, status: "zk verified",
    };
    setPayments((prev) => [p, ...prev]);
  };

  const updateAgent = (id: string, updates: Partial<AgentData>) => {
    setAgents((prev) => prev.map((a) => (a.id === id ? { ...a, ...updates } : a)));
  };

  const consumeGas = (amount: number) => {
    setGasReserve((prev) => ({
      ...prev,
      consumed: +(prev.consumed + amount).toFixed(4),
      remaining: +(prev.remaining - amount).toFixed(4),
      usdValue: +((prev.remaining - amount) * 0.75).toFixed(2),
    }));
  };

  const runDemo = useCallback(async () => {
    if (isRunning) return;
    setIsRunning(true);

    // Reset all
    setAgents(AGENTS);
    setPositions(YIELD_POSITIONS);
    setProfitShares(PROFIT_SHARES);
    setPayments([]);
    setZkCheckpoints([]);
    setDepositStatus("none");
    setCapitalDeployed({ wave1: 0, wave2: 0, reserve: 100 });
    setDelayProgress(0);
    setTimelineStep(-1);
    setTotalProfit(0);
    setGasReserve(INITIAL_GAS_RESERVE);
    setStakeLogs([]);
    setRewardCycles([]);
    setGovernance(INITIAL_GOVERNANCE);

    // Step 1: Deposit detected
    await delay(800);
    setStep("deposit-detected");
    setTimelineStep(0);
    setDepositStatus("pending");
    updateAgent("orch", { status: "active", task: "Deposit detected — monitoring", lastAction: "Deposit event received" });
    await delay(1500);

    // Step 2: ZK finality
    setStep("zk-finality");
    setTimelineStep(1);
    setDepositStatus("zk-proving");
    addZkCheckpoint("Deposit Confirmation", "proving");
    consumeGas(0.0812);
    await delay(2000);
    setDepositStatus("finalized");
    setZkCheckpoints((prev) =>
      prev.map((c, i) => (i === 0 ? { ...c, status: "finalized" as const, latency: "1.4s" } : c))
    );
    await delay(1000);

    // Step 3: Safety delay
    setStep("safety-delay");
    setTimelineStep(2);
    updateAgent("orch", { task: "24h safety delay (simulated)", lastAction: "Timer started" });
    for (let i = 0; i <= 100; i += 5) {
      setDelayProgress(i);
      await delay(80);
    }
    await delay(500);

    // Step 4: Agent staking
    setStep("agent-staking");
    setTimelineStep(3);
    const stakeOrder = ["analysis", "trading", "yield", "orch"] as const;
    for (const agentId of stakeOrder) {
      const amount = AGENT_STAKE_AMOUNTS[agentId];
      updateAgent(agentId, { stakedMnt: amount });
      setStakeLogs((prev) => [...prev, {
        agent: agentId === "orch" ? "orchestrator" : agentId,
        amount,
        timestamp: new Date().toISOString().slice(11, 19),
      }]);
      consumeGas(0.0350);
      await delay(600);
    }
    addZkCheckpoint("Agent Staking", "finalized");
    await delay(800);

    // Step 5: Hire analysis agent
    setStep("hire-analysis");
    setTimelineStep(4);
    updateAgent("orch", { task: "Hiring analysis agent", lastAction: "Agent hire request" });
    updateAgent("analysis", { status: "active", task: "Analyzing DeFi protocols", lastAction: "Scanning Mantle DeFi" });
    addZkCheckpoint("Agent Hire", "proving");
    consumeGas(0.0450);
    await delay(1500);
    setZkCheckpoints((prev) =>
      prev.map((c, i) => (i === 0 ? { ...c, status: "finalized" as const, latency: "1.1s" } : c))
    );
    updateAgent("analysis", { task: "Strategy computed", lastAction: "3 protocols selected", earnings: 25, performanceScore: 82 });
    await delay(1000);

    // Step 6: Wave 1
    setStep("wave-1");
    setTimelineStep(5);
    updateAgent("trading", { status: "active", task: "Deploying Wave 1 (30%)", lastAction: "Executing trades" });
    setCapitalDeployed({ wave1: 30, wave2: 0, reserve: 70 });
    addZkCheckpoint("Wave 1 Deployment", "proving");
    consumeGas(0.1850);
    await delay(2000);
    setZkCheckpoints((prev) =>
      prev.map((c, i) => (i === 0 ? { ...c, status: "finalized" as const, latency: "1.3s" } : c))
    );
    updateAgent("trading", { task: "Wave 1 deployed", lastAction: "3,000 mUSD deployed", earnings: 50, performanceScore: 82 });
    // +2 score for successful wave
    setAgents((prev) => prev.map((a) => ["trading", "analysis", "yield", "orch"].includes(a.id) ? { ...a, performanceScore: Math.min(100, a.performanceScore + 2) } : a));
    setPositions((prev) =>
      prev.map((p, i) =>
        i === 0 ? { ...p, allocation: 1200, status: "Active" } :
        i === 1 ? { ...p, allocation: 1050, status: "Active" } :
        { ...p, allocation: 750, status: "Active" }
      )
    );
    await delay(1000);

    // Step 7: Wave 2
    setStep("wave-2");
    setTimelineStep(6);
    updateAgent("trading", { task: "Deploying Wave 2 (30%)", lastAction: "Executing trades" });
    setCapitalDeployed({ wave1: 30, wave2: 30, reserve: 40 });
    addZkCheckpoint("Wave 2 Deployment", "proving");
    consumeGas(0.1950);
    await delay(2000);
    setZkCheckpoints((prev) =>
      prev.map((c, i) => (i === 0 ? { ...c, status: "finalized" as const, latency: "1.5s" } : c))
    );
    updateAgent("trading", { task: "Wave 2 deployed", lastAction: "6,000 mUSD total deployed", earnings: 100 });
    // +2 score for successful wave
    setAgents((prev) => prev.map((a) => ["trading", "analysis", "yield", "orch"].includes(a.id) ? { ...a, performanceScore: Math.min(100, a.performanceScore + 2) } : a));
    setPositions((prev) =>
      prev.map((p, i) =>
        i === 0 ? { ...p, allocation: 2400, zkFinalized: true } :
        i === 1 ? { ...p, allocation: 2100, zkFinalized: true } :
        { ...p, allocation: 1500, zkFinalized: true }
      )
    );
    await delay(1000);

    // Step 8: Yield monitoring (3 cycles with MNT rewards)
    setStep("yield-monitoring");
    setTimelineStep(7);
    updateAgent("yield", { status: "active", task: "Monitoring yield positions", lastAction: "Checking APY rates" });
    const profit = 847.5;
    setTotalProfit(profit);

    const cycleRewards = [0.1164, 0.4022, 0.6873];
    const cycleStable = [1.43, 4.94, 8.57];

    for (let cycle = 0; cycle < 3; cycle++) {
      await delay(1200);
      setPositions((prev) =>
        prev.map((p) => ({
          ...p,
          profit: +(p.allocation * (p.apy / 100) * (0.3 + cycle * 0.35)).toFixed(2),
          status: "zk Finalized",
        }))
      );
      // +1 score for profitable cycle
      setAgents((prev) => prev.map((a) => ["trading", "analysis", "yield", "orch"].includes(a.id) ? { ...a, performanceScore: Math.min(100, a.performanceScore + 1) } : a));
      consumeGas(0.0500);

      const mntConverted = cycleRewards[cycle];
      const govAlloc = +(mntConverted * 0.1).toFixed(4);
      const agentPool = +(mntConverted - govAlloc).toFixed(4);
      const rewardSplit = [
        { agent: "analysis", amount: +(agentPool * 0.1667).toFixed(4) },
        { agent: "trading", amount: +(agentPool * 0.3333).toFixed(4) },
        { agent: "yield", amount: +(agentPool * 0.3333).toFixed(4) },
        { agent: "orchestrator", amount: +(agentPool * 0.1667).toFixed(4) },
      ];

      setRewardCycles((prev) => [...prev, {
        cycle: cycle + 1,
        mntDistributed: mntConverted,
        stablecoinPool: cycleStable[cycle],
        mntConverted,
        agentRewards: rewardSplit,
        governanceAllocation: govAlloc,
      }]);

      // Update agent rewards
      for (const r of rewardSplit) {
        const agentId = r.agent === "orchestrator" ? "orch" : r.agent;
        setAgents((prev) => prev.map((a) => a.id === agentId ? { ...a, rewardsEarned: +(a.rewardsEarned + r.amount).toFixed(4) } : a));
      }

      setGovernance((prev) => ({
        balance: +(prev.balance + govAlloc).toFixed(4),
        usdValue: +((prev.balance + govAlloc) * 0.75).toFixed(2),
        allocations: prev.allocations + 1,
      }));
    }
    updateAgent("yield", { task: "Yield report generated", lastAction: `${profit} mUSD profit`, earnings: 85 });
    await delay(1000);

    // Step 9: Profit distribution
    setStep("profit-distribution");
    setTimelineStep(8);
    addZkCheckpoint("Profit Distribution", "proving");
    consumeGas(0.0500);
    await delay(1500);
    setZkCheckpoints((prev) =>
      prev.map((c, i) => (i === 0 ? { ...c, status: "finalized" as const, latency: "1.2s" } : c))
    );
    setProfitShares([
      { name: "Analysis Agent", share: 5, amount: +(profit * 0.05).toFixed(2) },
      { name: "Trading Agent", share: 10, amount: +(profit * 0.1).toFixed(2) },
      { name: "Yield Agent", share: 10, amount: +(profit * 0.1).toFixed(2) },
      { name: "Orchestrator", share: 5, amount: +(profit * 0.05).toFixed(2) },
      { name: "User", share: 70, amount: +(profit * 0.7).toFixed(2) },
    ]);
    updateAgent("orch", { task: "Distributing profits", lastAction: "x402 payments initiated", earnings: +(profit * 0.05).toFixed(2) });
    await delay(1000);

    // Step 10: x402 payments
    setStep("x402-payments");
    setTimelineStep(9);
    const proofId = `SP1-${Math.random().toString(36).slice(2, 10).toUpperCase()}`;
    const paymentPairs = [
      { from: "Vault", to: "Analysis Agent", amount: +(profit * 0.05).toFixed(2) },
      { from: "Vault", to: "Trading Agent", amount: +(profit * 0.1).toFixed(2) },
      { from: "Vault", to: "Yield Agent", amount: +(profit * 0.1).toFixed(2) },
      { from: "Vault", to: "Orchestrator", amount: +(profit * 0.05).toFixed(2) },
      { from: "Vault", to: "User Wallet", amount: +(profit * 0.7).toFixed(2) },
    ];
    for (const p of paymentPairs) {
      addPayment(p.from, p.to, p.amount, proofId);
      addZkCheckpoint(`x402 → ${p.to}`, "finalized");
      consumeGas(0.0150);
      await delay(600);
    }
    await delay(800);

    // Step 11: MNT reward distribution summary
    setStep("mnt-rewards");
    setTimelineStep(10);
    addZkCheckpoint("MNT Reward Distribution", "finalized");
    await delay(1500);

    // Step 12: Stake & score update
    setStep("stake-score-update");
    setTimelineStep(11);
    // Final score update — all agents get +86 effective score
    setAgents((prev) => prev.map((a) => ({
      ...a,
      performanceScore: Math.min(100, a.performanceScore),
    })));
    addZkCheckpoint("Stake & Score Update", "finalized");
    await delay(1500);

    // Complete
    setStep("complete");
    updateAgent("orch", { task: "Lifecycle complete", lastAction: "All profits distributed" });
    updateAgent("analysis", { status: "completed", task: "Complete" });
    updateAgent("trading", { status: "completed", task: "Complete" });
    updateAgent("yield", { status: "completed", task: "Complete" });
    setIsRunning(false);
  }, [isRunning]);

  const resetDemo = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setIsRunning(false);
    setStep("idle");
    setTimelineStep(-1);
    setAgents(AGENTS);
    setPositions(YIELD_POSITIONS);
    setProfitShares(PROFIT_SHARES);
    setPayments([]);
    setZkCheckpoints([]);
    setDepositStatus("none");
    setCapitalDeployed({ wave1: 0, wave2: 0, reserve: 100 });
    setDelayProgress(0);
    setTotalProfit(0);
    setGasReserve(INITIAL_GAS_RESERVE);
    setStakeLogs([]);
    setRewardCycles([]);
    setGovernance(INITIAL_GOVERNANCE);
  }, []);

  return {
    step, timelineStep, agents, positions, profitShares, payments, zkCheckpoints,
    depositStatus, capitalDeployed, delayProgress, isRunning, totalProfit,
    gasReserve, stakeLogs, rewardCycles, governance,
    runDemo, resetDemo,
  };
}
