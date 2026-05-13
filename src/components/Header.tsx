import React from 'react';
import { Search, Bell, HelpCircle, LogOut, Settings as SettingsIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Header() {
  const { user, logout } = useAuth();

  if (!user) return null;

  return (
    <header className="h-16 border-b border-zinc-800 bg-[#0A0A0B]/80 dark:bg-[#0A0A0B]/80 light:bg-white/80 backdrop-blur-md sticky top-0 z-10 px-8 flex items-center justify-between transition-colors">
      <div className="flex items-center gap-4 flex-1 max-w-xl">
        <div className="relative w-full group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 group-focus-within:text-blue-500 transition-colors" />
          <input 
            type="text" 
            placeholder="Search incidents, deployments..."
            className="w-full bg-zinc-900 border border-zinc-800 dark:bg-zinc-900 light:bg-zinc-100 dark:border-zinc-800 light:border-zinc-200 rounded-lg py-2 pl-10 pr-4 text-sm text-zinc-200 dark:text-zinc-200 light:text-zinc-900 focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 transition-all font-medium"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="p-2 text-zinc-400 hover:text-blue-500 hover:bg-zinc-800/50 rounded-lg transition-colors relative">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-blue-600 rounded-full border-2 border-zinc-900"></span>
        </button>
        <button className="p-2 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 rounded-lg transition-colors hidden sm:block">
          <HelpCircle className="w-5 h-5" />
        </button>
        
        <div className="h-8 w-px bg-zinc-800 mx-2"></div>
        
        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold text-white dark:text-white light:text-zinc-900">{user.name}</p>
            <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">{user.role}</p>
          </div>
          <div className="relative group/user">
            <img 
              src={user.avatar} 
              alt={user.name}
              className="w-9 h-9 rounded-xl border-2 border-zinc-800 cursor-pointer group-hover/user:border-blue-500/50 transition-all shadow-lg" 
            />
            
            {/* User Dropdown */}
            <div className="absolute right-0 mt-2 w-48 bg-zinc-900 border border-zinc-800 rounded-xl py-2 shadow-2xl opacity-0 invisible group-hover/user:opacity-100 group-hover/user:visible transition-all translate-y-1 group-hover/user:translate-y-0 z-50">
              <Link to="/settings" className="flex items-center gap-2 px-4 py-2 text-sm text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors">
                <SettingsIcon className="w-4 h-4" />
                Settings
              </Link>
              <button 
                onClick={logout}
                className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-colors"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
