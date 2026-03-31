import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { TrendingUp } from "lucide-react";
import { RewardCycle } from "@/data/mockData";

interface Props {
  rewardCycles: RewardCycle[];
}

export function MntRewardHistory({ rewardCycles }: Props) {
  const data = rewardCycles.map((c) => ({
    name: `Cycle ${c.cycle}`,
    mnt: c.mntDistributed,
  }));

  return (
    <div className="glass-card p-5">
      <div className="flex items-center gap-2 mb-4">
        <TrendingUp className="w-4 h-4 text-primary" />
        <h3 className="text-sm font-semibold">MNT Reward History</h3>
      </div>

      {data.length === 0 ? (
        <p className="text-xs text-muted-foreground">No reward cycles yet</p>
      ) : (
        <div className="h-48">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 5, right: 5, bottom: 5, left: 5 }}>
              <XAxis dataKey="name" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 10 }} axisLine={false} tickLine={false} width={50} tickFormatter={(v) => `${v} MNT`} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                  fontSize: "11px",
                }}
                formatter={(value: number) => [`${value.toFixed(4)} MNT`, "Distributed"]}
              />
              <Bar dataKey="mnt" radius={[4, 4, 0, 0]}>
                {data.map((_, i) => (
                  <Cell key={i} fill={`hsl(var(--primary))`} opacity={0.6 + (i / data.length) * 0.4} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
