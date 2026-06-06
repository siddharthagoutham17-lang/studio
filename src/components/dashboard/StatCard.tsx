
import { Card, CardContent } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  label: string;
  value: string | number;
  icon: LucideIcon;
  trend?: string;
  trendUp?: boolean;
  color?: "primary" | "accent" | "destructive" | "warning" | "success";
}

export function StatCard({ label, value, icon: Icon, trend, trendUp, color = "primary" }: StatCardProps) {
  const colorMap = {
    primary: "text-primary border-primary/20 bg-primary/5",
    accent: "text-accent border-accent/20 bg-accent/5",
    destructive: "text-destructive border-destructive/20 bg-destructive/5",
    warning: "text-amber-500 border-amber-500/20 bg-amber-500/5",
    success: "text-emerald-500 border-emerald-500/20 bg-emerald-500/5",
  };

  return (
    <Card className="security-glass overflow-hidden group hover:border-accent/40 transition-all duration-300">
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground mb-1">{label}</p>
            <h3 className="text-3xl font-bold font-headline">{value}</h3>
            {trend && (
              <p className={cn(
                "text-xs mt-2 font-medium flex items-center gap-1",
                trendUp ? "text-emerald-500" : "text-destructive"
              )}>
                {trendUp ? "↑" : "↓"} {trend}
              </p>
            )}
          </div>
          <div className={cn("p-3 rounded-xl border", colorMap[color])}>
            <Icon className="w-6 h-6" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
