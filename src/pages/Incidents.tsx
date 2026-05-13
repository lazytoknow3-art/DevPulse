import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  AlertCircle, 
  Search, 
  Filter, 
  Plus, 
  MoreVertical, 
  ExternalLink,
  MessageSquare,
  Clock,
  User as UserIcon,
  ChevronDown
} from 'lucide-react';
import { cn } from '../lib/utils';
import { useIncidents } from '../context/IncidentContext';
import { useUsers } from '../context/UserContext';
import { IncidentSeverity, IncidentStatus } from '../types';

export default function Incidents() {
  const navigate = useNavigate();
  const { incidents } = useIncidents();
  const { users } = useUsers();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredIncidents = incidents.filter(incident => 
    incident.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    incident.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getSeverityColor = (severity: IncidentSeverity) => {
    switch (severity) {
      case 'CRITICAL': return 'bg-red-500/10 text-red-500 border-red-500/20';
      case 'MEDIUM': return 'bg-amber-500/10 text-amber-500 border-amber-500/20';
      case 'LOW': return 'bg-blue-500/10 text-blue-500 border-blue-500/20';
      default: return 'bg-zinc-500/10 text-zinc-500 border-zinc-500/20';
    }
  };

  const getStatusColor = (status: IncidentStatus) => {
    switch (status) {
      case 'OPEN': return 'bg-red-500/10 text-red-400';
      case 'IN_PROGRESS': return 'bg-amber-500/10 text-amber-500';
      case 'RESOLVED': return 'bg-emerald-500/10 text-emerald-500';
      default: return 'bg-zinc-500/10 text-zinc-500';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Incidents</h1>
          <p className="text-zinc-500 mt-1">Track and manage active production issues.</p>
        </div>
        <button 
          onClick={() => navigate('/incidents/new')}
          className="flex items-center justify-center gap-2 bg-blue-600 text-white px-4 py-2.5 rounded-lg text-sm font-semibold hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/20 active:scale-95"
        >
          <Plus className="w-4 h-4" />
          New Incident
        </button>
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1 group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 group-focus-within:text-blue-500 transition-colors" />
          <input 
            type="text" 
            placeholder="Search by ID, title or description..." 
            className="w-full bg-[#0A0A0B] border border-zinc-800 rounded-lg py-2.5 pl-10 pr-4 text-sm text-zinc-200 outline-none focus:border-zinc-700 transition-all"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button className="flex items-center gap-2 bg-[#0A0A0B] border border-zinc-800 px-4 py-2.5 rounded-lg text-sm font-medium text-zinc-300 hover:bg-zinc-800/50 transition-colors">
          <Filter className="w-4 h-4" />
          Filters
          <ChevronDown className="w-4 h-4" />
        </button>
      </div>

      <div className="bg-[#0A0A0B] border border-zinc-800 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-zinc-800 bg-zinc-900/50">
                <th className="px-6 py-4 text-xs font-bold text-zinc-500 uppercase tracking-wider">Incident</th>
                <th className="px-6 py-4 text-xs font-bold text-zinc-500 uppercase tracking-wider">Severity</th>
                <th className="px-6 py-4 text-xs font-bold text-zinc-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-xs font-bold text-zinc-500 uppercase tracking-wider">Assignee</th>
                <th className="px-6 py-4 text-xs font-bold text-zinc-500 uppercase tracking-wider">Created</th>
                <th className="px-6 py-4 text-xs font-bold text-zinc-500 uppercase tracking-wider"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800">
              {filteredIncidents.map((incident) => {
                const assignee = users.find(u => u.id === incident.assignedTo);
                
                return (
                  <tr key={incident.id} className="hover:bg-zinc-800/20 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-start gap-4">
                        <div className={cn(
                          "mt-1 p-2 rounded-lg",
                          incident.severity === 'CRITICAL' ? "bg-red-500/10 text-red-500" :
                          incident.severity === 'MEDIUM' ? "bg-amber-500/10 text-amber-500" : "bg-blue-500/10 text-blue-500"
                        )}>
                          <AlertCircle className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-mono text-zinc-500">{incident.id}</span>
                            <h4 className="text-sm font-semibold text-white group-hover:text-blue-400 transition-colors">{incident.title}</h4>
                          </div>
                          <p className="text-xs text-zinc-500 mt-1 line-clamp-1 max-w-md">{incident.description}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={cn(
                        "text-[10px] font-bold px-2 py-0.5 rounded border uppercase tracking-wider",
                        getSeverityColor(incident.severity)
                      )}>
                        {incident.severity}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className={cn("w-1.5 h-1.5 rounded-full", incident.status === 'RESOLVED' ? 'bg-emerald-500' : incident.status === 'IN_PROGRESS' ? 'bg-amber-500' : 'bg-red-500')}></div>
                        <span className={cn("text-xs font-medium", getStatusColor(incident.status))}>
                          {incident.status.replace('_', ' ')}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <img 
                          src={assignee?.avatar} 
                          alt={assignee?.name} 
                          className="w-6 h-6 rounded-full border border-zinc-700" 
                        />
                        <span className="text-xs font-medium text-zinc-300">{assignee?.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1.5 text-zinc-500">
                        <Clock className="w-3 h-3" />
                        <span className="text-[11px]">2h ago</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button className="p-2 text-zinc-500 hover:text-white hover:bg-zinc-800 rounded-lg transition-colors">
                          <MessageSquare className="w-4 h-4" />
                        </button>
                        <button className="p-2 text-zinc-500 hover:text-white hover:bg-zinc-800 rounded-lg transition-colors">
                          <MoreVertical className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="p-4 border-t border-zinc-800 flex items-center justify-between">
          <p className="text-xs text-zinc-500 font-medium">Showing 4 of 45 incidents</p>
          <div className="flex gap-2">
            <button className="px-3 py-1 bg-zinc-800 text-zinc-400 rounded text-xs font-medium disabled:opacity-50" disabled>Previous</button>
            <button className="px-3 py-1 bg-zinc-800 text-white rounded text-xs font-medium hover:bg-zinc-700">Next</button>
          </div>
        </div>
      </div>
    </div>
  );
}
