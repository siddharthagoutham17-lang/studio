
import { SecurityLog, Incident, AuditTrail } from './types';

export const mockLogs: SecurityLog[] = [
  { id: 'LOG-001', username: 'admin', eventType: 'Login Success', ipAddress: '192.168.1.10', status: 'Success', timestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString() },
  { id: 'LOG-002', username: 'jsmith', eventType: 'File Access', ipAddress: '10.0.0.45', status: 'Success', timestamp: new Date(Date.now() - 1000 * 60 * 15).toISOString() },
  { id: 'LOG-003', username: 'unknown', eventType: 'Login Attempt', ipAddress: '45.12.33.190', status: 'Failed', timestamp: new Date(Date.now() - 1000 * 60 * 45).toISOString() },
  { id: 'LOG-004', username: 'unknown', eventType: 'Login Attempt', ipAddress: '45.12.33.190', status: 'Failed', timestamp: new Date(Date.now() - 1000 * 60 * 46).toISOString() },
  { id: 'LOG-005', username: 'unknown', eventType: 'SSH Connection', ipAddress: '45.12.33.190', status: 'Unauthorized', timestamp: new Date(Date.now() - 1000 * 60 * 47).toISOString() },
  { id: 'LOG-006', username: 'db_service', eventType: 'Query Executed', ipAddress: '127.0.0.1', status: 'Success', timestamp: new Date(Date.now() - 1000 * 60 * 120).toISOString() },
];

export const mockIncidents: Incident[] = [
  { id: 'INC-2024-001', title: 'Brute Force Attempt Detected', description: 'Multiple failed login attempts from IP 45.12.33.190 targeting admin account.', severity: 'High', status: 'Open', date: '2024-03-20' },
  { id: 'INC-2024-002', title: 'Unauthorized SQL Injection Probe', description: 'Detected pattern matching SQLi on the main customer portal.', severity: 'Critical', status: 'In Progress', date: '2024-03-21' },
  { id: 'INC-2024-003', title: 'Suspicious Large Data Transfer', description: 'User jsmith transferred 4.5GB of data to an external S3 bucket.', severity: 'Medium', status: 'Resolved', date: '2024-03-19' },
  { id: 'INC-2024-004', title: 'Routine Password Rotation', description: 'Monthly security policy enforcement for internal services.', severity: 'Low', status: 'Closed', date: '2024-03-15' },
];

export const mockAuditTrail: AuditTrail[] = [
  { id: 'AUD-001', username: 'admin', action: 'User Login', timestamp: '2024-03-21T08:00:00Z' },
  { id: 'AUD-002', username: 'admin', action: 'Created Incident INC-2024-002', timestamp: '2024-03-21T09:30:00Z' },
  { id: 'AUD-003', username: 'admin', action: 'Modified Incident INC-2024-001 status to Open', timestamp: '2024-03-21T10:15:00Z' },
];
