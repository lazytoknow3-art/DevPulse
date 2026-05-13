export type UserRole = 'ADMIN' | 'DEVELOPER' | 'TESTER' | 'SUPPORT';

export interface User {
  id: string;
  name: string;
  email: string;
  password?: string;
  role: UserRole;
  avatar?: string;
  bio?: string;
  location?: string;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
}

export interface Channel {
  id: string;
  name: string;
  type: 'PUBLIC' | 'PRIVATE';
  lastMessage?: string;
}

export type IncidentSeverity = 'LOW' | 'MEDIUM' | 'CRITICAL';
export type IncidentStatus = 'OPEN' | 'IN_PROGRESS' | 'RESOLVED';

export interface Incident {
  id: string;
  title: string;
  description: string;
  severity: IncidentSeverity;
  status: IncidentStatus;
  assignedTo: string; // User ID
  createdAt: string;
  updatedAt: string;
  reportedBy: string;
}

export type DeploymentStatus = 'SUCCESS' | 'FAILED' | 'ROLLED_BACK';

export interface Deployment {
  id: string;
  serviceName: string;
  version: string;
  status: DeploymentStatus;
  deployedAt: string;
  environment: 'PRODUCTION' | 'STAGING' | 'DEVELOPMENT';
  deployedBy: string; // User ID
}

export interface DashboardStats {
  totalIncidents: number;
  openIncidents: number;
  criticalIncidents: number;
  deploymentSuccessRate: number;
  incidentTrends: { date: string; count: number }[];
  severityDistribution: { name: string; value: number }[];
  deploymentTrends: { date: string; success: number; failed: number }[];
}
