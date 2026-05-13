import React, { useState } from 'react';
import { 
  Users, 
  Trash2, 
  UserPlus, 
  Shield, 
  Search, 
  MoreVertical,
  Activity,
  History,
  Mail,
  Edit,
  X
} from 'lucide-react';
import { cn } from '../lib/utils';
import { UserRole, User } from '../types';
import { useUsers } from '../context/UserContext';

export default function AdminUserManagement() {
  const { users, addUser, deleteUser, updateUserRole } = useUsers();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: 'DEVELOPER' as UserRole
  });

  const handleAddMember = async (e: React.FormEvent) => {
    e.preventDefault();
    await addUser(formData);
    setIsModalOpen(false);
    setFormData({ name: '', email: '', role: 'DEVELOPER' });
  };

  const handleDelete = async (id: string) => {
    await deleteUser(id);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground tracking-tight">User Management</h1>
          <p className="text-zinc-500 mt-1">Manage infrastructure access and roles.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center justify-center gap-2 bg-blue-600 text-white px-4 py-2.5 rounded-lg text-sm font-semibold hover:bg-blue-700 shadow-lg shadow-blue-500/20"
        >
          <UserPlus className="w-4 h-4" />
          Add Member
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Users', value: users.length.toString(), icon: Users, color: 'blue' },
          { label: 'Active Sessions', value: '18', icon: Activity, color: 'emerald' },
          { label: 'System Admins', value: users.filter(u => u.role === 'ADMIN').length.toString(), icon: Shield, color: 'purple' },
          { label: 'Pending Access', value: '2', icon: History, color: 'amber' },
        ].map((stat) => (
          <div key={stat.label} className="bg-surface border border-border p-5 rounded-xl">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-zinc-500 uppercase tracking-widest">{stat.label}</span>
              <stat.icon className={`w-4 h-4 text-blue-500`} />
            </div>
            <p className="text-2xl font-bold text-foreground">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="bg-surface border border-border rounded-xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-border bg-background/50">
                <th className="px-6 py-4 text-xs font-bold text-zinc-500 uppercase tracking-wider">Member</th>
                <th className="px-6 py-4 text-xs font-bold text-zinc-500 uppercase tracking-wider">Role</th>
                <th className="px-6 py-4 text-xs font-bold text-zinc-500 uppercase tracking-wider">Last Sync</th>
                <th className="px-6 py-4 text-xs font-bold text-zinc-500 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-background/50 group transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img src={user.avatar} className="w-9 h-9 rounded-xl border border-border" alt="" />
                      <div>
                        <p className="text-sm font-bold text-foreground group-hover:text-blue-500 transition-all">{user.name}</p>
                        <p className="text-[10px] text-zinc-500 font-medium">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <select 
                      value={user.role}
                      onChange={(e) => updateUserRole(user.id, e.target.value as UserRole)}
                      className={cn(
                        "text-[9px] font-bold px-2 py-1 rounded uppercase tracking-widest bg-transparent border outline-none focus:ring-1 transition-all cursor-pointer",
                        user.role === 'ADMIN' ? 'text-purple-500 border-purple-500/20 hover:bg-purple-500/10' :
                        user.role === 'DEVELOPER' ? 'text-blue-500 border-blue-500/20 hover:bg-blue-500/10' :
                        user.role === 'TESTER' ? 'text-amber-500 border-amber-500/20 hover:bg-amber-500/10' :
                        'text-zinc-400 border-zinc-500/20 hover:bg-zinc-500/10'
                      )}
                    >
                      <option value="DEVELOPER" className="bg-[#0A0A0B]">Developer</option>
                      <option value="TESTER" className="bg-[#0A0A0B]">Tester</option>
                      <option value="SUPPORT" className="bg-[#0A0A0B]">Support</option>
                      <option value="ADMIN" className="bg-[#0A0A0B]">Admin</option>
                    </select>
                  </td>
                  <td className="px-6 py-4 text-xs text-zinc-400">10 mins ago</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                       <button 
                        onClick={() => setSelectedUser(user)}
                        className="p-2 text-zinc-500 hover:text-white hover:bg-zinc-800 rounded-lg"
                       >
                        <Activity className="w-4 h-4" />
                       </button>
                       <button 
                        onClick={() => handleDelete(user.id)}
                        className="p-2 text-zinc-500 hover:text-red-500 hover:bg-red-500/10 rounded-lg"
                       >
                        <Trash2 className="w-4 h-4" />
                       </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Member Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-surface border border-border rounded-2xl w-full max-w-md overflow-hidden shadow-2xl">
            <div className="px-6 py-4 border-b border-border flex items-center justify-between">
              <h2 className="text-xl font-bold text-foreground">Add New Member</h2>
              <button onClick={() => setIsModalOpen(false)} className="p-2 text-zinc-500 hover:text-foreground hover:bg-background rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <form onSubmit={handleAddMember} className="p-6 space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest pl-1">Name</label>
                <input 
                  type="text" 
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-background/50 border border-border rounded-xl px-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                  placeholder="John Doe"
                />
              </div>
              
              <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest pl-1">Email</label>
                <input 
                  type="email" 
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-background/50 border border-border rounded-xl px-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                  placeholder="john@devpulse.com"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest pl-1">Role</label>
                <select 
                  value={formData.role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value as UserRole })}
                  className="w-full bg-background/50 border border-border rounded-xl px-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-blue-500 transition-all"
                >
                  <option value="DEVELOPER" className="bg-surface">Developer</option>
                  <option value="TESTER" className="bg-surface">Tester</option>
                  <option value="SUPPORT" className="bg-surface">Support Engineer</option>
                  <option value="ADMIN" className="bg-surface">Administrator</option>
                </select>
              </div>

              <div className="pt-4 flex gap-3">
                <button 
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 px-4 py-2.5 rounded-xl border border-zinc-800 text-sm font-bold text-zinc-400 hover:text-white hover:bg-zinc-800 transition-all"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="flex-1 px-4 py-2.5 rounded-xl bg-blue-600 text-sm font-bold text-white hover:bg-blue-700 shadow-lg shadow-blue-500/20 transition-all"
                >
                  Add Member
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* User Activity Modal */}
      {selectedUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-[#0A0A0B] border border-zinc-800 rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl">
            <div className="px-6 py-4 border-b border-zinc-800 flex items-center justify-between bg-zinc-900/20">
              <div className="flex items-center gap-3">
                <img src={selectedUser.avatar} className="w-10 h-10 rounded-xl" alt="" />
                <div>
                  <h2 className="text-xl font-bold text-white">{selectedUser.name}</h2>
                  <p className="text-xs text-zinc-500">{selectedUser.email}</p>
                </div>
              </div>
              <button onClick={() => setSelectedUser(null)} className="p-2 text-zinc-500 hover:text-white hover:bg-zinc-800 rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="md:col-span-1 space-y-6">
                <div className="space-y-1">
                  <p className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest">Global Rank</p>
                  <p className="text-white font-bold">Lvl 4 Senior {selectedUser.role.toLowerCase()}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest">Productivity</p>
                  <div className="h-2 bg-zinc-900 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500 w-[85%]"></div>
                  </div>
                </div>
              </div>

              <div className="md:col-span-2">
                <h3 className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-4">Recent Activity Logs</h3>
                <div className="space-y-3">
                  {[
                    { log: 'Merged PR #124 into production', time: '2h ago' },
                    { log: 'Updated incident INC-045 status to RESOLVED', time: '5h ago' },
                    { log: 'Access granted to Finance-API environment', time: 'Yesterday' },
                    { log: 'Updated security credentials', time: '2 days ago' },
                  ].map((log, i) => (
                    <div key={i} className="p-3 bg-zinc-900/30 border border-zinc-800/50 rounded-xl flex items-center justify-between group hover:border-zinc-700 transition-all">
                      <p className="text-xs text-zinc-300">{log.log}</p>
                      <span className="text-[10px] text-zinc-600 font-bold">{log.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="px-6 py-4 bg-zinc-900/30 border-t border-zinc-800 flex justify-end">
              <button 
                onClick={() => setSelectedUser(null)}
                className="px-4 py-2 rounded-lg bg-zinc-800 text-sm font-bold text-white hover:bg-zinc-700 transition-all"
              >
                Close Profile
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
