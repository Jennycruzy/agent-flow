import { motion, AnimatePresence } from "framer-motion";
import { Lock } from "lucide-react";
import { StakeLogEntry } from "@/hooks/useDemoSimulation";

interface Props {
  logs: StakeLogEntry[];
}

export function StakeLockLog({ logs }: Props) {
  return (
    <div className="glass-card p-5">
      <div className="flex items-center gap-2 mb-3">
        <Lock className="w-4 h-4 text-mantle-cyan" />
        <h3 className="text-sm font-semibold">Stake Lock Log</h3>
      </div>
      <p className="text-[10px] text-muted-foreground mb-3 italic">Agent staking required before hiring</p>

      {logs.length === 0 ? (
        <p className="text-xs text-muted-foreground">No staking events yet</p>
      ) : (
        <div className="space-y-1.5 max-h-40 overflow-y-auto scrollbar-thin">
          <AnimatePresence>
            {logs.map((log, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center gap-2 text-xs mono bg-secondary/50 px-3 py-1.5 rounded"
              >
                <span className="text-muted-foreground">{log.timestamp}</span>
                <span className="text-foreground font-medium">{log.agent}</span>
                <span className="text-muted-foreground">staked</span>
                <span className="text-primary font-semibold">{log.amount} MNT</span>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
