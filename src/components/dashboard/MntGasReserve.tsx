import { motion } from "framer-motion";
import { Fuel, TrendingDown } from "lucide-react";
import { GasReserve } from "@/data/mockData";

interface Props {
  gasReserve: GasReserve;
}

export function MntGasReserve({ gasReserve }: Props) {
  const usedPct = gasReserve.balance > 0 ? (gasReserve.consumed / gasReserve.balance) * 100 : 0;

  return (
    <div className="glass-card p-5">
      <div className="flex items-center gap-2 mb-4">
        <Fuel className="w-4 h-4 text-mantle-amber" />
        <h3 className="text-sm font-semibold">MNT Gas Reserve</h3>
      </div>

      <div className="space-y-3">
        <div className="flex justify-between items-baseline">
          <span className="text-xs text-muted-foreground">Initial Reserve</span>
          <span className="text-lg font-bold mono text-foreground">{gasReserve.balance} MNT</span>
        </div>

        <div className="flex justify-between items-baseline">
          <span className="text-xs text-muted-foreground">Remaining</span>
          <span className="text-lg font-bold mono text-primary">{gasReserve.remaining.toFixed(2)} MNT</span>
        </div>

        <div className="flex justify-between items-baseline">
          <span className="text-xs text-muted-foreground">Gas Consumed</span>
          <div className="flex items-center gap-1.5">
            <TrendingDown className="w-3 h-3 text-mantle-amber" />
            <span className="text-sm font-semibold mono text-mantle-amber">{gasReserve.consumed.toFixed(4)} MNT</span>
          </div>
        </div>

        <div className="flex justify-between items-baseline">
          <span className="text-xs text-muted-foreground">USD Value</span>
          <span className="text-sm mono text-muted-foreground">${gasReserve.usdValue.toFixed(2)}</span>
        </div>

        {/* Usage bar */}
        <div className="mt-2">
          <div className="h-2 rounded-full bg-secondary overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-primary to-mantle-amber"
              initial={{ width: 0 }}
              animate={{ width: `${usedPct}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
          <div className="flex justify-between mt-1">
            <span className="text-[10px] mono text-muted-foreground">0 MNT</span>
            <span className="text-[10px] mono text-muted-foreground">{gasReserve.balance} MNT</span>
          </div>
        </div>
      </div>
    </div>
  );
}
