import { motion } from "framer-motion";
import { TrendingUp, CheckCircle2 } from "lucide-react";
import { YieldPosition } from "@/data/mockData";

interface Props {
  positions: YieldPosition[];
}

export function YieldMonitor({ positions }: Props) {
  return (
    <div className="glass-card p-5">
      <div className="flex items-center gap-2 mb-4">
        <TrendingUp className="w-4 h-4 text-primary" />
        <h3 className="text-sm font-semibold">Yield Monitor</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr className="text-muted-foreground border-b border-border/50">
              <th className="text-left py-2 font-medium">Protocol</th>
              <th className="text-right py-2 font-medium">Allocation</th>
              <th className="text-right py-2 font-medium">APY</th>
              <th className="text-right py-2 font-medium">Profit</th>
              <th className="text-right py-2 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {positions.map((pos, i) => (
              <motion.tr
                key={pos.protocol}
                className="border-b border-border/30"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.1 }}
              >
                <td className="py-2.5 font-medium">{pos.protocol}</td>
                <td className="text-right py-2.5 mono">{pos.allocation.toLocaleString()} mUSD</td>
                <td className="text-right py-2.5 mono text-primary">{pos.apy}%</td>
                <td className="text-right py-2.5 mono">{pos.profit > 0 ? `+${pos.profit}` : "—"}</td>
                <td className="text-right py-2.5">
                  {pos.zkFinalized ? (
                    <span className="inline-flex items-center gap-1 status-active">
                      <CheckCircle2 className="w-3 h-3" />
                      zk Finalized
                    </span>
                  ) : (
                    <span className="status-idle">{pos.status}</span>
                  )}
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
