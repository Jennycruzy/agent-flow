import { motion } from "framer-motion";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { Coins } from "lucide-react";

interface Props {
  capitalDeployed: { wave1: number; wave2: number; reserve: number };
}

const COLORS = [
  "hsl(145, 80%, 42%)",
  "hsl(180, 70%, 45%)",
  "hsl(220, 15%, 30%)",
];

export function CapitalDeployment({ capitalDeployed }: Props) {
  const data = [
    { name: "Wave 1 (30%)", value: capitalDeployed.wave1 },
    { name: "Wave 2 (30%)", value: capitalDeployed.wave2 },
    { name: "Reserve (40%)", value: capitalDeployed.reserve },
  ];

  return (
    <div className="glass-card p-5">
      <div className="flex items-center gap-2 mb-4">
        <Coins className="w-4 h-4 text-primary" />
        <h3 className="text-sm font-semibold">Capital Deployment</h3>
      </div>
      <div className="flex items-center gap-4">
        <div className="w-36 h-36">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={35}
                outerRadius={60}
                paddingAngle={3}
                dataKey="value"
                strokeWidth={0}
              >
                {data.map((_, i) => (
                  <Cell key={i} fill={COLORS[i]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  background: "hsl(220, 18%, 10%)",
                  border: "1px solid hsl(220, 15%, 18%)",
                  borderRadius: "8px",
                  fontSize: "12px",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="space-y-2 flex-1">
          {data.map((d, i) => (
            <motion.div
              key={d.name}
              className="flex items-center gap-2"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="w-3 h-3 rounded-sm" style={{ background: COLORS[i] }} />
              <span className="text-xs text-muted-foreground flex-1">{d.name}</span>
              <span className="text-xs mono font-semibold">{d.value}%</span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
