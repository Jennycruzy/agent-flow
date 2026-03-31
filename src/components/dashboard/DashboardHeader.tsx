import { motion } from "framer-motion";
import { Shield, Wifi, Wallet, Activity } from "lucide-react";

interface HeaderProps {
  isRunning: boolean;
  step: string;
}

export function DashboardHeader({ isRunning, step }: HeaderProps) {
  return (
    <header className="h-14 border-b border-border/50 flex items-center justify-between px-6 bg-card/40 backdrop-blur-md">
      <div className="flex items-center gap-4">
        <h1 className="text-lg font-bold tracking-tight">
          <span className="text-primary neon-text">Autonomous Agent Economy</span>
          <span className="text-muted-foreground font-normal ml-1.5">on Mantle</span>
        </h1>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 glass-card px-3 py-1.5">
          <Wifi className="w-3.5 h-3.5 text-primary" />
          <span className="text-xs font-medium mono">Mantle</span>
        </div>

        <div className="flex items-center gap-2 glass-card px-3 py-1.5">
          <Shield className="w-3.5 h-3.5 text-mantle-cyan" />
          <span className="text-xs mono">zk Finality</span>
          <div className="glow-dot-cyan" />
        </div>

        <div className="flex items-center gap-2 glass-card px-3 py-1.5">
          <Wallet className="w-3.5 h-3.5 text-muted-foreground" />
          <span className="text-xs mono text-muted-foreground">0x1234...5678</span>
        </div>

        <div className="flex items-center gap-2 glass-card px-3 py-1.5">
          <Activity className="w-3.5 h-3.5 text-primary" />
          <span className="text-xs font-medium mono">
            {isRunning ? (
              <motion.span
                className="text-primary"
                animate={{ opacity: [1, 0.5, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                RUNNING
              </motion.span>
            ) : step === "complete" ? (
              <span className="text-primary">COMPLETE</span>
            ) : (
              <span className="text-muted-foreground">STANDBY</span>
            )}
          </span>
        </div>
      </div>
    </header>
  );
}
