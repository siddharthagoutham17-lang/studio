
export type Severity = 'Low' | 'Medium' | 'High' | 'Critical';
export type IncidentStatus = 'Open' | 'In Progress' | 'Resolved' | 'Closed';
export type LogStatus = 'Success' | 'Failed' | 'Unauthorized';

export interface SecurityLog {
  id: string;
  username: string;
  eventType: string;
  ipAddress: string;
  status: LogStatus;
  timestamp: string;
}

export interface Incident {
  id: string;
  title: string;
  description: string;
  severity: Severity;
  status: IncidentStatus;
  date: string;
  assignedTo?: string;
}

export interface AuditTrail {
  id: string;
  username: string;
  action: string;
  timestamp: string;
}

export interface SuspiciousPattern {
  id: string;
  pattern: string;
  severity: Severity;
  detectedAt: string;
}
