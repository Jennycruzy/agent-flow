import { motion } from "framer-motion";
import { Progress } from "@/components/ui/progress";
import { Timer } from "lucide-react";

interface Props {
  progress: number;
  visible: boolean;
}

export function SafetyDelay({ progress, visible }: Props) {
  if (!visible) return null;

  return (
    <motion.div
      className="glass-card p-4"
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
    >
      <div className="flex items-center gap-2 mb-2">
        <Timer className="w-4 h-4 text-mantle-amber" />
        <h3 className="text-xs font-semibold">24h Safety Delay</h3>
        <span className="ml-auto text-xs mono text-mantle-amber">{progress}%</span>
      </div>
      <Progress value={progress} className="h-1.5 bg-secondary [&>div]:bg-mantle-amber" />
      <p className="text-[10px] text-muted-foreground mt-1.5">Simulated countdown • Real: 24 hours</p>
    </motion.div>
  );
}
