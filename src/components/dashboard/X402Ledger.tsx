import { motion } from "framer-motion";
import { Receipt, Shield } from "lucide-react";
import { X402Payment } from "@/data/mockData";

interface Props {
  payments: X402Payment[];
}

export function X402Ledger({ payments }: Props) {
  return (
    <div className="glass-card p-5">
      <div className="flex items-center gap-2 mb-4">
        <Receipt className="w-4 h-4 text-primary" />
        <h3 className="text-sm font-semibold">x402 Payment Ledger</h3>
        {payments.length > 0 && (
          <span className="ml-auto text-[10px] mono text-muted-foreground">{payments.length} payments</span>
        )}
      </div>
      {payments.length === 0 ? (
        <div className="flex items-center justify-center h-20 text-muted-foreground text-sm">
          No payments yet
        </div>
      ) : (
        <div className="max-h-48 overflow-y-auto scrollbar-thin">
          <table className="w-full text-xs">
            <thead>
              <tr className="text-muted-foreground border-b border-border/50 sticky top-0 bg-card/90">
                <th className="text-left py-2 font-medium">Time</th>
                <th className="text-left py-2 font-medium">From</th>
                <th className="text-left py-2 font-medium">To</th>
                <th className="text-right py-2 font-medium">Amount</th>
                <th className="text-right py-2 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {payments.map((p, i) => (
                <motion.tr
                  key={p.id}
                  className="border-b border-border/30"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <td className="py-2 mono text-muted-foreground">{p.timestamp}</td>
                  <td className="py-2">{p.from}</td>
                  <td className="py-2">{p.to}</td>
                  <td className="text-right py-2 mono text-primary">{p.amount} mUSD</td>
                  <td className="text-right py-2">
                    <span className="inline-flex items-center gap-1 status-active">
                      <Shield className="w-3 h-3" />
                      {p.status}
                    </span>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
