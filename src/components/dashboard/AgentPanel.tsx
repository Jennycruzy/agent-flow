import { motion } from "framer-motion";
import { Bot, Zap, TrendingUp, Search } from "lucide-react";
import { AgentData } from "@/data/mockData";
import { cn } from "@/lib/utils";

const ICONS: Record<string, any> = {
  orchestrator: Zap,
  analysis: Search,
  trading: TrendingUp,
  yield: Bot,
};

interface Props {
  agents: AgentData[];
}

export function AgentPanel({ agents }: Props) {
  return (
    <div className="glass-card p-5">
      <div className="flex items-center gap-2 mb-4">
        <Bot className="w-4 h-4 text-primary" />
        <h3 className="text-sm font-semibold">Agent Hiring Panel</h3>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {agents.map((agent) => {
          const Icon = ICONS[agent.role] || Bot;
          return (
            <motion.div
              key={agent.id}
              className={cn(
                "glass-card p-3 transition-all",
                agent.status === "active" && "neon-border"
              )}
              animate={agent.status === "active" ? { borderColor: ["hsl(145,80%,42%,0.3)", "hsl(145,80%,42%,0.6)", "hsl(145,80%,42%,0.3)"] } : {}}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Icon className="w-3.5 h-3.5 text-primary" />
                  <span className="text-xs font-semibold">{agent.name}</span>
                </div>
                <span
                  className={cn(
                    agent.status === "active" ? "status-active" : agent.status === "completed" ? "status-active" : "status-idle"
                  )}
                >
                  {agent.status}
                </span>
              </div>
              <div className="space-y-1 text-[11px]">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Task</span>
                  <span className="text-foreground truncate ml-2">{agent.task}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Earnings</span>
                  <span className="mono text-primary">{agent.earnings > 0 ? `${agent.earnings} mUSD` : "—"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Last</span>
                  <span className="text-foreground truncate ml-2">{agent.lastAction}</span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
