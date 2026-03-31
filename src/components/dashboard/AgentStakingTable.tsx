import { motion } from "framer-motion";
import { Shield, AlertTriangle } from "lucide-react";
import { AgentData } from "@/data/mockData";
import { cn } from "@/lib/utils";

interface Props {
  agents: AgentData[];
}

export function AgentStakingTable({ agents }: Props) {
  return (
    <div className="glass-card p-5">
      <div className="flex items-center gap-2 mb-4">
        <Shield className="w-4 h-4 text-primary" />
        <h3 className="text-sm font-semibold">Agent Staking</h3>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-border/50 text-muted-foreground">
              <th className="text-left py-2 px-2 font-medium">Agent</th>
              <th className="text-right py-2 px-2 font-medium">Staked MNT</th>
              <th className="text-right py-2 px-2 font-medium">Rewards</th>
              <th className="text-right py-2 px-2 font-medium">Score</th>
              <th className="text-right py-2 px-2 font-medium">Slashes</th>
              <th className="text-right py-2 px-2 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {agents.map((agent) => (
              <motion.tr
                key={agent.id}
                className="border-b border-border/30"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <td className="py-2.5 px-2 font-medium text-foreground">{agent.name}</td>
                <td className="py-2.5 px-2 text-right mono">
                  {agent.stakedMnt > 0 ? (
                    <span className="text-primary">{agent.stakedMnt} MNT</span>
                  ) : (
                    <span className="text-muted-foreground">—</span>
                  )}
                </td>
                <td className="py-2.5 px-2 text-right mono">
                  {agent.rewardsEarned > 0 ? (
                    <span className="text-primary">{agent.rewardsEarned.toFixed(4)} MNT</span>
                  ) : (
                    <span className="text-muted-foreground">0.0000</span>
                  )}
                </td>
                <td className="py-2.5 px-2 text-right">
                  <span className={cn(
                    "mono font-semibold",
                    agent.performanceScore >= 85 ? "text-primary" :
                    agent.performanceScore >= 70 ? "text-mantle-amber" :
                    "text-destructive"
                  )}>
                    {agent.performanceScore}
                  </span>
                </td>
                <td className="py-2.5 px-2 text-right">
                  {agent.slashes > 0 ? (
                    <div className="flex items-center justify-end gap-1">
                      <AlertTriangle className="w-3 h-3 text-destructive" />
                      <span className="text-destructive font-semibold">{agent.slashes}</span>
                    </div>
                  ) : (
                    <span className="text-muted-foreground">0</span>
                  )}
                </td>
                <td className="py-2.5 px-2 text-right">
                  <span className={cn(
                    "text-[10px] px-2 py-0.5 rounded-full font-medium",
                    agent.stakedMnt > 0
                      ? "bg-primary/10 text-primary"
                      : "bg-secondary text-muted-foreground"
                  )}>
                    {agent.stakedMnt > 0 ? "Staked" : "Unstaked"}
                  </span>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
