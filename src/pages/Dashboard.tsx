import React from 'react';
import StatCard from '../components/StatCard';
import { 
  AlertCircle, 
  CheckCircle2, 
  Activity, 
  Rocket, 
  ChevronRight,
  Plus,
  Shield,
  Users as UsersIcon,
  Search,
  Bug,
  Layout,
  Terminal,
  LineChart
} from 'lucide-react';
import { cn } from '../lib/utils';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  Legend
} from 'recharts';
import { mockStats, mockIncidents, mockDeployments } from '../services/mockData';
import { useAuth } from '../context/AuthContext';
import { useUsers } from '../context/UserContext';
import { Link } from 'react-router-dom';

const COLORS = ['#3b82f6', '#f59e0b', '#ef4444']; // blue, yellow, red

export default function Dashboard() {
  const { user } = useAuth();
  const { users } = useUsers();

  const renderAdminDashboard = () => (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Admin Control Center</h1>
          <p className="text-zinc-500 mt-1">Platform management and organizational oversight.</p>
        </div>
        <div className="flex gap-3">
          <Link to="/admin/users" className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/20">
            <Shield className="w-4 h-4" />
            Manage Users
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Infrastructure" value="12 Nodes" icon={Activity} />
        <StatCard title="Platform Users" value={users.length} icon={UsersIcon} color="blue" />
        <StatCard title="Critical Incidents" value={mockStats.criticalIncidents} icon={AlertCircle} color="red" />
        <StatCard title="System Uptime" value="99.98%" icon={CheckCircle2} color="green" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-surface border border-border rounded-xl p-6">
          <h2 className="text-lg font-bold text-foreground mb-6">User Activity Analytics</h2>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={mockStats.incidentTrends}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" vertical={false} />
                <XAxis dataKey="date" stroke="#6b7280" fontSize={10} axisLine={false} tickLine={false} />
                <YAxis stroke="#6b7280" fontSize={10} axisLine={false} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '8px' }}
                  itemStyle={{ color: 'var(--text-main)', fontSize: '12px' }}
                />
                <Area type="monotone" dataKey="count" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-surface border border-border rounded-xl p-6">
          <h2 className="text-lg font-bold text-foreground mb-6">Access Requests</h2>
          <div className="space-y-4">
            {[
              { user: 'Selin G.', role: 'Developer', time: '5m' },
              { user: 'Klaus M.', role: 'Tester', time: '12m' },
              { user: 'Dante A.', role: 'Support', time: '1h' },
            ].map((req, i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-background/50 border border-border rounded-xl group hover:border-zinc-700">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-blue-600/10 flex items-center justify-center text-blue-500 font-bold text-xs">
                    {req.user[0]}
                   </div>
                  <div>
                    <p className="text-sm font-bold text-foreground leading-none">{req.user}</p>
                    <p className="text-[10px] text-zinc-500 mt-1">{req.role}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button className="p-1 px-2 text-[9px] font-bold bg-blue-600 text-white rounded">Approve</button>
                  <button className="p-1 px-2 text-[9px] font-bold bg-surface text-muted rounded border border-border">Deny</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderDeveloperDashboard = () => (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground tracking-tight">Developer Dashboard</h1>
          <p className="text-zinc-500 mt-1">Code velocity and deployment status.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/20">
            <Plus className="w-4 h-4" />
            New Service
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-surface border border-border p-6 rounded-xl flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-1">Active Branches</p>
            <p className="text-3xl font-bold text-foreground">12</p>
          </div>
          <Terminal className="w-8 h-8 text-blue-500" />
        </div>
        <div className="bg-surface border border-border p-6 rounded-xl flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-1">PRs Pending</p>
            <p className="text-3xl font-bold text-foreground">4</p>
          </div>
          <Layout className="w-8 h-8 text-emerald-500" />
        </div>
        <div className="bg-surface border border-border p-6 rounded-xl flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-1">Build Success</p>
            <p className="text-3xl font-bold text-foreground">98%</p>
          </div>
          <Rocket className="w-8 h-8 text-purple-500" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-surface border border-border rounded-xl p-6">
          <h2 className="text-lg font-bold text-foreground mb-6">Recent PRs</h2>
          <div className="space-y-4">
            {[
              { id: 'PR-120', title: 'Update Auth API to v2', author: 'You', status: 'In Review' },
              { id: 'PR-119', title: 'Fix CSS Grid on Mobile', author: 'Sarah C.', status: 'Approved' },
              { id: 'PR-118', title: 'Add Stripe Integration', author: 'Michael R.', status: 'Merged' },
            ].map((pr) => (
              <div key={pr.id} className="p-4 border border-border rounded-xl flex items-center justify-between hover:bg-surface/50 transition-colors">
                <div>
                  <h4 className="text-sm font-bold text-foreground">{pr.title}</h4>
                  <p className="text-xs text-zinc-500 mt-1">#{pr.id} by {pr.author}</p>
                </div>
                <span className={cn(
                  "text-[9px] font-bold px-2 py-1 rounded uppercase",
                  pr.status === 'Merged' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-blue-500/10 text-blue-500'
                )}>
                  {pr.status}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-surface border border-border rounded-xl p-6">
          <h2 className="text-lg font-bold text-foreground mb-6">CI/CD Pipeline</h2>
          <div className="space-y-4">
            {mockDeployments.slice(0, 4).map(deploy => (
              <div key={deploy.id} className="flex items-center justify-between p-3 border-b border-border last:border-0">
                <div className="flex items-center gap-3">
                  <div className={cn("p-1.5 rounded-lg", deploy.status === 'SUCCESS' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-red-500/10 text-red-500')}>
                    <Rocket className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-foreground">{deploy.serviceName}</p>
                    <p className="text-[10px] text-zinc-500">v{deploy.version} • {deploy.environment}</p>
                  </div>
                </div>
                <span className="text-[10px] text-zinc-500">{deploy.status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderTesterDashboard = () => (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground tracking-tight">QA Command Center</h1>
          <p className="text-zinc-500 mt-1">Test coverage and bug reports.</p>
        </div>
        <button className="flex items-center gap-2 bg-amber-600 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-amber-700 transition-all shadow-lg shadow-amber-500/20">
          <Bug className="w-4 h-4" />
          Log Bug
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Tests Passed" value="842" icon={CheckCircle2} color="green" />
        <StatCard title="Open Bugs" value="14" icon={Bug} color="red" />
        <StatCard title="Coverage" value="92%" icon={Activity} color="blue" />
        <StatCard title="Last Run" value="5m ago" icon={LineChart} color="purple" />
      </div>

      <div className="bg-surface border border-border rounded-xl overflow-hidden">
        <div className="p-6 border-b border-border">
          <h2 className="text-lg font-bold text-foreground">Critical Bugs</h2>
        </div>
        <div className="divide-y divide-border">
          {[
            { id: 'BUG-001', title: 'Login fails on Safari Mobile', priority: 'High', service: 'Auth' },
            { id: 'BUG-002', title: 'Payment button unresponsive', priority: 'Critical', service: 'Finance' },
            { id: 'BUG-003', title: 'Missing localization in Settings', priority: 'Low', service: 'Core' },
          ].map((bug) => (
            <div key={bug.id} className="p-4 flex items-center justify-between hover:bg-surface/50">
              <div className="flex items-center gap-4">
                <div className={cn("p-2 rounded-lg", bug.priority === 'Critical' ? 'bg-red-500/10 text-red-500' : 'bg-amber-500/10 text-amber-500')}>
                  <Bug className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-foreground">{bug.title}</h4>
                  <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">{bug.id} • {bug.service}</p>
                </div>
              </div>
              <button className="text-xs font-bold text-blue-500 hover:underline">Inspect</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderSupportDashboard = () => (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground tracking-tight">Support Operations</h1>
          <p className="text-zinc-500 mt-1">Operational health and performance metrics.</p>
        </div>
        <button 
          onClick={() => navigate('/incidents/new')}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/20"
        >
          <Plus className="w-4 h-4" />
          Report Incident
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Incidents" value={mockStats.totalIncidents} icon={Activity} />
        <StatCard title="Open Incidents" value={mockStats.openIncidents} icon={AlertCircle} color="yellow" />
        <StatCard title="Critical Alerts" value={mockStats.criticalIncidents} icon={AlertCircle} color="red" />
        <StatCard title="Deployment Success" value={`${mockStats.deploymentSuccessRate}%`} icon={Rocket} color="green" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-surface border border-border rounded-xl p-6">
            <h2 className="text-lg font-bold text-foreground mb-6">Service Health</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { name: 'API Gateway', status: 'Healthy', uptime: '99.99%', load: '24%' },
                { name: 'Auth Service', status: 'Healthy', uptime: '100%', load: '12%' },
                { name: 'Payment Engine', status: 'Degraded', uptime: '98.5%', load: '89%' },
                { name: 'User Database', status: 'Healthy', uptime: '99.95%', load: '45%' },
              ].map((service) => (
                <div key={service.name} className="p-4 bg-background/50 border border-border rounded-xl hover:border-zinc-700 transition-all group">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-sm font-bold text-foreground group-hover:text-blue-500 transition-colors">{service.name}</h3>
                    <span className={cn(
                      "text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider",
                      service.status === 'Healthy' ? "bg-emerald-500/10 text-emerald-500" : "bg-amber-500/10 text-amber-500"
                    )}>
                      {service.status}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-zinc-500 border-t border-border pt-3">
                    <span>Uptime: <span className="text-foreground/60">{service.uptime}</span></span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-surface border border-border rounded-xl p-6">
          <h2 className="text-lg font-bold text-foreground mb-6">System Feed</h2>
          <div className="space-y-6">
             {[
              { time: '10:45 AM', event: 'New incident reported: API Gateway Timeout', icon: AlertCircle, color: 'text-red-500' },
              { time: '09:30 AM', event: 'Auth Service v2.4.1 deployed to Production', icon: Rocket, color: 'text-emerald-500' },
              { time: '08:15 AM', event: 'Scheduled database maintenance completed', icon: CheckCircle2, color: 'text-blue-500' },
            ].map((feed, i) => (
              <div key={i} className="flex gap-4">
                <div className={cn("bg-surface p-1 border border-border rounded-full", feed.color)}>
                  <feed.icon className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-sm text-foreground font-medium">{feed.event}</p>
                  <p className="text-[10px] text-zinc-500 mt-1 uppercase tracking-wider font-bold">{feed.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  switch (user?.role) {
    case 'ADMIN':
      return renderAdminDashboard();
    case 'DEVELOPER':
      return renderDeveloperDashboard();
    case 'TESTER':
      return renderTesterDashboard();
    case 'SUPPORT':
      return renderSupportDashboard();
    default:
      return renderSupportDashboard();
  }
}
