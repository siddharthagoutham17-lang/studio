
"use client";

import { useState, useEffect } from "react";
import { mockAuditTrail } from "@/lib/store";
import { History, ShieldCheck, UserCheck, Activity, Search } from "lucide-react";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export default function AuditPage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold font-headline flex items-center gap-3">
          <History className="text-accent" /> Immutable Audit Trail
        </h2>
        <p className="text-muted-foreground">Historical ledger of all administrative actions and system security events.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-card p-6 rounded-xl border border-white/5 space-y-2">
          <UserCheck className="w-6 h-6 text-accent mb-2" />
          <h3 className="text-xl font-bold font-headline">Admin Accountability</h3>
          <p className="text-sm text-muted-foreground">Tracks every modification to incidents and logs.</p>
        </div>
        <div className="bg-card p-6 rounded-xl border border-white/5 space-y-2">
          <ShieldCheck className="w-6 h-6 text-emerald-500 mb-2" />
          <h3 className="text-xl font-bold font-headline">Compliance Ready</h3>
          <p className="text-sm text-muted-foreground">Adheres to standard SOC2 and ISO chain-of-custody rules.</p>
        </div>
        <div className="bg-card p-6 rounded-xl border border-white/5 space-y-2">
          <Activity className="w-6 h-6 text-amber-500 mb-2" />
          <h3 className="text-xl font-bold font-headline">Real-time Capture</h3>
          <p className="text-sm text-muted-foreground">Events are streamed to the audit log instantly upon occurrence.</p>
        </div>
      </div>

      <div className="bg-card p-4 rounded-xl border border-white/5">
        <div className="relative mb-6">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input 
            placeholder="Search audit ledger..." 
            className="pl-10 bg-background/50 border-white/10"
          />
        </div>

        <div className="border border-white/5 rounded-xl overflow-hidden">
          <Table>
            <TableHeader className="bg-secondary/50">
              <TableRow>
                <TableHead className="w-[150px]">Audit ID</TableHead>
                <TableHead>Principal User</TableHead>
                <TableHead>Action Description</TableHead>
                <TableHead className="text-right">Event Horizon</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockAuditTrail.map((audit) => (
                <TableRow key={audit.id} className="hover:bg-secondary/20 border-white/5 group">
                  <TableCell className="font-mono text-xs text-muted-foreground">{audit.id}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                       <Badge variant="secondary" className="bg-primary/30 text-accent border-accent/20">
                        {audit.username}
                       </Badge>
                    </div>
                  </TableCell>
                  <TableCell className="font-medium text-foreground/90">
                    {audit.action}
                  </TableCell>
                  <TableCell className="text-right text-xs text-muted-foreground font-mono">
                    {mounted ? new Date(audit.timestamp).toLocaleString() : '---'}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}
