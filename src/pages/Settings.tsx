import React, { useState } from 'react';
import { 
  User as UserIcon, 
  Moon, 
  Sun, 
  Bell, 
  Shield, 
  Smartphone, 
  LogOut, 
  Camera, 
  Globe,
  Mail,
  MapPin,
  Save,
  Check
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export default function Settings() {
  const { user, updateProfile, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  
  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    bio: user?.bio || 'Infrastructure enthusiast and automation lover.',
    location: user?.location || 'San Francisco, CA',
  });

  const [isSaved, setIsSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile(profileData);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  const sections = [
    { id: 'profile', label: 'My Profile', icon: UserIcon },
    { id: 'pref', label: 'Preferences', icon: Smartphone },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'notif', label: 'Notifications', icon: Bell },
  ];

  const [activeSection, setActiveSection] = useState('profile');

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-20">
      <div>
        <h1 className="text-3xl font-bold text-foreground tracking-tight">Settings</h1>
        <p className="text-zinc-500 mt-1">Manage your account, preferences and workspace security.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Settings Navigation */}
        <div className="w-full md:w-64 space-y-1">
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id)}
              className={cn(
                "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-left",
                activeSection === section.id 
                  ? "bg-blue-600/10 text-blue-500" 
                  : "text-muted hover:text-foreground hover:bg-surface/50"
              )}
            >
              <section.icon className="w-5 h-5" />
              {section.label}
            </button>
          ))}
          <div className="pt-4 mt-4 border-t border-border">
            <button 
              onClick={logout}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-red-500 hover:bg-red-500/10 transition-all"
            >
              <LogOut className="w-5 h-5" />
              Sign Out
            </button>
          </div>
        </div>

        {/* Settings Content */}
        <div className="flex-1 space-y-8">
          <AnimatePresence mode="wait">
            {activeSection === 'profile' && (
              <motion.div
                key="profile"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="bg-surface border border-border rounded-2xl overflow-hidden shadow-sm"
              >
                <div className="p-6 border-b border-border flex items-center justify-between">
                  <div>
                     <h2 className="text-lg font-bold text-foreground">Personal Information</h2>
                     <p className="text-xs text-zinc-500 mt-1">This will be displayed on your public team profile.</p>
                  </div>
                  <button 
                    onClick={handleSave}
                    className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-lg shadow-blue-500/20 hover:bg-blue-700 transition-all active:scale-95 disabled:opacity-50"
                    disabled={isSaved}
                  >
                    {isSaved ? <Check className="w-4 h-4" /> : <Save className="w-4 h-4" />}
                    {isSaved ? 'Saved' : 'Save Changes'}
                  </button>
                </div>

                <div className="p-8 space-y-8">
                  {/* Avatar Section */}
                  <div className="flex items-center gap-8">
                    <div className="relative group">
                       <img src={user?.avatar} className="w-24 h-24 rounded-2xl border-4 border-border group-hover:opacity-50 transition-opacity" alt="" />
                       <button className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                          <Camera className="w-8 h-8 text-white" />
                       </button>
                    </div>
                    <div>
                       <h3 className="text-lg font-bold text-foreground">Profile Picture</h3>
                       <p className="text-sm text-zinc-500 mt-1 mb-4">Click to upload a new avatar or select from library.</p>
                       <div className="flex gap-2">
                          <button className="px-3 py-1.5 bg-background border border-border rounded-lg text-xs font-bold text-muted hover:text-foreground transition-colors">Change Avatar</button>
                          <button className="px-3 py-1.5 text-xs font-bold text-red-500 hover:bg-red-500/10 rounded-lg transition-colors">Remove</button>
                       </div>
                    </div>
                  </div>

                  <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                       <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest ml-1">Full Name</label>
                       <div className="relative group">
                          <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600 group-focus-within:text-blue-500" />
                          <input 
                            type="text" 
                            value={profileData.name}
                            onChange={(e) => setProfileData({...profileData, name: e.target.value})}
                            className="w-full bg-background border border-border rounded-xl py-3 pl-10 pr-4 text-sm text-foreground outline-none focus:border-blue-500/50 transition-all font-medium"
                          />
                       </div>
                    </div>
                    <div className="space-y-2">
                       <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest ml-1">Email Address</label>
                       <div className="relative group">
                          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600 group-focus-within:text-blue-500" />
                          <input 
                            type="email" 
                            disabled
                            value={profileData.email}
                            className="w-full bg-background/50 border border-border rounded-xl py-3 pl-10 pr-4 text-sm text-muted outline-none cursor-not-allowed font-medium"
                          />
                       </div>
                    </div>
                    <div className="space-y-2">
                       <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest ml-1">Location</label>
                       <div className="relative group">
                          <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600 group-focus-within:text-blue-500" />
                          <input 
                            type="text" 
                            value={profileData.location}
                            onChange={(e) => setProfileData({...profileData, location: e.target.value})}
                            className="w-full bg-background border border-border rounded-xl py-3 pl-10 pr-4 text-sm text-foreground outline-none focus:border-blue-500/50 transition-all font-medium"
                          />
                       </div>
                    </div>
                    <div className="space-y-2">
                       <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest ml-1">Role</label>
                       <div className="relative group">
                          <Shield className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600 group-focus-within:text-blue-500" />
                          <input 
                            type="text" 
                            disabled
                            value={user?.role}
                            className="w-full bg-background/50 border border-border rounded-xl py-3 pl-10 pr-4 text-sm text-muted outline-none cursor-not-allowed font-medium"
                          />
                       </div>
                    </div>
                    <div className="md:col-span-2 space-y-2">
                       <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest ml-1">Bio</label>
                       <textarea 
                         rows={4}
                         value={profileData.bio}
                         onChange={(e) => setProfileData({...profileData, bio: e.target.value})}
                         className="w-full bg-background border border-border rounded-xl py-3 px-4 text-sm text-foreground outline-none focus:border-blue-500/50 transition-all font-medium resize-none"
                       />
                    </div>
                  </form>
                </div>
              </motion.div>
            )}

            {activeSection === 'pref' && (
              <motion.div
                key="pref"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="space-y-6"
              >
                <div className="bg-surface border border-border rounded-2xl p-6 shadow-sm">
                   <h2 className="text-lg font-bold text-foreground mb-6">Appearance</h2>
                   <div className="space-y-6">
                      <div className="flex items-center justify-between">
                         <div>
                            <p className="text-sm font-bold text-foreground">Dark Mode</p>
                            <p className="text-xs text-zinc-500 mt-0.5">Toggle between dark and light workspace themes.</p>
                         </div>
                         <button 
                           onClick={toggleTheme}
                           className={cn(
                             "w-12 h-6 rounded-full p-1 transition-colors relative",
                             theme === 'dark' ? "bg-blue-600" : "bg-zinc-300"
                           )}
                         >
                            <div className={cn(
                              "w-4 h-4 bg-white rounded-full shadow-sm transition-transform",
                              theme === 'dark' ? "translate-x-6" : "translate-x-0"
                            )} />
                            <span className="sr-only">Toggle Theme</span>
                         </button>
                      </div>

                      <div className="flex items-center justify-between border-t border-border pt-6">
                         <div>
                            <p className="text-sm font-bold text-foreground">Visual Animations</p>
                            <p className="text-xs text-zinc-500 mt-0.5">Enable animations on dashboard cards and menus.</p>
                         </div>
                         <div className="w-12 h-6 bg-blue-600 rounded-full p-1 relative">
                            <div className="w-4 h-4 bg-white rounded-full translate-x-6" />
                         </div>
                      </div>
                   </div>
                </div>

                <div className="bg-surface border border-border rounded-2xl p-6 shadow-sm">
                   <h2 className="text-lg font-bold text-foreground mb-6">Language & Region</h2>
                   <div className="space-y-4">
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest ml-1">Language</label>
                        <select className="w-full bg-background border border-border rounded-xl py-3 px-4 text-sm text-foreground outline-none appearance-none">
                           <option>English (US)</option>
                           <option>Spanish (LatAm)</option>
                           <option>French (FR)</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest ml-1">Timezone</label>
                        <select className="w-full bg-background border border-border rounded-xl py-3 px-4 text-sm text-foreground outline-none appearance-none">
                           <option>Pacific Time (PT) - UTC-8</option>
                           <option>Eastern Time (ET) - UTC-5</option>
                           <option>Central European Time (CET) - UTC+1</option>
                        </select>
                      </div>
                   </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
