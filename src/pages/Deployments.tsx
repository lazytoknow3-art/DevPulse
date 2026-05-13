import React from 'react';
import { 
  Rocket, 
  CheckCircle2, 
  XCircle, 
  RotateCcw, 
  GitBranch, 
  Terminal,
  ExternalLink,
  Search,
  Filter,
  Calendar
} from 'lucide-react';
import { cn } from '../lib/utils';
import { mockDeployments, mockUsers } from '../services/mockData';
import { DeploymentStatus } from '../types';

export default function Deployments() {
  const getStatusInfo = (status: DeploymentStatus) => {
    switch (status) {
      case 'SUCCESS': return { color: 'text-emerald-500', bg: 'bg-emerald-500/10', icon: CheckCircle2 };
      case 'FAILED': return { color: 'text-red-500', bg: 'bg-red-500/10', icon: XCircle };
      case 'ROLLED_BACK': return { color: 'text-amber-500', bg: 'bg-amber-500/10', icon: RotateCcw };
      default: return { color: 'text-zinc-500', bg: 'bg-zinc-500/10', icon: Rocket };
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Deployments</h1>
          <p className="text-zinc-500 mt-1">Monitor service deployments across environments.</p>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 bg-zinc-800 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-zinc-700 transition-colors border border-zinc-700">
            <Calendar className="w-4 h-4" />
            History
          </button>
          <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/20 active:scale-95">
            <Rocket className="w-4 h-4" />
            New Deployment
          </button>
        </div>
      </div>

      <div className="bg-[#0A0A0B] border border-zinc-800 rounded-xl p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-4">
            <h2 className="text-lg font-bold text-white">Recent Activity</h2>
            <div className="flex bg-zinc-900 border border-zinc-800 p-0.5 rounded-lg">
              <button className="px-3 py-1 text-xs font-medium rounded-md bg-zinc-800 text-white shadow-sm">All</button>
              <button className="px-3 py-1 text-xs font-medium rounded-md text-zinc-500 hover:text-zinc-300">Production</button>
              <button className="px-3 py-1 text-xs font-medium rounded-md text-zinc-500 hover:text-zinc-300">Staging</button>
            </div>
          </div>
          <div className="flex gap-2">
            <div className="relative group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 group-focus-within:text-blue-500 transition-colors" />
              <input 
                type="text" 
                placeholder="Search services..." 
                className="bg-zinc-900 border border-zinc-800 rounded-md py-1.5 pl-9 pr-4 text-xs text-zinc-200 outline-none focus:border-zinc-700 transition-all w-48"
              />
            </div>
          </div>
        </div>

        <div className="space-y-4">
          {mockDeployments.map((deployment) => {
            const statusInfo = getStatusInfo(deployment.status);
            const user = mockUsers.find(u => u.id === deployment.deployedBy);

            return (
              <div key={deployment.id} className="group flex items-start gap-4 p-4 border border-zinc-800 hover:border-zinc-700 rounded-xl transition-all bg-zinc-900/30 hover:bg-zinc-900/50">
                <div className={cn("mt-1 p-2.5 rounded-lg", statusInfo.bg, statusInfo.color)}>
                  <statusInfo.icon className="w-5 h-5" />
                </div>
                
                <div className="flex-1 grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="col-span-1 md:col-span-1">
                    <h4 className="text-sm font-bold text-white">{deployment.serviceName}</h4>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs font-mono text-zinc-500">{deployment.id}</span>
                      <span className="text-[10px] bg-zinc-800 text-zinc-400 px-1.5 py-0.5 rounded font-medium">v{deployment.version}</span>
                    </div>
                  </div>

                  <div className="flex flex-col justify-center">
                    <span className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest mb-1">Environment</span>
                    <div className="flex items-center gap-1.5">
                      <div className={cn("w-1.5 h-1.5 rounded-full", deployment.environment === 'PRODUCTION' ? 'bg-blue-500' : 'bg-amber-500')}></div>
                      <span className="text-xs font-medium text-zinc-300">{deployment.environment}</span>
                    </div>
                  </div>

                  <div className="flex flex-col justify-center">
                    <span className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest mb-1">Triggered By</span>
                    <div className="flex items-center gap-2">
                       <img src={user?.avatar} className="w-5 h-5 rounded-full" alt="User" />
                       <span className="text-xs text-zinc-400">{user?.name}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-end gap-3 text-right">
                    <div className="hidden lg:block group-hover:opacity-100 opacity-0 transition-opacity">
                       <button className="flex items-center gap-1 text-[11px] font-medium text-zinc-500 hover:text-white transition-colors">
                         <Terminal className="w-3 h-3" /> Logs
                       </button>
                    </div>
                    <div>
                      <p className="text-xs text-zinc-500 font-medium whitespace-nowrap">2 hours ago</p>
                      <button className="text-[11px] font-bold text-blue-500 hover:underline uppercase tracking-wider flex items-center gap-1 mt-1 ml-auto">
                        Details <ExternalLink className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <button className="w-full mt-6 py-2.5 bg-zinc-900 border border-zinc-800 text-zinc-400 text-sm font-medium rounded-lg hover:bg-zinc-800 transition-colors">
          Load more activity
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-[#0A0A0B] border border-zinc-800 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-blue-500/10 text-blue-500 rounded-lg">
              <GitBranch className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-white">Main Branch</h3>
          </div>
          <p className="text-xs text-zinc-500 leading-relaxed mb-4">
            Recent merge requests successfully validated and ready for the next release cycle.
          </p>
          <div className="flex items-center gap-2 text-xs font-medium text-emerald-500 bg-emerald-500/10 w-fit px-2 py-1 rounded">
             <CheckCircle2 className="w-3 h-3" /> All checks passed
          </div>
        </div>

        <div className="bg-[#0A0A0B] border border-zinc-800 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-amber-500/10 text-amber-500 rounded-lg">
              <RotateCcw className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-white">Last Rollback</h3>
          </div>
          <p className="text-xs text-zinc-500 leading-relaxed mb-4">
            Service 'Payment Gateway' was rolled back to v1.8.9 after detecting increased latency.
          </p>
          <span className="text-xs text-zinc-400 font-medium">May 11, 21:30 UTC</span>
        </div>

        <div className="bg-[#0A0A0B] border border-zinc-800 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-zinc-800 text-zinc-400 rounded-lg">
              <Terminal className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-white">Build Pipelines</h3>
          </div>
          <div className="space-y-3">
             <div className="flex items-center justify-between text-xs">
                <span className="text-zinc-500">Active Builds</span>
                <span className="text-white font-bold">3</span>
             </div>
             <div className="w-full bg-zinc-800 h-1.5 rounded-full overflow-hidden">
                <div className="bg-blue-600 h-full w-[65%]"></div>
             </div>
             <div className="flex items-center justify-between text-xs">
                <span className="text-zinc-500">Success Rate</span>
                <span className="text-emerald-500 font-bold">98.2%</span>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
