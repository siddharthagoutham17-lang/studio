
"use client";

import { StatCard } from "@/components/dashboard/StatCard";
import { 
  ShieldAlert, 
  FileText, 
  Activity, 
  AlertTriangle,
  ArrowRight
} from "lucide-react";
import { 
  Card, 
  CardHeader, 
  CardTitle, 
  CardContent, 
  CardDescription 
} from "@/components/ui/card";
import { 
  PieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer, 
  Tooltip as ChartTooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid
} from "recharts";
import { mockLogs, mockIncidents } from "@/lib/store";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { useState, useEffect } from "react";

const severityData = [
  { name: 'Critical', value: mockIncidents.filter(i => i.severity === 'Critical').length, color: '#ef4444' },
  { name: 'High', value: mockIncidents.filter(i => i.severity === 'High').length, color: '#f59e0b' },
  { name: 'Medium', value: mockIncidents.filter(i => i.severity === 'Medium').length, color: '#3b82f6' },
  { name: 'Low', value: mockIncidents.filter(i => i.severity === 'Low').length, color: '#10b981' },
];

const activityData = [
  { day: 'Mon', attempts: 45, success: 120 },
  { day: 'Tue', attempts: 52, success: 115 },
  { day: 'Wed', attempts: 89, success: 140 },
  { day: 'Thu', attempts: 34, success: 98 },
  { day: 'Fri', attempts: 120, success: 160 },
  { day: 'Sat', attempts: 21, success: 85 },
  { day: 'Sun', attempts: 15, success: 70 },
];

export default function DashboardPage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold font-headline">Security Command Center</h2>
          <p className="text-muted-foreground">Welcome back, system monitoring is active.</p>
        </div>
        <Badge variant="outline" className="border-accent/40 text-accent flex gap-2 py-1.5 px-3">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
          </span>
          System Online
        </Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          label="Total Incidents" 
          value={mockIncidents.length} 
          icon={ShieldAlert} 
          trend="12% vs last month"
          trendUp={true}
          color="accent"
        />
        <StatCard 
          label="Active Logs" 
          value={mockLogs.length} 
          icon={FileText} 
          color="primary"
        />
        <StatCard 
          label="Critical Threats" 
          value={mockIncidents.filter(i => i.severity === 'Critical').length} 
          icon={AlertTriangle} 
          color="destructive"
        />
        <StatCard 
          label="Open Cases" 
          value={mockIncidents.filter(i => i.status === 'Open').length} 
          icon={Activity} 
          color="warning"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 security-glass border-white/5">
          <CardHeader>
            <CardTitle>Security Activity Trend</CardTitle>
            <CardDescription>Authentication success vs failed attempts (Last 7 Days)</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={activityData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="day" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <ChartTooltip 
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #334155' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Bar dataKey="attempts" name="Failed Attempts" fill="#ef4444" radius={[4, 4, 0, 0]} />
                <Bar dataKey="success" name="Successful Logins" fill="#06B6D4" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="security-glass border-white/5">
          <CardHeader>
            <CardTitle>Incident Distribution</CardTitle>
            <CardDescription>By Severity Level</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={severityData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {severityData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <ChartTooltip 
                   contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #334155' }}
                   itemStyle={{ color: '#fff' }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-wrap justify-center gap-4 mt-4">
              {severityData.map((s) => (
                <div key={s.name} className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: s.color }} />
                  <span className="text-xs text-muted-foreground">{s.name}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="security-glass border-white/5">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Recent Critical Incidents</CardTitle>
            <Link href="/incidents" className="text-sm text-accent hover:underline flex items-center gap-1">
              View all <ArrowRight className="w-4 h-4" />
            </Link>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockIncidents.slice(0, 3).map((incident) => (
                <div key={incident.id} className="flex items-center justify-between p-3 rounded-lg bg-secondary/30 border border-white/5 hover:bg-secondary/50 transition-colors">
                  <div className="flex gap-4 items-center">
                    <div className={cn(
                      "w-2 h-10 rounded-full",
                      incident.severity === 'Critical' ? "bg-destructive" : "bg-amber-500"
                    )} />
                    <div>
                      <h4 className="font-medium text-sm">{incident.title}</h4>
                      <p className="text-xs text-muted-foreground">{incident.id} • {incident.date}</p>
                    </div>
                  </div>
                  <Badge variant="outline" className={cn(
                    "capitalize",
                    incident.status === 'Open' ? "text-destructive border-destructive" : "text-amber-500 border-amber-500"
                  )}>
                    {incident.status}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="security-glass border-white/5">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Recent Activity Audit</CardTitle>
            <Link href="/audit" className="text-sm text-accent hover:underline flex items-center gap-1">
              Full audit <ArrowRight className="w-4 h-4" />
            </Link>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockLogs.slice(0, 5).map((log) => (
                <div key={log.id} className="flex items-center gap-4 text-sm">
                  <div className="w-2 h-2 rounded-full bg-accent" />
                  <span className="font-mono text-xs text-muted-foreground">
                    {mounted ? new Date(log.timestamp).toLocaleTimeString() : '--:--:--'}
                  </span>
                  <span className="flex-1 font-medium">{log.eventType}</span>
                  <Badge variant="secondary" className="font-mono text-[10px]">{log.ipAddress}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
