import React, { useState } from 'react';
import { Settings, Shield, Bell, Database, Globe, CheckCircle2, Lock, Cloud, RefreshCcw } from 'lucide-react';

export const SettingsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('general');

  const tabs = [
    { id: 'general', label: 'General', icon: Settings },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'system', label: 'System', icon: Database },
  ];

  return (
    <div className="space-y-8 animate-in fade-in zoom-in-95 duration-700">
      <div>
        <h2 className="text-3xl font-jakarta font-extrabold text-white">System Settings</h2>
        <p className="text-slate-400 mt-1">Configure your workspace and system preferences.</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        <div className="w-full lg:w-64 flex lg:flex-col gap-2 p-1 bg-slate-900/50 border border-slate-800 rounded-2xl h-fit overflow-x-auto">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all whitespace-nowrap ${
                activeTab === tab.id ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex-1 bg-slate-900/50 border border-slate-800 p-8 rounded-[2.5rem]">
          {activeTab === 'general' && (
            <div className="space-y-8 animate-in slide-in-from-right-4 duration-500">
              <div className="flex items-center gap-4 border-b border-slate-800 pb-6">
                <div className="p-3 bg-indigo-500/10 text-indigo-500 rounded-2xl"><Globe className="w-6 h-6" /></div>
                <div>
                  <h3 className="text-xl font-bold text-white">Localization</h3>
                  <p className="text-sm text-slate-500 font-medium">Regional settings for the SMS portal.</p>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase">System Language</label>
                  <select className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-slate-300">
                    <option>English (US)</option>
                    <option>Hindi (IN)</option>
                    <option>Spanish (ES)</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase">Default Timezone</label>
                  <select className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-slate-300">
                    <option>GMT +05:30 (India)</option>
                    <option>GMT +00:00 (London)</option>
                    <option>GMT -05:00 (New York)</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase">Academic Year</label>
                  <select className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-slate-300">
                    <option>2024-2025</option>
                    <option>2023-2024</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase">Date Format</label>
                  <select className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-slate-300">
                    <option>DD/MM/YYYY</option>
                    <option>MM/DD/YYYY</option>
                  </select>
                </div>
              </div>
              <div className="pt-6 border-t border-slate-800 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="flex items-center gap-2 text-emerald-400">
                  <CheckCircle2 className="w-4 h-4" />
                  <span className="text-xs font-bold uppercase">System is Optimized</span>
                </div>
                <button className="bg-indigo-600 text-white px-6 py-2.5 rounded-xl font-bold text-sm shadow-xl shadow-indigo-600/20">Update Settings</button>
              </div>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="space-y-8 animate-in slide-in-from-right-4 duration-500">
              <div className="flex items-center gap-4 border-b border-slate-800 pb-6">
                <div className="p-3 bg-rose-500/10 text-rose-400 rounded-2xl"><Shield className="w-6 h-6" /></div>
                <div>
                  <h3 className="text-xl font-bold text-white">Security Controls</h3>
                  <p className="text-sm text-slate-500 font-medium">Manage access policies and authentication guards.</p>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-slate-950/60 border border-slate-800 rounded-2xl p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Lock className="w-5 h-5 text-indigo-400" />
                    <h4 className="text-sm font-bold text-white">PIN Rotation</h4>
                  </div>
                  <p className="text-xs text-slate-500">Last updated 12 days ago • 90-day rotation cycle</p>
                  <button className="mt-4 w-full py-2.5 rounded-xl border border-slate-800 text-sm font-bold text-slate-300 hover:text-white hover:bg-slate-800 transition-all">Rotate PIN</button>
                </div>
                <div className="bg-slate-950/60 border border-slate-800 rounded-2xl p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Shield className="w-5 h-5 text-emerald-400" />
                    <h4 className="text-sm font-bold text-white">Two-Factor Access</h4>
                  </div>
                  <p className="text-xs text-slate-500">Primary factor: Security PIN • Backup: Recovery Email</p>
                  <button className="mt-4 w-full py-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-sm font-bold text-emerald-300 hover:bg-emerald-500/20 transition-all">Enabled</button>
                </div>
              </div>
              <div className="bg-slate-950/60 border border-slate-800 rounded-2xl p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-bold text-white">Admin Session Policies</h4>
                    <p className="text-xs text-slate-500">Auto-lock after 20 minutes of inactivity.</p>
                  </div>
                  <button className="px-4 py-2 rounded-xl border border-slate-800 text-xs font-bold text-slate-300 hover:text-white hover:bg-slate-800 transition-all">Update Policy</button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="space-y-8 animate-in slide-in-from-right-4 duration-500">
              <div className="flex items-center gap-4 border-b border-slate-800 pb-6">
                <div className="p-3 bg-indigo-500/10 text-indigo-400 rounded-2xl"><Bell className="w-6 h-6" /></div>
                <div>
                  <h3 className="text-xl font-bold text-white">Notification Center</h3>
                  <p className="text-sm text-slate-500 font-medium">Select how you want to be alerted across the system.</p>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  { title: 'Attendance Alerts', desc: 'Notify when daily attendance is submitted.' },
                  { title: 'New Admissions', desc: 'Alerts for newly registered students.' },
                  { title: 'System Updates', desc: 'Maintenance and platform upgrade notices.' },
                  { title: 'Gradebook Changes', desc: 'Summary when grades are modified.' },
                ].map(item => (
                  <div key={item.title} className="bg-slate-950/60 border border-slate-800 rounded-2xl p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-sm font-bold text-white">{item.title}</h4>
                        <p className="text-xs text-slate-500 mt-1">{item.desc}</p>
                      </div>
                      <button className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest bg-indigo-500/10 text-indigo-300 border border-indigo-500/30">
                        Enabled
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'system' && (
            <div className="space-y-8 animate-in slide-in-from-right-4 duration-500">
              <div className="flex items-center gap-4 border-b border-slate-800 pb-6">
                <div className="p-3 bg-slate-800 text-slate-300 rounded-2xl"><Database className="w-6 h-6" /></div>
                <div>
                  <h3 className="text-xl font-bold text-white">System Health</h3>
                  <p className="text-sm text-slate-500 font-medium">Infrastructure readiness and storage visibility.</p>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[{ label: 'Storage', value: '68%', color: 'text-emerald-400' }, { label: 'Backups', value: '24 Hrs', color: 'text-indigo-400' }, { label: 'Latency', value: '132ms', color: 'text-amber-400' }].map(card => (
                  <div key={card.label} className="bg-slate-950/60 border border-slate-800 rounded-2xl p-6">
                    <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">{card.label}</p>
                    <p className={`text-2xl font-bold mt-3 ${card.color}`}>{card.value}</p>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-slate-950/60 border border-slate-800 rounded-2xl p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Cloud className="w-5 h-5 text-indigo-400" />
                    <h4 className="text-sm font-bold text-white">Cloud Sync</h4>
                  </div>
                  <p className="text-xs text-slate-500">Last sync completed 1 hour ago. Next sync in 3 hours.</p>
                </div>
                <div className="bg-slate-950/60 border border-slate-800 rounded-2xl p-6 flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-bold text-white">Maintenance Mode</h4>
                    <p className="text-xs text-slate-500">Scheduled for Sunday 2:00 AM.</p>
                  </div>
                  <button className="flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-800 text-xs font-bold text-slate-300 hover:text-white hover:bg-slate-800 transition-all">
                    <RefreshCcw className="w-4 h-4" />
                    Reschedule
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
