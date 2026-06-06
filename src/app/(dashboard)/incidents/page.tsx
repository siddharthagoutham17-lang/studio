
"use client";

import { useState, useMemo, useEffect } from "react";
import { useCollection, useFirestore } from "@/firebase";
import { collection, addDoc, query, orderBy, updateDoc, doc } from "firebase/firestore";
import { errorEmitter } from "@/firebase/error-emitter";
import { FirestorePermissionError } from "@/firebase/errors";
import { 
  Card, 
  CardHeader, 
  CardTitle, 
  CardContent, 
  CardDescription,
  CardFooter
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Plus, 
  Search, 
  ShieldAlert, 
  Clock, 
  CheckCircle2, 
  CircleDot,
  MoreVertical,
  Activity,
  ShieldCheck,
  Loader2,
  User,
  Database
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

export default function IncidentsPage() {
  const db = useFirestore();
  const [filter, setFilter] = useState<string>("all");
  const [search, setSearch] = useState("");
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [isStatusOpen, setIsStatusOpen] = useState(false);
  const [selectedIncident, setSelectedIncident] = useState<any>(null);
  const [pendingStatus, setPendingStatus] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Firestore Data
  const incidentsQuery = useMemo(() => {
    if (!db) return null;
    return query(collection(db, "incidents"), orderBy("date", "desc"));
  }, [db]);

  const { data: incidents, loading } = useCollection(incidentsQuery);

  const filteredIncidents = useMemo(() => {
    if (!incidents) return [];
    return incidents.filter(inc => {
      const title = inc.title || "";
      const matchesSearch = title.toLowerCase().includes(search.toLowerCase()) || (inc.id && inc.id.includes(search));
      const matchesFilter = filter === "all" || inc.status?.toLowerCase() === filter.toLowerCase();
      return matchesSearch && matchesFilter;
    });
  }, [incidents, search, filter]);

  const handleSeedData = async () => {
    if (!db) return;
    setIsSubmitting(true);
    
    const sampleIncidents = [
      {
        title: "Brute Force Attempt Detected",
        description: "Multiple failed login attempts from IP 45.12.33.190 targeting admin account.",
        severity: "High",
        status: "Open",
        date: new Date().toISOString().split('T')[0],
        assignedTo: "admin_root"
      },
      {
        title: "Unauthorized SQL Injection Probe",
        description: "Detected pattern matching SQLi on the main customer portal.",
        severity: "Critical",
        status: "In Progress",
        date: new Date().toISOString().split('T')[0],
        assignedTo: "Security Lead"
      },
      {
        title: "Suspicious Large Data Transfer",
        description: "User jsmith transferred 4.5GB of data to an external S3 bucket.",
        severity: "Medium",
        status: "Resolved",
        date: new Date().toISOString().split('T')[0],
        assignedTo: "jsmith"
      },
      {
        title: "Routine Password Rotation",
        description: "Monthly security policy enforcement for internal services.",
        severity: "Low",
        status: "Closed",
        date: new Date().toISOString().split('T')[0],
        assignedTo: "System"
      }
    ];

    try {
      for (const incident of sampleIncidents) {
        addDoc(collection(db, "incidents"), incident);
      }
    } catch (e) {
      console.error("Failed to seed data", e);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCreateIncident = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!db) return;

    setIsSubmitting(true);
    const formData = new FormData(e.currentTarget);
    const newIncident = {
      title: formData.get("title") as string,
      description: formData.get("description") as string,
      severity: formData.get("severity") as string,
      status: "Open",
      date: new Date().toISOString().split('T')[0],
      assignedTo: "Unassigned"
    };

    addDoc(collection(db, "incidents"), newIncident)
      .then(() => {
        setIsCreateOpen(false);
      })
      .catch(async () => {
        const permissionError = new FirestorePermissionError({
          path: "incidents",
          operation: "create",
          requestResourceData: newIncident,
        });
        errorEmitter.emit("permission-error", permissionError);
      })
      .finally(() => {
        setIsSubmitting(false);
      });
  };

  const handleUpdateStatusSubmit = async () => {
    if (!db || !selectedIncident || !pendingStatus) return;
    setIsSubmitting(true);

    const docRef = doc(db, "incidents", selectedIncident.id);
    updateDoc(docRef, { status: pendingStatus })
      .then(() => {
        setIsStatusOpen(false);
        setIsDetailsOpen(false);
        setSelectedIncident(null);
        setPendingStatus("");
      })
      .catch(async () => {
        const permissionError = new FirestorePermissionError({
          path: `incidents/${selectedIncident.id}`,
          operation: "update",
          requestResourceData: { status: pendingStatus },
        });
        errorEmitter.emit("permission-error", permissionError);
      })
      .finally(() => {
        setIsSubmitting(false);
      });
  };

  const openDetails = (incident: any) => {
    setSelectedIncident(incident);
    setIsDetailsOpen(true);
  };

  const openStatusUpdate = (incident: any) => {
    setSelectedIncident(incident);
    setPendingStatus(incident.status);
    setIsStatusOpen(true);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold font-headline flex items-center gap-3">
            <ShieldAlert className="text-accent" /> Incident Response CRM
          </h2>
          <p className="text-muted-foreground">Manage the full lifecycle of security events and resolutions.</p>
        </div>

        <div className="flex gap-2">
          {!loading && filteredIncidents.length === 0 && (
            <Button variant="outline" onClick={handleSeedData} disabled={isSubmitting} className="border-accent/20 text-accent hover:bg-accent/10">
              <Database className="w-4 h-4 mr-2" /> Seed Sample Data
            </Button>
          )}
          
          <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
            <DialogTrigger asChild>
              <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
                <Plus className="w-4 h-4 mr-2" /> New Incident
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px] security-glass border-white/10">
              <form onSubmit={handleCreateIncident}>
                <DialogHeader>
                  <DialogTitle>Report Security Incident</DialogTitle>
                  <DialogDescription>
                    Enter the details of the security event. This will be logged in the immutable ledger.
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid gap-2">
                    <Label htmlFor="title">Incident Title</Label>
                    <Input id="title" name="title" placeholder="e.g., Unauthorized Login Attempt" required className="bg-background/50" />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="severity">Severity Level</Label>
                    <Select name="severity" defaultValue="Medium">
                      <SelectTrigger className="bg-background/50">
                        <SelectValue placeholder="Select severity" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Low">Low</SelectItem>
                        <SelectItem value="Medium">Medium</SelectItem>
                        <SelectItem value="High">High</SelectItem>
                        <SelectItem value="Critical">Critical</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="description">Detailed Description</Label>
                    <Textarea id="description" name="description" placeholder="Provide context and evidence for the threat..." required className="bg-background/50 min-h-[100px]" />
                  </div>
                </div>
                <DialogFooter>
                  <Button type="button" variant="ghost" onClick={() => setIsCreateOpen(false)} disabled={isSubmitting}>
                    Cancel
                  </Button>
                  <Button type="submit" className="bg-accent text-accent-foreground hover:bg-accent/90" disabled={isSubmitting}>
                    {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Plus className="w-4 h-4 mr-2" />}
                    Log Incident
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="flex gap-4 items-center bg-card p-4 rounded-xl border border-white/5">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input 
            placeholder="Search incident ID or title..." 
            className="pl-10 bg-background/50 border-white/10"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex bg-secondary/50 p-1 rounded-lg border border-white/5">
          {['All', 'Open', 'In Progress', 'Resolved'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f.toLowerCase())}
              className={cn(
                "px-3 py-1.5 text-xs font-medium rounded-md transition-all",
                filter === f.toLowerCase() ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:text-foreground"
              )}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {loading && (
        <div className="flex flex-col items-center justify-center h-[300px]">
          <Loader2 className="w-8 h-8 animate-spin text-accent mb-2" />
          <p className="text-muted-foreground animate-pulse">Retrieving incident data...</p>
        </div>
      )}

      {!loading && filteredIncidents.length === 0 && (
        <div className="flex flex-col items-center justify-center h-[300px] border border-dashed rounded-xl border-white/10 text-muted-foreground">
          <ShieldCheck className="w-12 h-12 mb-4 opacity-10" />
          <p>No incidents matching your criteria.</p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredIncidents.map((incident: any) => (
          <Card key={incident.id} className="security-glass border-white/5 group hover:border-accent/30 transition-all duration-300">
            <CardHeader className="pb-2">
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-2 mb-2">
                  <Badge variant="outline" className={cn(
                    "text-[10px] font-mono",
                    incident.severity === 'Critical' ? "border-destructive text-destructive" :
                    incident.severity === 'High' ? "border-amber-500 text-amber-500" :
                    incident.severity === 'Medium' ? "border-blue-500 text-blue-500" : "border-emerald-500 text-emerald-500"
                  )}>
                    {incident.severity}
                  </Badge>
                  <span className="text-[10px] text-muted-foreground font-mono">{incident.id}</span>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground">
                      <MoreVertical className="w-4 h-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="bg-popover border-white/10">
                    <DropdownMenuItem onClick={() => openDetails(incident)}>View Details</DropdownMenuItem>
                    <DropdownMenuItem onClick={() => openStatusUpdate(incident)}>Update Status</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
              <CardTitle className="text-lg group-hover:text-accent transition-colors">{incident.title}</CardTitle>
              <CardDescription className="line-clamp-2 mt-1">{incident.description}</CardDescription>
            </CardHeader>
            <CardContent className="pb-4">
              <div className="flex items-center gap-4 text-xs text-muted-foreground border-t border-white/5 pt-4">
                <div className="flex items-center gap-1.5">
                  <Clock className="w-3 h-3" /> {incident.date}
                </div>
                <div className="flex items-center gap-1.5 capitalize">
                  {incident.status === 'Open' && <CircleDot className="w-3 h-3 text-destructive" />}
                  {incident.status === 'In Progress' && <Activity className="w-3 h-3 text-amber-500" />}
                  {incident.status === 'Resolved' && <CheckCircle2 className="w-3 h-3 text-emerald-500" />}
                  {incident.status === 'Closed' && <ShieldCheck className="w-3 h-3 text-muted-foreground" />}
                  {incident.status}
                </div>
              </div>
            </CardContent>
            <CardFooter className="bg-secondary/10 pt-4 flex gap-2">
              <Button size="sm" variant="outline" className="w-full text-xs border-white/10 hover:border-accent/40" onClick={() => openDetails(incident)}>Details</Button>
              <Button size="sm" variant="secondary" className="w-full text-xs" onClick={() => openStatusUpdate(incident)}>Update Status</Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      {/* Details Dialog */}
      <Dialog open={isDetailsOpen} onOpenChange={setIsDetailsOpen}>
        <DialogContent className="sm:max-w-[600px] security-glass border-white/10">
          {selectedIncident && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-2 mb-2">
                  <Badge variant="outline" className={cn(
                    "text-[10px] font-mono",
                    selectedIncident.severity === 'Critical' ? "border-destructive text-destructive" :
                    selectedIncident.severity === 'High' ? "border-amber-500 text-amber-500" :
                    selectedIncident.severity === 'Medium' ? "border-blue-500 text-blue-500" : "border-emerald-500 text-emerald-500"
                  )}>
                    {selectedIncident.severity}
                  </Badge>
                  <span className="text-xs text-muted-foreground font-mono">{selectedIncident.id}</span>
                </div>
                <DialogTitle className="text-2xl">{selectedIncident.title}</DialogTitle>
                <DialogDescription className="flex items-center gap-4 mt-2">
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {selectedIncident.date}</span>
                  <span className="flex items-center gap-1 capitalize">
                    {selectedIncident.status === 'Open' && <CircleDot className="w-3 h-3 text-destructive" />}
                    {selectedIncident.status === 'In Progress' && <Activity className="w-3 h-3 text-amber-500" />}
                    {selectedIncident.status === 'Resolved' && <CheckCircle2 className="w-3 h-3 text-emerald-500" />}
                    {selectedIncident.status}
                  </span>
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-6 py-4">
                <div className="space-y-2">
                  <Label className="text-muted-foreground">Description</Label>
                  <div className="p-4 bg-secondary/30 rounded-lg border border-white/5 text-sm leading-relaxed">
                    {selectedIncident.description}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-muted-foreground">Assigned Analyst</Label>
                    <div className="flex items-center gap-2 p-3 bg-secondary/30 rounded-lg border border-white/5">
                      <User className="w-4 h-4 text-accent" />
                      <span className="text-sm font-medium">{selectedIncident.assignedTo || 'Unassigned'}</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-muted-foreground">Log Reference</Label>
                    <div className="p-3 bg-secondary/30 rounded-lg border border-white/5 text-xs font-mono">
                      REF-{selectedIncident.id ? selectedIncident.id.split('-').pop() : 'N/A'}
                    </div>
                  </div>
                </div>
              </div>
              <DialogFooter className="gap-2">
                <Button variant="outline" onClick={() => setIsDetailsOpen(false)}>Close</Button>
                <Button className="bg-accent text-accent-foreground hover:bg-accent/90" onClick={() => openStatusUpdate(selectedIncident)}>Update Status</Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Status Update Dialog */}
      <Dialog open={isStatusOpen} onOpenChange={setIsStatusOpen}>
        <DialogContent className="sm:max-w-[400px] security-glass border-white/10">
          <DialogHeader>
            <DialogTitle>Update Incident Status</DialogTitle>
            <DialogDescription>
              Change the current state of incident {selectedIncident?.id}
            </DialogDescription>
          </DialogHeader>
          <div className="py-6 space-y-4">
            <Label>New Status</Label>
            <Select 
              value={pendingStatus} 
              onValueChange={setPendingStatus}
              disabled={isSubmitting}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Open">Open</SelectItem>
                <SelectItem value="In Progress">In Progress</SelectItem>
                <SelectItem value="Resolved">Resolved</SelectItem>
                <SelectItem value="Closed">Closed</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <DialogFooter className="gap-2">
            <Button variant="ghost" onClick={() => setIsStatusOpen(false)} disabled={isSubmitting}>Cancel</Button>
            <Button 
              className="bg-accent text-accent-foreground hover:bg-accent/90" 
              onClick={handleUpdateStatusSubmit}
              disabled={isSubmitting || !pendingStatus}
            >
              {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
              Update Status
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
