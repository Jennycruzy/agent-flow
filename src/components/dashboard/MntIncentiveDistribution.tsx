import { motion } from "framer-motion";
import { Gift } from "lucide-react";
import { RewardCycle } from "@/data/mockData";

interface Props {
  rewardCycles: RewardCycle[];
}

export function MntIncentiveDistribution({ rewardCycles }: Props) {
  const latest = rewardCycles.length > 0 ? rewardCycles[rewardCycles.length - 1] : null;

  return (
    <div className="glass-card p-5">
      <div className="flex items-center gap-2 mb-4">
        <Gift className="w-4 h-4 text-primary" />
        <h3 className="text-sm font-semibold">MNT Incentive Distribution</h3>
        {latest && (
          <span className="ml-auto text-[10px] mono text-muted-foreground">Cycle {latest.cycle}</span>
        )}
      </div>

      {!latest ? (
        <p className="text-xs text-muted-foreground">Awaiting first profit cycle</p>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="space-y-3"
        >
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-secondary/50 rounded-lg p-3">
              <div className="text-[10px] text-muted-foreground mb-1">Stablecoin Pool</div>
              <div className="text-sm font-bold mono text-foreground">${latest.stablecoinPool.toFixed(2)}</div>
            </div>
            <div className="bg-secondary/50 rounded-lg p-3">
              <div className="text-[10px] text-muted-foreground mb-1">MNT Converted</div>
              <div className="text-sm font-bold mono text-primary">{latest.mntConverted.toFixed(4)} MNT</div>
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="text-[10px] text-muted-foreground uppercase tracking-wider">Agent Rewards</div>
            {latest.agentRewards.map((r) => (
              <div key={r.agent} className="flex justify-between items-center text-xs">
                <span className="text-foreground">{r.agent}</span>
                <span className="mono text-primary font-semibold">+{r.amount.toFixed(4)} MNT</span>
              </div>
            ))}
          </div>

          <div className="flex justify-between items-center text-xs border-t border-border/50 pt-2">
            <span className="text-muted-foreground">Governance allocation</span>
            <span className="mono text-mantle-cyan font-semibold">{latest.governanceAllocation.toFixed(4)} MNT</span>
          </div>
        </motion.div>
      )}
    </div>
  );
}
