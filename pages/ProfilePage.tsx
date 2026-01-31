
import React, { useState } from 'react';
import { Camera, Save, User as UserIcon, Mail, Phone, Calendar, Info } from 'lucide-react';
import { User } from '../types';

interface ProfilePageProps {
  user: User;
  onUpdate: (user: User) => void;
}

export const ProfilePage: React.FC<ProfilePageProps> = ({ user, onUpdate }) => {
  const [editData, setEditData] = useState<User>(user);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdate(editData);
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-6 duration-700">
      <div className="relative">
        <div className="h-48 w-full bg-gradient-to-r from-indigo-900 to-slate-900 rounded-[2.5rem] border border-slate-800 shadow-inner"></div>
        <div className="absolute -bottom-12 left-12 flex items-end gap-6">
          <div className="relative group">
            <div className="w-32 h-32 rounded-[2rem] bg-slate-950 border-4 border-slate-950 shadow-2xl overflow-hidden">
               {editData.profilePic ? (
                  <img src={editData.profilePic} className="w-full h-full object-cover" />
               ) : (
                  <div className="w-full h-full flex items-center justify-center bg-indigo-600 text-white text-4xl font-bold">
                     {editData.fullName.charAt(0)}
                  </div>
               )}
            </div>
            <button className="absolute bottom-2 right-2 p-2 bg-indigo-600 text-white rounded-xl shadow-lg opacity-0 group-hover:opacity-100 transition-opacity">
              <Camera className="w-4 h-4" />
            </button>
          </div>
          <div className="mb-4">
            <h2 className="text-3xl font-extrabold text-white">{editData.fullName}</h2>
            <p className="text-slate-400 font-medium">@{editData.username} • Super Administrator</p>
          </div>
        </div>
      </div>

      <div className="pt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-slate-900/50 border border-slate-800 p-8 rounded-[2.5rem]">
            <h3 className="text-xl font-bold text-white mb-6">Personal Information</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Full Identity</label>
                  <input type="text" value={editData.fullName} onChange={e => setEditData({...editData, fullName: e.target.value})} className="w-full bg-slate-950 border border-slate-800 rounded-2xl py-3 px-4 text-sm text-slate-200" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Contact Email</label>
                  <input type="email" value={editData.email} onChange={e => setEditData({...editData, email: e.target.value})} className="w-full bg-slate-950 border border-slate-800 rounded-2xl py-3 px-4 text-sm text-slate-200" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Phone Number</label>
                  <input type="tel" value={editData.phone || ''} placeholder="+1 (555) 000-0000" onChange={e => setEditData({...editData, phone: e.target.value})} className="w-full bg-slate-950 border border-slate-800 rounded-2xl py-3 px-4 text-sm text-slate-200" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Birth Date</label>
                  <input type="date" value={editData.dob || ''} onChange={e => setEditData({...editData, dob: e.target.value})} className="w-full bg-slate-950 border border-slate-800 rounded-2xl py-3 px-4 text-sm text-slate-200" />
                </div>
              </div>
              <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Biography / Note</label>
                  <textarea rows={3} value={editData.bio || ''} onChange={e => setEditData({...editData, bio: e.target.value})} className="w-full bg-slate-950 border border-slate-800 rounded-2xl py-3 px-4 text-sm text-slate-200 resize-none" placeholder="A brief description about your role..."></textarea>
              </div>
              <div className="flex items-center justify-between pt-4">
                {success && <p className="text-emerald-400 text-xs font-bold animate-pulse">Changes saved successfully!</p>}
                <button type="submit" className="ml-auto bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-3 rounded-2xl font-bold flex items-center gap-2 shadow-xl shadow-indigo-600/20 transition-all">
                  <Save className="w-4 h-4" />
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
        <div className="space-y-6">
          <div className="bg-slate-900/50 border border-slate-800 p-8 rounded-[2.5rem]">
            <h3 className="text-lg font-bold text-white mb-4">Account Stats</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-indigo-500/5 border border-indigo-500/10 rounded-xl">
                 <span className="text-xs text-indigo-300 font-bold uppercase">Role</span>
                 <span className="text-xs text-white font-bold">Admin</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-slate-950/50 border border-slate-800 rounded-xl">
                 <span className="text-xs text-slate-500 font-bold uppercase">Created</span>
                 <span className="text-xs text-white font-bold">{new Date(user.createdAt).toLocaleDateString()}</span>
              </div>
            </div>
          </div>
          <div className="bg-rose-500/5 border border-rose-500/10 p-8 rounded-[2.5rem]">
            <h3 className="text-lg font-bold text-rose-400 mb-2">Security Zone</h3>
            <p className="text-xs text-slate-500 mb-6">Manage high-security settings and password resets.</p>
            <button className="w-full py-3 bg-slate-950 text-rose-400 border border-rose-500/20 rounded-xl text-xs font-bold hover:bg-rose-500/10 transition-all">Change Secret Pin</button>
          </div>
        </div>
      </div>
    </div>
  );
};
