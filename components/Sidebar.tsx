
import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  CalendarCheck, 
  GraduationCap, 
  Settings, 
  LogOut,
  ChevronRight,
  X
} from 'lucide-react';
import { Page, User } from '../types';

interface SidebarProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
  onLogout: () => void;
  user: User | null;
  isOpen?: boolean;
  onClose?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentPage, onNavigate, onLogout, user, isOpen, onClose }) => {
  const navItems = [
    { id: Page.Dashboard, icon: LayoutDashboard, label: 'Overview' },
    { id: Page.Students, icon: Users, label: 'Students' },
    { id: Page.Attendance, icon: CalendarCheck, label: 'Attendance' },
    { id: Page.Marks, icon: GraduationCap, label: 'Gradebook' },
    { id: Page.Settings, icon: Settings, label: 'Settings' },
  ];

  const sidebarClasses = `
    fixed inset-y-0 left-0 z-[60] w-72 flex flex-col bg-slate-900 border-r border-slate-800/60 transition-transform duration-300 transform
    lg:relative lg:translate-x-0 
    ${isOpen ? 'translate-x-0' : '-translate-x-full'}
  `;

  return (
    <aside className={sidebarClasses}>
      <div className="p-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-500 flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <GraduationCap className="text-white w-6 h-6" />
          </div>
          <span className="text-xl font-jakarta font-bold tracking-tight text-white">EduPulse<span className="text-indigo-400">Pro</span></span>
        </div>
        <button 
          onClick={onClose}
          className="lg:hidden p-2 text-slate-500 hover:text-white"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      <nav className="flex-1 px-4 space-y-1.5 mt-4">
        {navItems.map((item) => {
          const isActive = currentPage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center justify-between px-4 py-3.5 rounded-xl transition-all duration-200 group ${
                isActive 
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' 
                : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
              }`}
            >
              <div className="flex items-center gap-3">
                <item.icon className={`w-5 h-5 transition-transform group-hover:scale-110 ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-indigo-400'}`} />
                <span className="font-medium">{item.label}</span>
              </div>
              {isActive && <ChevronRight className="w-4 h-4 opacity-70" />}
            </button>
          );
        })}
      </nav>

      <div className="p-4 mt-auto">
        <div className="bg-slate-800/40 rounded-2xl p-4 mb-4 border border-slate-700/50">
          <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold mb-2">Authenticated User</p>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center text-xs font-bold text-white shadow-inner overflow-hidden">
               {user?.profilePic ? (
                  <img src={user.profilePic} className="w-full h-full object-cover" />
               ) : (
                  user?.fullName.charAt(0) || 'A'
               )}
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-semibold text-slate-200 truncate">{user?.fullName || 'Administrator'}</p>
              <p className="text-[10px] text-slate-500 truncate">@{user?.username || 'admin'}</p>
            </div>
          </div>
        </div>
        <button 
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 rounded-xl transition-all group"
        >
          <LogOut className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          <span className="font-medium">Logout Session</span>
        </button>
      </div>
    </aside>
  );
};
