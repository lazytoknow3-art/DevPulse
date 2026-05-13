import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  AlertCircle, 
  Rocket, 
  Users, 
  Settings, 
  LogOut,
  BarChart3,
  ShieldCheck,
  MessageSquare,
  Menu,
  X,
  Shield
} from 'lucide-react';
import { cn } from '../lib/utils';
import { useAuth } from '../context/AuthContext';

interface SidebarProps {
  className?: string;
}

export default function Sidebar({ className }: SidebarProps) {
  const { user, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  const toggleSidebar = () => setIsOpen(!isOpen);

  const is_admin = user?.role === 'ADMIN';

  const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
    { icon: BarChart3, label: 'Overall Analysis', path: '/analysis' },
    ...(is_admin ? [{ icon: Shield, label: 'Manage Users', path: '/admin/users' }] : []),
    { icon: AlertCircle, label: 'Incidents', path: '/incidents' },
    { icon: Rocket, label: 'Deployments', path: '/deployments' },
    { icon: MessageSquare, label: 'Chat', path: '/chat' },
    { icon: Users, label: 'Team', path: '/team' },
  ];

  return (
    <>
      {/* Mobile Toggle */}
      <button 
        onClick={toggleSidebar}
        className={cn(
          "lg:hidden fixed top-4 left-4 z-50 p-2 bg-zinc-900 border border-zinc-800 rounded-lg text-white shadow-lg transition-opacity duration-300",
          isOpen ? "opacity-0 pointer-events-none" : "opacity-100"
        )}
      >
        <Menu className="w-5 h-5" />
      </button>

      {/* Backdrop */}
      {isOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-40 transition-opacity"
          onClick={toggleSidebar}
        />
      )}

      <aside className={cn(
        "fixed lg:sticky top-0 left-0 z-40 w-64 h-screen bg-surface border-r border-border flex flex-col transition-all duration-300 transform lg:translate-x-0",
        isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0",
        className
      )}>
        <div className="p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/20">
              <ShieldCheck className="text-white w-5 h-5" />
            </div>
            <span className="text-xl font-bold text-foreground tracking-tight">DevPulse</span>
          </div>
          <button onClick={toggleSidebar} className="lg:hidden p-1 text-zinc-500">
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) => cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all group",
                isActive 
                  ? "bg-blue-600/10 text-blue-500" 
                  : "text-muted hover:text-foreground hover:bg-surface/50"
              )}
            >
              {({ isActive }) => (
                <>
                  <item.icon className={cn("w-5 h-5 transition-colors", isActive ? "text-blue-500" : "text-zinc-500 group-hover:text-zinc-300")} />
                  {item.label}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-border space-y-1">
          <NavLink
            to="/settings"
            onClick={() => setIsOpen(false)}
            className={({ isActive }) => cn(
              "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all group",
              isActive 
                ? "bg-blue-600/10 text-blue-500" 
                : "text-muted hover:text-foreground hover:bg-surface/50"
            )}
          >
            {({ isActive }) => (
              <>
                <Settings className={cn("w-5 h-5 transition-colors", isActive ? "text-blue-500" : "text-zinc-500 group-hover:text-zinc-300")} />
                Settings
              </>
            )}
          </NavLink>
          <button 
            onClick={logout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-red-500 hover:bg-red-500/10 transition-all font-bold"
          >
            <LogOut className="w-5 h-5" />
            Sign Out
          </button>
        </div>
      </aside>
    </>
  );
}
