
import React, { useState } from 'react';
import { Settings, Shield, Bell, Database, Globe, CheckCircle2 } from 'lucide-react';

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
                  </select>
                </div>
              </div>
              <div className="pt-6 border-t border-slate-800 flex justify-between items-center">
                 <div className="flex items-center gap-2 text-emerald-400">
                    <CheckCircle2 className="w-4 h-4" />
                    <span className="text-xs font-bold uppercase">System is optimized</span>
                 </div>
                 <button className="bg-indigo-600 text-white px-6 py-2.5 rounded-xl font-bold text-sm shadow-xl shadow-indigo-600/20">Update General</button>
              </div>
            </div>
          )}
          {activeTab !== 'general' && (
            <div className="flex flex-col items-center justify-center py-20 opacity-40">
               <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center mb-4"><Database className="w-10 h-10" /></div>
               <p className="font-bold">Settings section coming soon...</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
