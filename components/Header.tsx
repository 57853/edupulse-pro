
import React, { useState } from 'react';
import { Search, Bell, Menu, User as UserIcon, UserCircle, Settings as SettingsIcon, LogOut } from 'lucide-react';
import { Page, User } from '../types';

interface HeaderProps {
  activePage: Page;
  user: User | null;
  onNavigate: (page: Page) => void;
  onMenuClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ activePage, user, onNavigate, onMenuClick }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const getTitle = () => {
    switch(activePage) {
      case Page.Dashboard: return 'Dashboard Overview';
      case Page.Students: return 'Student Registry';
      case Page.Attendance: return 'Daily Attendance';
      case Page.Marks: return 'Academic Performance';
      case Page.Settings: return 'System Settings';
      case Page.Profile: return 'Admin Profile';
      default: return 'EduPulse Pro';
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-slate-950/80 backdrop-blur-md border-b border-slate-800/50 px-4 md:px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button 
            onClick={onMenuClick}
            className="lg:hidden p-2 hover:bg-slate-800 rounded-lg transition-colors"
          >
            <Menu className="w-6 h-6 text-slate-400" />
          </button>
          <div>
            <h1 className="text-lg md:text-xl font-jakarta font-bold text-white leading-tight">{getTitle()}</h1>
            <p className="text-[10px] md:text-xs text-slate-500 font-medium">Welcome back, {user?.fullName || 'Administrator'}</p>
          </div>
        </div>

        <div className="flex items-center gap-3 md:gap-6">
          <div className="hidden md:flex relative items-center">
            <Search className="absolute left-3 w-4 h-4 text-slate-500" />
            <input 
              type="text" 
              placeholder="Search data..." 
              className="bg-slate-900 border border-slate-800 text-sm rounded-full py-2 pl-10 pr-4 w-48 lg:w-64 focus:outline-none focus:ring-2 focus:ring-indigo-600/50 transition-all text-slate-300 placeholder:text-slate-600"
            />
          </div>
          
          <div className="flex items-center gap-2 md:gap-3">
            <button className="relative p-2 md:p-2.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-xl transition-colors group">
              <Bell className="w-4 h-4 md:w-5 md:h-5 text-slate-400 group-hover:text-indigo-400" />
              <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-rose-500 rounded-full border-2 border-slate-900"></span>
            </button>
            <div className="h-8 w-[1px] bg-slate-800 mx-1"></div>
            
            <div className="relative">
              <button 
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="flex items-center gap-2 p-1.5 md:pl-3 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-full transition-all group shadow-lg"
              >
                <span className="hidden sm:inline text-xs font-bold text-slate-400 group-hover:text-slate-200">Admin</span>
                <div className="w-7 h-7 md:w-8 md:h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white shadow-inner overflow-hidden">
                   {user?.profilePic ? (
                      <img src={user.profilePic} className="w-full h-full object-cover" />
                   ) : (
                      <UserIcon className="w-4 h-4" />
                   )}
                </div>
              </button>

              {isDropdownOpen && (
                <>
                  <div className="fixed inset-0 z-[-1]" onClick={() => setIsDropdownOpen(false)} />
                  <div className="absolute right-0 mt-3 w-56 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl p-2 animate-in fade-in zoom-in-95 duration-200">
                    <div className="p-3 border-b border-slate-800 mb-2">
                      <p className="text-xs font-bold text-white truncate">{user?.fullName}</p>
                      <p className="text-[10px] text-slate-500 font-medium">Super Admin Account</p>
                    </div>
                    <button 
                      onClick={() => { onNavigate(Page.Profile); setIsDropdownOpen(false); }}
                      className="w-full flex items-center gap-3 p-3 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition-all"
                    >
                      <UserCircle className="w-4 h-4" />
                      <span className="text-sm font-bold">My Profile</span>
                    </button>
                    <button 
                      onClick={() => { onNavigate(Page.Settings); setIsDropdownOpen(false); }}
                      className="w-full flex items-center gap-3 p-3 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition-all"
                    >
                      <SettingsIcon className="w-4 h-4" />
                      <span className="text-sm font-bold">Settings</span>
                    </button>
                    <div className="border-t border-slate-800 my-2"></div>
                    <button 
                      onClick={() => { window.location.reload(); }}
                      className="w-full flex items-center gap-3 p-3 text-rose-500 hover:bg-rose-500/10 rounded-xl transition-all"
                    >
                      <LogOut className="w-4 h-4" />
                      <span className="text-sm font-bold">Sign Out</span>
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
