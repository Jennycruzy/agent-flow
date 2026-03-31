import { motion, AnimatePresence } from "framer-motion";
import { Inbox, ArrowRight, Shield, CheckCircle2 } from "lucide-react";
import { DEMO_DEPOSIT } from "@/data/mockData";

interface Props {
  depositStatus: "none" | "pending" | "zk-proving" | "finalized";
}

export function DepositPanel({ depositStatus }: Props) {
  if (depositStatus === "none") {
    return (
      <div className="glass-card p-5">
        <div className="flex items-center gap-2 mb-3">
          <Inbox className="w-4 h-4 text-muted-foreground" />
          <h3 className="text-sm font-semibold">Deposit Detection</h3>
        </div>
        <div className="flex items-center justify-center h-24 text-muted-foreground text-sm">
          Monitoring wallet for deposits...
        </div>
      </div>
    );
  }

  return (
    <motion.div
      className="glass-card-glow p-5"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
    >
      <div className="flex items-center gap-2 mb-4">
        <Inbox className="w-4 h-4 text-primary" />
        <h3 className="text-sm font-semibold">Deposit Detected</h3>
        <div className="ml-auto">
          {depositStatus === "pending" && <span className="status-pending">Pending</span>}
          {depositStatus === "zk-proving" && (
            <motion.span
              className="status-pending"
              animate={{ opacity: [1, 0.5, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              ZK Proving...
            </motion.span>
          )}
          {depositStatus === "finalized" && <span className="status-active">ZK Finalized</span>}
        </div>
      </div>

      <div className="space-y-2.5">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Amount</span>
          <span className="font-semibold mono text-primary">{DEMO_DEPOSIT.amount.toLocaleString()} {DEMO_DEPOSIT.token}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Tx Hash</span>
          <span className="mono text-xs text-muted-foreground">{DEMO_DEPOSIT.txHash}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Block</span>
          <span className="mono text-xs">#{DEMO_DEPOSIT.blockNumber.toLocaleString()}</span>
        </div>

        <AnimatePresence>
          {depositStatus === "finalized" && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="flex items-center gap-2 pt-2 border-t border-border/50"
            >
              <CheckCircle2 className="w-4 h-4 text-primary" />
              <span className="text-xs text-primary font-medium">SP1 Proof verified on L1</span>
              <ArrowRight className="w-3 h-3 text-muted-foreground ml-auto" />
              <Shield className="w-3 h-3 text-mantle-cyan" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
