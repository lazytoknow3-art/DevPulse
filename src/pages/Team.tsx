import React from 'react';
import { 
  Users, 
  Mail, 
  Shield, 
  MoreHorizontal, 
  Plus, 
  MapPin, 
  Clock,
  Activity,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import { cn } from '../lib/utils';
import { mockUsers } from '../services/mockData';

export default function Team() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Team Members</h1>
          <p className="text-zinc-500 mt-1">Manage roles and track activity of your operations team.</p>
        </div>
        <button className="flex items-center justify-center gap-2 bg-blue-600 text-white px-4 py-2.5 rounded-lg text-sm font-semibold hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/20">
          <Plus className="w-4 h-4" />
          Invite Member
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-[#0A0A0B] border border-zinc-800 rounded-xl p-5 flex items-center gap-4">
          <div className="p-3 bg-blue-500/10 text-blue-500 rounded-lg">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-zinc-500 font-bold uppercase tracking-wider">Total Members</p>
            <p className="text-xl font-bold text-white">42</p>
          </div>
        </div>
        <div className="bg-[#0A0A0B] border border-zinc-800 rounded-xl p-5 flex items-center gap-4">
          <div className="p-3 bg-emerald-500/10 text-emerald-500 rounded-lg">
            <Activity className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-zinc-500 font-bold uppercase tracking-wider">Active Now</p>
            <p className="text-xl font-bold text-white">12</p>
          </div>
        </div>
        <div className="bg-[#0A0A0B] border border-zinc-800 rounded-xl p-5 flex items-center gap-4">
          <div className="p-3 bg-amber-500/10 text-amber-500 rounded-lg">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-zinc-500 font-bold uppercase tracking-wider">Avg Response</p>
            <p className="text-xl font-bold text-white">18m</p>
          </div>
        </div>
        <div className="bg-[#0A0A0B] border border-zinc-800 rounded-xl p-5 flex items-center gap-4">
          <div className="p-3 bg-purple-500/10 text-purple-500 rounded-lg">
            <Shield className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-zinc-500 font-bold uppercase tracking-wider">Admins</p>
            <p className="text-xl font-bold text-white">5</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockUsers.map((user) => (
          <div key={user.id} className="bg-[#0A0A0B] border border-zinc-800 rounded-xl p-6 hover:border-zinc-700 transition-colors group">
            <div className="flex items-start justify-between">
              <div className="relative">
                <img src={user.avatar} className="w-16 h-16 rounded-2xl border-2 border-zinc-800 p-0.5" alt={user.name} />
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full border-2 border-[#0A0A0B]"></div>
              </div>
              <button className="text-zinc-500 hover:text-white p-1 hover:bg-zinc-800 rounded-lg">
                <MoreHorizontal className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-4">
              <h3 className="text-lg font-bold text-white group-hover:text-blue-500 transition-colors">{user.name}</h3>
              <div className="flex items-center gap-2 mt-1">
                <span className={cn(
                  "text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider",
                  user.role === 'ADMIN' ? 'bg-purple-500/10 text-purple-500' :
                  user.role === 'DEVELOPER' ? 'bg-blue-500/10 text-blue-500' :
                  user.role === 'TESTER' ? 'bg-amber-500/10 text-amber-500' : 'bg-zinc-500/10 text-zinc-500'
                )}>
                  {user.role}
                </span>
                <span className="text-zinc-600 font-bold text-[10px]">•</span>
                <span className="text-xs text-zinc-500">Joined Oct 2023</span>
              </div>
            </div>

            <div className="mt-6 space-y-3">
              <div className="flex items-center gap-3 text-zinc-400">
                <Mail className="w-4 h-4" />
                <span className="text-xs">{user.email}</span>
              </div>
              <div className="flex items-center gap-3 text-zinc-400">
                <MapPin className="w-4 h-4" />
                <span className="text-xs">San Francisco, CA</span>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-zinc-800 grid grid-cols-2 gap-4">
              <div className="text-center">
                <p className="text-xs font-bold text-white">12</p>
                <p className="text-[10px] text-zinc-500 uppercase tracking-tighter">Solved</p>
              </div>
              <div className="text-center border-l border-zinc-800">
                <p className="text-xs font-bold text-white">4</p>
                <p className="text-[10px] text-zinc-500 uppercase tracking-tighter">In Progress</p>
              </div>
            </div>
          </div>
        ))}

        <button className="bg-[#0A0A0B] border border-dashed border-zinc-800 rounded-xl p-6 flex flex-col items-center justify-center gap-3 hover:border-zinc-600 hover:bg-zinc-800/10 transition-all text-zinc-500 hover:text-zinc-400">
          <div className="p-3 bg-zinc-900 rounded-full">
            <Plus className="w-6 h-6" />
          </div>
          <span className="text-sm font-medium">Add new team member</span>
        </button>
      </div>

      <div className="bg-[#0A0A0B] border border-zinc-800 rounded-xl overflow-hidden">
        <div className="p-6 border-b border-zinc-800">
           <h2 className="text-lg font-bold text-white">Member Activity</h2>
        </div>
        <div className="divide-y divide-zinc-800">
           {[1, 2, 3].map((i) => (
             <div key={i} className="p-4 flex items-center justify-between hover:bg-zinc-800/20 transition-colors">
                <div className="flex items-center gap-4">
                   <div className="p-2 bg-emerald-500/10 text-emerald-500 rounded-lg">
                      <CheckCircle className="w-4 h-4" />
                   </div>
                   <div>
                      <p className="text-sm text-zinc-200">
                        <span className="font-bold text-white">Sarah Chen</span> resolved incident <span className="text-blue-500 font-mono">INC-003</span>
                      </p>
                      <p className="text-xs text-zinc-500 mt-1">10 minutes ago</p>
                   </div>
                </div>
                <button className="text-xs font-bold text-zinc-500 hover:text-white uppercase tracking-wider">Details</button>
             </div>
           ))}
        </div>
      </div>
    </div>
  );
}
