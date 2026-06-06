
"use client";

import { useState, useEffect } from "react";
import { mockLogs } from "@/lib/store";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Search, 
  Filter, 
  Download, 
  Terminal,
  ShieldCheck,
  ShieldAlert,
  ShieldX
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function LogsPage() {
  const [search, setSearch] = useState("");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);
  
  const filteredLogs = mockLogs.filter(log => 
    log.username.toLowerCase().includes(search.toLowerCase()) ||
    log.eventType.toLowerCase().includes(search.toLowerCase()) ||
    log.ipAddress.includes(search)
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold font-headline flex items-center gap-3">
            <Terminal className="text-accent" /> Security Logs
          </h2>
          <p className="text-muted-foreground">Live ingestion feed and historical event database.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="flex gap-2">
            <Download className="w-4 h-4" /> Export CSV
          </Button>
          <Button className="bg-primary hover:bg-primary/90">
            <Terminal className="w-4 h-4 mr-2" /> Log Analyzer
          </Button>
        </div>
      </div>

      <div className="flex gap-4 items-center bg-card p-4 rounded-xl border border-white/5">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input 
            placeholder="Search by user, IP, or event type..." 
            className="pl-10 bg-background/50 border-white/10"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <Button variant="outline" size="icon">
          <Filter className="w-4 h-4" />
        </Button>
      </div>

      <div className="border border-white/5 rounded-xl overflow-hidden bg-card/30">
        <Table>
          <TableHeader className="bg-secondary/50">
            <TableRow>
              <TableHead className="w-[150px]">Log ID</TableHead>
              <TableHead>Event Type</TableHead>
              <TableHead>User</TableHead>
              <TableHead>IP Address</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Timestamp</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredLogs.map((log) => (
              <TableRow key={log.id} className="hover:bg-secondary/20 border-white/5 group">
                <TableCell className="font-mono text-xs text-muted-foreground">{log.id}</TableCell>
                <TableCell className="font-medium">{log.eventType}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-[10px] font-bold">
                      {log.username.charAt(0).toUpperCase()}
                    </div>
                    {log.username}
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant="outline" className="font-mono border-white/10 group-hover:border-accent/40 group-hover:text-accent transition-colors">
                    {log.ipAddress}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    {log.status === 'Success' && <ShieldCheck className="w-4 h-4 text-emerald-500" />}
                    {log.status === 'Failed' && <ShieldAlert className="w-4 h-4 text-amber-500" />}
                    {log.status === 'Unauthorized' && <ShieldX className="w-4 h-4 text-destructive" />}
                    <span className={cn(
                      "text-xs font-semibold",
                      log.status === 'Success' ? "text-emerald-500" :
                      log.status === 'Failed' ? "text-amber-500" : "text-destructive"
                    )}>
                      {log.status}
                    </span>
                  </div>
                </TableCell>
                <TableCell className="text-right text-xs text-muted-foreground font-mono">
                  {mounted ? new Date(log.timestamp).toLocaleString() : '---'}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
