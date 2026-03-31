import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Bot,
  Shield,
  Coins,
  TrendingUp,
  PieChart,
  Receipt,
  Settings,
  Fuel,
  Lock,
  Gift,
  Landmark,
} from "lucide-react";

const NAV_ITEMS = [
  { icon: LayoutDashboard, label: "Dashboard", id: "dashboard" },
  { icon: Lock, label: "Staking", id: "staking" },
  { icon: Bot, label: "Agents", id: "agents" },
  { icon: Shield, label: "zk Finality Monitor", id: "zk-monitor" },
  { icon: Coins, label: "Capital Deployment", id: "capital" },
  { icon: TrendingUp, label: "Yield Monitor", id: "yield" },
  { icon: PieChart, label: "Profit Distribution", id: "profit" },
  { icon: Receipt, label: "x402 Payment Ledger", id: "x402" },
  { icon: Gift, label: "MNT Rewards", id: "mnt-rewards" },
  { icon: Landmark, label: "Governance", id: "governance" },
  { icon: Settings, label: "Settings", id: "settings" },
];

interface SidebarProps {
  activeSection: string;
  onNavigate: (id: string) => void;
}

export function DashboardSidebar({ activeSection, onNavigate }: SidebarProps) {
  return (
    <aside className="w-56 border-r border-border/50 bg-sidebar flex flex-col shrink-0">
      <div className="p-4 border-b border-border/50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
            <Bot className="w-4 h-4 text-primary" />
          </div>
          <div>
            <div className="text-sm font-semibold text-foreground">AgentFlow</div>
            <div className="text-[10px] mono text-muted-foreground">v1.0 · Mantle L2</div>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-2 space-y-0.5">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={cn(
              "w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all duration-200",
              activeSection === item.id
                ? "bg-primary/10 text-primary font-medium"
                : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
            )}
          >
            <item.icon className="w-4 h-4 shrink-0" />
            <span className="truncate">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-3 border-t border-border/50">
        <div className="glass-card p-3 text-center">
          <div className="text-[10px] text-muted-foreground mono uppercase tracking-wider">Network</div>
          <div className="text-xs font-semibold text-primary mt-0.5">Mantle Mainnet</div>
          <div className="text-[10px] text-muted-foreground mono mt-0.5">Block #68,421,337</div>
        </div>
      </div>
    </aside>
  );
}
