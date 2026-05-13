import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  AlertCircle, 
  ArrowLeft,
  ChevronDown,
  User as UserIcon,
  Shield,
  Activity,
  CheckCircle2,
  Save
} from 'lucide-react';
import { cn } from '../lib/utils';
import { useIncidents } from '../context/IncidentContext';
import { useUsers } from '../context/UserContext';
import { IncidentSeverity, IncidentStatus } from '../types';

export default function NewIncident() {
  const navigate = useNavigate();
  const { addIncident } = useIncidents();
  const { users } = useUsers();

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    severity: 'MEDIUM' as IncidentSeverity,
    status: 'OPEN' as IncidentStatus,
    assignedTo: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.assignedTo) return;

    setIsSubmitting(true);
    try {
      await addIncident(formData);
      navigate('/incidents');
    } catch (error) {
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 pb-20">
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-zinc-500 hover:text-white transition-colors group"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        <span className="text-sm font-medium">Back to Incidents</span>
      </button>

      <div>
        <h1 className="text-3xl font-bold text-white tracking-tight">Report New Incident</h1>
        <p className="text-zinc-500 mt-1">Provide clear details to help the team resolve the issue faster.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-[#0A0A0B] border border-zinc-800 rounded-2xl p-8 space-y-6 shadow-sm">
          <div className="space-y-2">
            <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest ml-1">Incident Title</label>
            <input 
              type="text" 
              placeholder="e.g. API Gateway Timeout in Production"
              required
              value={formData.title}
              onChange={(e) => setFormData({...formData, title: e.target.value})}
              className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-3 px-4 text-sm text-white outline-none focus:border-blue-500/50 transition-all font-medium"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest ml-1">Detailed Description</label>
            <textarea 
              rows={4}
              placeholder="Describe what happened, impact, and steps to reproduce..."
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-3 px-4 text-sm text-white outline-none focus:border-blue-500/50 transition-all font-medium resize-none"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest ml-1">Severity Level</label>
              <div className="relative group">
                <AlertCircle className={cn(
                  "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4",
                  formData.severity === 'CRITICAL' ? 'text-red-500' :
                  formData.severity === 'MEDIUM' ? 'text-amber-500' : 'text-blue-500'
                )} />
                <select 
                  value={formData.severity}
                  onChange={(e) => setFormData({...formData, severity: e.target.value as IncidentSeverity})}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-3 pl-10 pr-4 text-sm text-white outline-none focus:border-blue-500/50 transition-all font-medium appearance-none"
                >
                  <option value="LOW">Low - Minor impact</option>
                  <option value="MEDIUM">Medium - Performance degraded</option>
                  <option value="CRITICAL">Critical - Service blocked</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest ml-1">Initial Status</label>
              <div className="relative group">
                <Activity className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                <select 
                  value={formData.status}
                  onChange={(e) => setFormData({...formData, status: e.target.value as IncidentStatus})}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-3 pl-10 pr-4 text-sm text-white outline-none focus:border-blue-500/50 transition-all font-medium appearance-none"
                >
                  <option value="OPEN">Open</option>
                  <option value="IN_PROGRESS">In Progress</option>
                  <option value="RESOLVED">Resolved</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest ml-1">Assign To</label>
            <div className="relative group">
              <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
              <select 
                required
                value={formData.assignedTo}
                onChange={(e) => setFormData({...formData, assignedTo: e.target.value})}
                className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-3 pl-10 pr-4 text-sm text-white outline-none focus:border-blue-500/50 transition-all font-medium appearance-none"
              >
                <option value="">Select a team member...</option>
                {users.map(u => (
                  <option key={u.id} value={u.id}>{u.name} ({u.role})</option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-4">
          <button 
            type="button"
            onClick={() => navigate(-1)}
            className="px-6 py-3 rounded-xl bg-zinc-800 text-sm font-bold text-white hover:bg-zinc-700 transition-all"
          >
            Cancel
          </button>
          <button 
            type="submit"
            disabled={isSubmitting}
            className="flex items-center gap-2 bg-blue-600 text-white px-8 py-3 rounded-xl text-sm font-bold shadow-lg shadow-blue-500/20 hover:bg-blue-700 transition-all active:scale-95 disabled:opacity-50"
          >
            {isSubmitting ? (
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
            ) : (
              <Save className="w-4 h-4" />
            )}
            Report Incident
          </button>
        </div>
      </form>
    </div>
  );
}
