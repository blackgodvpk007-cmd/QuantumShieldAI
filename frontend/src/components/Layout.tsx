import React, { useState } from 'react';
import { useSecurity } from '../context/SecurityContext';
import {
  Shield,
  LayoutDashboard,
  ShieldAlert,
  SearchCode,
  LineChart,
  BrainCircuit,
  FileCode,
  Settings as SettingsIcon,
  Search,
  Bell,
  LogOut,
  Menu,
  X,
  Zap
} from 'lucide-react';
import { Button } from './ui/Button';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const {
    activeTab,
    setActiveTab,
    user,
    logout,
    searchQuery,
    setSearchQuery,
    notifications,
  } = useSecurity();

  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  if (!user) {
    return <>{children}</>;
  }

  const menuItems = [
    { name: 'Dashboard', icon: LayoutDashboard },
    { name: 'Live Alerts', icon: ShieldAlert },
    { name: 'Investigations', icon: SearchCode },
    { name: 'Analytics', icon: LineChart },
    { name: 'Fraud Predictor', icon: Zap },
    { name: 'Threat Intelligence', icon: BrainCircuit },
    { name: 'Reports', icon: FileCode },
    { name: 'Settings', icon: SettingsIcon },
  ];

  return (
    <div className="min-h-screen bg-brand-bg text-slate-200 flex flex-col">
      {/* Top Navbar */}
      <header className="h-16 border-b border-brand-border glass-panel sticky top-0 z-40 px-4 md:px-6 flex items-center justify-between">
        {/* Left Side: Brand Logo */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMobileSidebarOpen(prev => !prev)}
            className="md:hidden p-2 hover:bg-slate-800 rounded-lg"
          >
            {mobileSidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-brand-primary/10 border border-brand-primary/40 flex items-center justify-center shadow-[0_0_15px_rgba(37,99,235,0.2)]">
              <Shield className="text-brand-primary fill-brand-primary/20" size={18} />
            </div>
            <div>
              <span className="font-extrabold text-white tracking-wider text-sm md:text-base font-mono">
                QUANTUM<span className="text-brand-primary">SHIELD</span>
              </span>
              <span className="text-[9px] block text-slate-500 font-mono tracking-widest leading-none">
                AI BANK SECURITY
              </span>
            </div>
          </div>
        </div>

        {/* Center: Live SOC Global Search */}
        <div className="hidden md:flex items-center max-w-md w-full mx-8 relative">
          <Search className="absolute left-3 text-slate-500" size={16} />
          <input
            type="text"
            placeholder="Search accounts, transaction hashes, IPs or threat vectors..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-900/60 border border-brand-border focus:border-brand-primary/60 outline-none rounded-xl py-1.5 pl-10 pr-4 text-xs font-mono text-slate-300 placeholder-slate-500 transition-colors"
          />
        </div>

        {/* Right Side: Quick notifications, profile info */}
        <div className="flex items-center gap-4">
          {/* Notifications feed trigger */}
          <div className="relative">
            <button
              onClick={() => setNotificationsOpen(!notificationsOpen)}
              className="p-2 hover:bg-slate-800/80 rounded-xl border border-brand-border relative cursor-pointer"
            >
              <Bell size={16} className="text-slate-300" />
              {notifications.length > 0 && (
                <span className="absolute top-1 right-1 w-2 h-2 bg-brand-critical rounded-full animate-pulse shadow-[0_0_8px_rgba(239,68,68,0.7)]" />
              )}
            </button>

            {/* Notifications Dropdown Panel */}
            {notificationsOpen && (
              <div className="absolute right-0 mt-3 w-80 bg-slate-950/95 border border-brand-border rounded-2xl shadow-2xl p-4 z-50 glass-panel animate-fadeIn">
                <div className="flex items-center justify-between border-b border-brand-border pb-2 mb-2">
                  <h4 className="text-xs font-bold font-mono text-slate-400">SOC SECURITY LOGS</h4>
                  <span className="text-[9px] bg-brand-primary/20 text-brand-primary px-1.5 py-0.5 rounded font-mono">
                    LIVE
                  </span>
                </div>
                <div className="max-h-60 overflow-y-auto space-y-2.5">
                  {notifications.length === 0 ? (
                    <p className="text-xs text-slate-500 text-center py-4">No new alerts logged.</p>
                  ) : (
                    notifications.map((note, index) => (
                      <div key={index} className="text-[10px] font-mono leading-relaxed border-l-2 border-brand-primary pl-2 py-0.5 bg-slate-900/40 rounded-r">
                        {note}
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          {/* User profile details */}
          <div className="hidden sm:flex items-center gap-2.5 border-l border-brand-border pl-4">
            <img
              src={user.avatar}
              alt={user.name}
              className="w-8 h-8 rounded-full border border-slate-700 object-cover"
            />
            <div className="text-left leading-tight">
              <h4 className="text-xs font-semibold text-white">{user.name}</h4>
              <p className="text-[9px] font-mono text-slate-500">{user.role}</p>
            </div>
            <button
              onClick={logout}
              title="Logout session"
              className="p-1.5 text-slate-500 hover:text-brand-critical rounded-lg hover:bg-slate-800/60 ml-2 cursor-pointer transition-colors"
            >
              <LogOut size={14} />
            </button>
          </div>
        </div>
      </header>

      {/* Main Body Layout */}
      <div className="flex-1 flex relative">
        {/* Left Desktop Sidebar */}
        <aside className="hidden md:flex flex-col w-64 border-r border-brand-border bg-slate-950/30 p-4 shrink-0 justify-between">
          <div className="space-y-1.5">
            <span className="text-[9px] font-bold text-slate-500 font-mono tracking-widest block px-3 uppercase mb-2">
              SOC CONSOLE
            </span>
            {menuItems.map(item => {
              const Icon = item.icon;
              const isActive = activeTab === item.name;

              return (
                <button
                  key={item.name}
                  onClick={() => setActiveTab(item.name)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                    isActive
                      ? 'bg-brand-primary/10 border border-brand-primary/30 text-white font-bold shadow-[inset_0_0_12px_rgba(37,99,235,0.15)]'
                      : 'text-slate-400 hover:text-white hover:bg-slate-900/40 border border-transparent'
                  }`}
                >
                  <Icon size={16} className={isActive ? 'text-brand-primary' : 'text-slate-400'} />
                  {item.name}
                </button>
              );
            })}
          </div>

          {/* Sidebar Footer Details */}
          <div className="border-t border-brand-border pt-4 px-3 font-mono text-[9px] text-slate-500 space-y-1">
            <div>NODE ID: QS-SOC-09</div>
            <div>STATUS: ONLINE</div>
            <div>VER: v1.0.8-SEC</div>
          </div>
        </aside>

        {/* Mobile Slideout Sidebar */}
        {mobileSidebarOpen && (
          <div className="fixed inset-0 z-30 flex md:hidden">
            {/* Backdrop */}
            <div
              className="fixed inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setMobileSidebarOpen(false)}
            />
            {/* Sidebar drawer content */}
            <aside className="relative flex flex-col w-64 bg-slate-950 border-r border-brand-border p-4 z-40 justify-between animate-slideIn">
              <div className="space-y-2">
                <div className="flex items-center justify-between mb-4 px-3">
                  <span className="text-[9px] font-bold text-slate-500 font-mono tracking-widest block uppercase">
                    NAVIGATION MENU
                  </span>
                  <button onClick={() => setMobileSidebarOpen(false)} className="text-slate-500 hover:text-white">
                    <X size={16} />
                  </button>
                </div>
                {menuItems.map(item => {
                  const Icon = item.icon;
                  const isActive = activeTab === item.name;

                  return (
                    <button
                      key={item.name}
                      onClick={() => {
                        setActiveTab(item.name);
                        setMobileSidebarOpen(false);
                      }}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all ${
                        isActive
                          ? 'bg-brand-primary/10 border border-brand-primary/30 text-white font-bold'
                          : 'text-slate-400 hover:text-white hover:bg-slate-900/40 border border-transparent'
                      }`}
                    >
                      <Icon size={16} className={isActive ? 'text-brand-primary' : 'text-slate-400'} />
                      {item.name}
                    </button>
                  );
                })}
              </div>

              {/* Mobile logout */}
              <div className="border-t border-brand-border pt-4">
                <Button variant="critical" className="w-full flex gap-2" onClick={logout}>
                  <LogOut size={14} />
                  Sign Out Session
                </Button>
              </div>
            </aside>
          </div>
        )}

        {/* Page Content viewport wrapper */}
        <main className="flex-1 p-4 md:p-6 overflow-y-auto max-w-full">
          {children}
        </main>
      </div>
    </div>
  );
};
