import React from 'react';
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
  Legend,
  TooltipProps
} from 'recharts';
import { Activity, TrendingUp, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { mockStats } from '../services/mockData';
import StatCard from '../components/StatCard';

const COLORS = ['#3b82f6', '#f59e0b', '#ef4444'];

export default function OverallAnalysis() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white tracking-tight">Overall Analysis</h1>
        <p className="text-zinc-500 mt-1">Deep dive into operational trends and incident distribution.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="MTTR (Mean Time to Resolve)" 
          value="1.8h" 
          icon={CheckCircle2}
          color="green"
          trend={{ value: '15%', isUp: false }}
        />
        <StatCard 
          title="Incident Growth" 
          value="+12%" 
          icon={TrendingUp}
          color="red"
          trend={{ value: '8%', isUp: true }}
        />
        <StatCard 
          title="System Availability" 
          value="99.98%" 
          icon={Activity}
          color="blue"
        />
        <StatCard 
          title="False Alarm Rate" 
          value="2.4%" 
          icon={AlertTriangle}
          color="yellow"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-[#0A0A0B] border border-zinc-800 rounded-xl p-6">
          <h2 className="text-lg font-bold text-white mb-6">Incident Volume (7D)</h2>
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={mockStats.incidentTrends}>
                <defs>
                  <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#27272a" />
                <XAxis dataKey="date" stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#71717a" fontSize={12} tickLine={false} axisLine={false}/>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#09090b', borderColor: '#27272a', borderRadius: '8px' }}
                  itemStyle={{ color: '#3b82f6' }}
                />
                <Area type="monotone" dataKey="count" stroke="#3b82f6" fillOpacity={1} fill="url(#colorCount)" strokeWidth={2}/>
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-[#0A0A0B] border border-zinc-800 rounded-xl p-6">
          <h2 className="text-lg font-bold text-white mb-6">Deployment Stats</h2>
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={mockStats.deploymentTrends}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#27272a" />
                <XAxis dataKey="date" stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#71717a" fontSize={12} tickLine={false} axisLine={false}/>
                <Tooltip contentStyle={{ backgroundColor: '#09090b', borderColor: '#27272a', borderRadius: '8px' }} />
                <Legend verticalAlign="top" height={36}/>
                <Bar dataKey="success" fill="#10b981" radius={[4, 4, 0, 0]} />
                <Bar dataKey="failed" fill="#ef4444" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-[#0A0A0B] border border-zinc-800 rounded-xl p-6 flex flex-col items-center">
          <h2 className="text-lg font-bold text-white mb-6 w-full">Severity Distribution</h2>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={mockStats.severityDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {mockStats.severityDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#09090b', borderColor: '#27272a', borderRadius: '8px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="w-full space-y-2 mt-4 text-sm">
            {mockStats.severityDistribution.map((item, i) => (
              <div key={item.name} className="flex justify-between items-center bg-zinc-900/50 p-2 rounded-lg">
                <span className="text-zinc-400">{item.name}</span>
                <span className="text-white font-bold">{item.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2 bg-[#0A0A0B] border border-zinc-800 rounded-xl p-6">
          <h2 className="text-lg font-bold text-white mb-6">Regional Latency Analytics</h2>
          <div className="space-y-6">
            {[
              { region: 'US East (N. Virginia)', latency: '42ms', status: 'Optimal', color: 'emerald' },
              { region: 'Europe (Frankfurt)', latency: '118ms', status: 'Degraded', color: 'amber' },
              { region: 'Asia Pacific (Tokyo)', latency: '190ms', status: 'Critical', color: 'red' },
              { region: 'South America (São Paulo)', latency: '85ms', status: 'Optimal', color: 'emerald' },
            ].map((reg) => (
              <div key={reg.region} className="flex items-center justify-between group">
                <div className="space-y-1">
                  <p className="text-sm font-semibold text-white group-hover:text-blue-400 transition-colors">{reg.region}</p>
                  <p className="text-xs text-zinc-500">Global traffic routing active</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-white">{reg.latency}</p>
                  <span className={`text-[10px] font-bold uppercase tracking-widest text-${reg.color}-500`}>
                    {reg.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
