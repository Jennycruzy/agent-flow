import { motion } from "framer-motion";
import { CheckCircle2, Circle, Loader2 } from "lucide-react";
import { ZK_TIMELINE_STEPS } from "@/data/mockData";
import { cn } from "@/lib/utils";

interface Props {
  currentStep: number;
}

export function ZkTimeline({ currentStep }: Props) {
  return (
    <div className="glass-card p-5">
      <div className="flex items-center gap-2 mb-4">
        <div className="glow-dot-cyan" />
        <h3 className="text-sm font-semibold">zk Finality Timeline</h3>
      </div>
      <div className="space-y-1">
        {ZK_TIMELINE_STEPS.map((label, i) => {
          const done = i < currentStep;
          const active = i === currentStep;
          return (
            <div key={i} className="flex items-start gap-3">
              <div className="flex flex-col items-center">
                {done ? (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  >
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                  </motion.div>
                ) : active ? (
                  <motion.div animate={{ rotate: 360 }} transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}>
                    <Loader2 className="w-5 h-5 text-mantle-amber" />
                  </motion.div>
                ) : (
                  <Circle className="w-5 h-5 text-muted-foreground/40" />
                )}
                {i < ZK_TIMELINE_STEPS.length - 1 && (
                  <div
                    className={cn(
                      "w-0.5 h-5 mt-0.5",
                      done ? "bg-primary/60" : "bg-border"
                    )}
                  />
                )}
              </div>
              <span
                className={cn(
                  "text-sm pt-0.5",
                  done ? "text-foreground font-medium" : active ? "text-mantle-amber font-medium" : "text-muted-foreground"
                )}
              >
                {label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
