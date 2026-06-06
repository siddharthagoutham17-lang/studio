
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  ShieldAlert, 
  Terminal, 
  History, 
  BrainCircuit, 
  LogOut,
  ShieldCheck
} from "lucide-react";
import { cn } from "@/lib/utils";

const menuItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
  { icon: Terminal, label: "Security Logs", href: "/logs" },
  { icon: ShieldAlert, label: "Incidents", href: "/incidents" },
  { icon: BrainCircuit, label: "AI Analysis", href: "/analysis" },
  { icon: History, label: "Audit Trail", href: "/audit" },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 border-r bg-card flex flex-col h-screen fixed left-0 top-0 z-20">
      <div className="p-6 flex items-center gap-2">
        <div className="p-2 bg-primary rounded-lg">
          <ShieldCheck className="w-6 h-6 text-accent" />
        </div>
        <h1 className="text-xl font-headline font-bold text-foreground">Sentry<span className="text-accent">Pulse</span></h1>
      </div>
      
      <nav className="flex-1 px-4 py-4 space-y-1">
        {menuItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex items-center gap-3 px-3 py-2.5 rounded-md transition-all duration-200 group",
              pathname === item.href 
                ? "bg-primary text-primary-foreground" 
                : "text-muted-foreground hover:bg-secondary hover:text-foreground"
            )}
          >
            <item.icon className={cn("w-5 h-5", pathname === item.href ? "text-accent" : "text-muted-foreground group-hover:text-accent")} />
            <span className="font-medium">{item.label}</span>
          </Link>
        ))}
      </nav>

      <div className="p-4 border-t border-border/50">
        <div className="flex items-center gap-3 p-2 bg-secondary/50 rounded-lg mb-4">
          <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center border border-accent/20">
            <span className="text-sm font-bold text-accent">AD</span>
          </div>
          <div className="flex-1 overflow-hidden">
            <p className="text-sm font-medium truncate">admin_root</p>
            <p className="text-xs text-muted-foreground truncate">Security Lead</p>
          </div>
        </div>
        <button className="flex items-center gap-3 w-full px-3 py-2 rounded-md text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-all">
          <LogOut className="w-5 h-5" />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </aside>
  );
}
