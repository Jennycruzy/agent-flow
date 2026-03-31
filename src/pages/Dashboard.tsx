import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Play, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { DashboardSidebar } from "@/components/dashboard/DashboardSidebar";
import { DepositPanel } from "@/components/dashboard/DepositPanel";
import { ZkTimeline } from "@/components/dashboard/ZkTimeline";
import { AgentPanel } from "@/components/dashboard/AgentPanel";
import { CapitalDeployment } from "@/components/dashboard/CapitalDeployment";
import { YieldMonitor } from "@/components/dashboard/YieldMonitor";
import { ProfitDistribution } from "@/components/dashboard/ProfitDistribution";
import { X402Ledger } from "@/components/dashboard/X402Ledger";
import { ZkFinalityMonitor } from "@/components/dashboard/ZkFinalityMonitor";
import { SafetyDelay } from "@/components/dashboard/SafetyDelay";
import { MntGasReserve } from "@/components/dashboard/MntGasReserve";
import { AgentStakingTable } from "@/components/dashboard/AgentStakingTable";
import { StakeLockLog } from "@/components/dashboard/StakeLockLog";
import { MntIncentiveDistribution } from "@/components/dashboard/MntIncentiveDistribution";
import { GovernanceTreasuryPanel } from "@/components/dashboard/GovernanceTreasury";
import { MntRewardHistory } from "@/components/dashboard/MntRewardHistory";
import { useDemoSimulation } from "@/hooks/useDemoSimulation";

export default function Dashboard() {
  const [activeSection, setActiveSection] = useState("dashboard");
  const sim = useDemoSimulation();
  const mainRef = useRef<HTMLDivElement>(null);

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    const el = document.getElementById(`section-${id}`);
    if (el && mainRef.current) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="h-screen flex flex-col overflow-hidden">
      <DashboardHeader isRunning={sim.isRunning} step={sim.step} />
      <div className="flex flex-1 overflow-hidden">
        <DashboardSidebar activeSection={activeSection} onNavigate={scrollToSection} />
        <main ref={mainRef} className="flex-1 overflow-y-auto scrollbar-thin p-6 space-y-6">
          {/* Start Demo Button */}
          <div className="flex items-center gap-3">
            <Button
              onClick={sim.runDemo}
              disabled={sim.isRunning}
              className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold gap-2"
              size="lg"
            >
              <Play className="w-4 h-4" />
              {sim.isRunning ? "Running..." : sim.step === "complete" ? "Run Again" : "Start Demo"}
            </Button>
            {sim.step !== "idle" && (
              <Button
                onClick={sim.resetDemo}
                variant="outline"
                size="lg"
                className="gap-2 border-border/50 text-muted-foreground hover:text-foreground"
              >
                <RotateCcw className="w-4 h-4" />
                Reset
              </Button>
            )}
            {sim.step !== "idle" && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="ml-4 text-xs mono text-muted-foreground"
              >
                Step: <span className="text-primary font-semibold">{sim.step.replace(/-/g, " ").toUpperCase()}</span>
              </motion.div>
            )}
          </div>

          {/* Dashboard Overview */}
          <div id="section-dashboard" className="grid grid-cols-3 gap-4">
            <DepositPanel depositStatus={sim.depositStatus} />
            <ZkTimeline currentStep={sim.timelineStep} />
            <ZkFinalityMonitor checkpoints={sim.zkCheckpoints} />
          </div>

          <SafetyDelay progress={sim.delayProgress} visible={sim.step === "safety-delay"} />

          {/* MNT Gas Reserve + Staking */}
          <div id="section-staking" className="grid grid-cols-3 gap-4">
            <MntGasReserve gasReserve={sim.gasReserve} />
            <div className="col-span-2">
              <AgentStakingTable agents={sim.agents} />
            </div>
          </div>

          {/* Stake Lock Log */}
          <StakeLockLog logs={sim.stakeLogs} />

          {/* Agents */}
          <div id="section-agents">
            <AgentPanel agents={sim.agents} />
          </div>

          {/* Capital + Yield */}
          <div className="grid grid-cols-2 gap-4">
            <div id="section-capital">
              <CapitalDeployment capitalDeployed={sim.capitalDeployed} />
            </div>
            <div id="section-yield">
              <YieldMonitor positions={sim.positions} />
            </div>
          </div>

          {/* Profit + x402 */}
          <div className="grid grid-cols-2 gap-4">
            <div id="section-profit">
              <ProfitDistribution profitShares={sim.profitShares} totalProfit={sim.totalProfit} />
            </div>
            <div id="section-x402">
              <X402Ledger payments={sim.payments} />
            </div>
          </div>

          {/* MNT Incentives + Governance + Reward History */}
          <div id="section-mnt-rewards" className="grid grid-cols-3 gap-4">
            <MntIncentiveDistribution rewardCycles={sim.rewardCycles} />
            <GovernanceTreasuryPanel governance={sim.governance} />
            <MntRewardHistory rewardCycles={sim.rewardCycles} />
          </div>

          {/* Section anchors */}
          <div id="section-zk-monitor" />
          <div id="section-governance" />
          <div id="section-settings" />
        </main>
      </div>
    </div>
  );
}
