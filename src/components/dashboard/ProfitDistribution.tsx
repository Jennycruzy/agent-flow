import { motion } from "framer-motion";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { PieChart as PieIcon } from "lucide-react";

interface Props {
  profitShares: { name: string; share: number; amount: number }[];
  totalProfit: number;
}

const COLORS = [
  "hsl(270, 60%, 55%)",
  "hsl(180, 70%, 45%)",
  "hsl(38, 92%, 50%)",
  "hsl(145, 60%, 35%)",
  "hsl(145, 80%, 42%)",
];

export function ProfitDistribution({ profitShares, totalProfit }: Props) {
  return (
    <div className="glass-card p-5">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <PieIcon className="w-4 h-4 text-primary" />
          <h3 className="text-sm font-semibold">Profit Distribution</h3>
        </div>
        {totalProfit > 0 && (
          <span className="text-xs mono text-primary font-semibold">
            Total: {totalProfit.toFixed(2)} mUSD
          </span>
        )}
      </div>
      <div className="h-40">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={profitShares} layout="vertical">
            <XAxis type="number" hide />
            <YAxis
              dataKey="name"
              type="category"
              width={100}
              tick={{ fontSize: 11, fill: "hsl(150, 10%, 55%)" }}
            />
            <Tooltip
              contentStyle={{
                background: "hsl(220, 18%, 10%)",
                border: "1px solid hsl(220, 15%, 18%)",
                borderRadius: "8px",
                fontSize: "12px",
              }}
              formatter={(value: number) => [`${value} mUSD`, "Amount"]}
            />
            <Bar dataKey="amount" radius={[0, 4, 4, 0]} barSize={16}>
              {profitShares.map((_, i) => (
                <Cell key={i} fill={COLORS[i]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="flex flex-wrap gap-2 mt-3">
        {profitShares.map((s, i) => (
          <div key={s.name} className="flex items-center gap-1.5 text-[10px]">
            <div className="w-2.5 h-2.5 rounded-sm" style={{ background: COLORS[i] }} />
            <span className="text-muted-foreground">{s.name}</span>
            <span className="mono font-semibold">{s.share}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}
