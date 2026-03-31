import { motion } from "framer-motion";
import { Shield, CheckCircle2, Loader2, Clock } from "lucide-react";
import { ZkCheckpoint } from "@/data/mockData";

interface Props {
  checkpoints: ZkCheckpoint[];
}

export function ZkFinalityMonitor({ checkpoints }: Props) {
  return (
    <div className="glass-card p-5">
      <div className="flex items-center gap-2 mb-4">
        <Shield className="w-4 h-4 text-mantle-cyan" />
        <h3 className="text-sm font-semibold">zk Finality Monitor</h3>
        {checkpoints.length > 0 && (
          <span className="ml-auto text-[10px] mono text-muted-foreground">
            {checkpoints.filter((c) => c.status === "finalized").length}/{checkpoints.length} finalized
          </span>
        )}
      </div>
      {checkpoints.length === 0 ? (
        <div className="flex items-center justify-center h-20 text-muted-foreground text-sm">
          No checkpoints yet
        </div>
      ) : (
        <div className="max-h-52 overflow-y-auto scrollbar-thin space-y-2">
          {checkpoints.map((cp, i) => (
            <motion.div
              key={cp.id}
              className="flex items-center gap-3 px-3 py-2 rounded-lg bg-secondary/40"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03 }}
            >
              {cp.status === "finalized" ? (
                <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
              ) : cp.status === "proving" ? (
                <Loader2 className="w-4 h-4 text-mantle-amber animate-spin shrink-0" />
              ) : (
                <Clock className="w-4 h-4 text-muted-foreground shrink-0" />
              )}
              <div className="flex-1 min-w-0">
                <div className="text-xs font-medium truncate">{cp.operation}</div>
                <div className="text-[10px] mono text-muted-foreground">{cp.proofId}</div>
              </div>
              <div className="text-right shrink-0">
                <div className="text-[10px] mono text-muted-foreground">{cp.timestamp}</div>
                {cp.latency !== "—" && (
                  <div className="text-[10px] mono text-primary">{cp.latency}</div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
