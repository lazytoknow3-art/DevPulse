import { Incident, Deployment, User, DashboardStats } from '../types';

export const mockUsers: User[] = [
  { id: '1', name: 'Alex Rivera', email: 'alex@devpulse.com', role: 'ADMIN', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex' },
  { id: '2', name: 'Sarah Chen', email: 'sarah@devpulse.com', role: 'DEVELOPER', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah' },
  { id: '3', name: 'Michael Ross', email: 'michael@devpulse.com', role: 'TESTER', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael' },
  { id: '4', name: 'Elena Gilbert', email: 'elena@devpulse.com', role: 'SUPPORT', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Elena' },
];

export const mockIncidents: Incident[] = [
  {
    id: 'INC-001',
    title: 'API Gateway Timeout',
    description: 'The primary API gateway is experiencing 504 timeouts on the /v1/auth endpoint.',
    severity: 'CRITICAL',
    status: 'OPEN',
    assignedTo: '2',
    reportedBy: '4',
    createdAt: '2024-05-12T10:00:00Z',
    updatedAt: '2024-05-12T10:00:00Z',
  },
  {
    id: 'INC-002',
    title: 'Database Connection Pool Exhausted',
    description: 'PostgreSQL connection pool is reaching its limit occasionally.',
    severity: 'MEDIUM',
    status: 'IN_PROGRESS',
    assignedTo: '2',
    reportedBy: '1',
    createdAt: '2024-05-11T15:30:00Z',
    updatedAt: '2024-05-12T09:00:00Z',
  },
  {
    id: 'INC-003',
    title: 'UI Component Library Version Mismatch',
    description: 'Some icons are not rendering correctly after the last update.',
    severity: 'LOW',
    status: 'RESOLVED',
    assignedTo: '3',
    reportedBy: '2',
    createdAt: '2024-05-10T08:15:00Z',
    updatedAt: '2024-05-11T14:20:00Z',
  },
  {
    id: 'INC-004',
    title: 'High Latency in European Region',
    description: 'Traffic from EU-West-1 is seeing +500ms latency on all static assets.',
    severity: 'MEDIUM',
    status: 'OPEN',
    assignedTo: '1',
    reportedBy: '4',
    createdAt: '2024-05-12T04:45:00Z',
    updatedAt: '2024-05-12T04:45:00Z',
  },
];

export const mockDeployments: Deployment[] = [
  {
    id: 'DEP-101',
    serviceName: 'Auth Service',
    version: '2.4.1',
    status: 'SUCCESS',
    deployedAt: '2024-05-12T08:00:00Z',
    environment: 'PRODUCTION',
    deployedBy: '1',
  },
  {
    id: 'DEP-102',
    serviceName: 'Payment Gateway',
    version: '1.9.0',
    status: 'FAILED',
    deployedAt: '2024-05-11T20:00:00Z',
    environment: 'PRODUCTION',
    deployedBy: '2',
  },
  {
    id: 'DEP-103',
    serviceName: 'Web Dashboard',
    version: '3.0.0-beta',
    status: 'SUCCESS',
    deployedAt: '2024-05-11T12:00:00Z',
    environment: 'STAGING',
    deployedBy: '3',
  },
  {
    id: 'DEP-104',
    serviceName: 'Payment Gateway',
    version: '1.8.9',
    status: 'ROLLED_BACK',
    deployedAt: '2024-05-11T21:30:00Z',
    environment: 'PRODUCTION',
    deployedBy: '1',
  },
];

export const mockStats: DashboardStats = {
  totalIncidents: 45,
  openIncidents: 12,
  criticalIncidents: 3,
  deploymentSuccessRate: 94,
  incidentTrends: [
    { date: 'May 06', count: 4 },
    { date: 'May 07', count: 7 },
    { date: 'May 08', count: 5 },
    { date: 'May 09', count: 9 },
    { date: 'May 10', count: 6 },
    { date: 'May 11', count: 8 },
    { date: 'May 12', count: 12 },
  ],
  severityDistribution: [
    { name: 'Low', value: 20 },
    { name: 'Medium', value: 18 },
    { name: 'Critical', value: 7 },
  ],
  deploymentTrends: [
    { date: 'Mon', success: 12, failed: 1 },
    { date: 'Tue', success: 15, failed: 0 },
    { date: 'Wed', success: 10, failed: 2 },
    { date: 'Thu', success: 18, failed: 1 },
    { date: 'Fri', success: 14, failed: 3 },
    { date: 'Sat', success: 5, failed: 0 },
    { date: 'Sun', success: 8, failed: 1 },
  ],
};
