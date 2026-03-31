import { motion } from "framer-motion";
import { Landmark } from "lucide-react";
import { GovernanceTreasury as GovType } from "@/data/mockData";

interface Props {
  governance: GovType;
}

export function GovernanceTreasuryPanel({ governance }: Props) {
  return (
    <div className="glass-card p-5">
      <div className="flex items-center gap-2 mb-4">
        <Landmark className="w-4 h-4 text-mantle-cyan" />
        <h3 className="text-sm font-semibold">Governance Treasury</h3>
      </div>

      <div className="space-y-3">
        <div className="flex justify-between items-baseline">
          <span className="text-xs text-muted-foreground">Balance</span>
          <motion.span
            key={governance.balance}
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            className="text-lg font-bold mono text-mantle-cyan"
          >
            {governance.balance.toFixed(4)} MNT
          </motion.span>
        </div>

        <div className="flex justify-between items-baseline">
          <span className="text-xs text-muted-foreground">USD Value</span>
          <span className="text-sm mono text-muted-foreground">${governance.usdValue.toFixed(2)}</span>
        </div>

        <div className="flex justify-between items-baseline">
          <span className="text-xs text-muted-foreground">Allocations</span>
          <span className="text-sm mono font-semibold text-foreground">{governance.allocations}</span>
        </div>
      </div>
    </div>
  );
}
