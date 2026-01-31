
import React, { useState } from 'react';
import { UserPlus, Hash, Mail, X } from 'lucide-react';
import { Student } from '../types';
import { COURSES } from '../constants';

interface StudentModalProps {
  onClose: () => void;
  onSubmit: (student: Student) => void;
}

export const StudentModal: React.FC<StudentModalProps> = ({ onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    rollNo: 'EP-' + Math.floor(Math.random() * 9000 + 1000),
    course: COURSES[0],
    status: 'active' as const
  });

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-300">
      <div className="bg-slate-900 w-full max-w-lg border border-slate-800 rounded-[2.5rem] overflow-hidden shadow-2xl">
        <div className="p-8 border-b border-slate-800 flex justify-between items-center">
          <div>
            <h3 className="text-2xl font-jakarta font-bold text-white">New Student Admission</h3>
            <p className="text-slate-500 text-sm mt-1">Enroll a new scholar into the system.</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-800 rounded-full text-slate-500"><X /></button>
        </div>
        <form onSubmit={(e) => {
          e.preventDefault();
          onSubmit({
            ...formData,
            id: Math.random().toString(36).substr(2, 9),
            joinDate: new Date().toISOString().split('T')[0]
          });
        }} className="p-8 space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Full Name</label>
              <div className="relative">
                <UserPlus className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-600" />
                <input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full bg-slate-950 border border-slate-800 rounded-2xl py-3 pl-11 pr-4 text-sm text-slate-200 focus:ring-2 focus:ring-indigo-600/50" />
              </div>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Roll ID</label>
              <div className="relative">
                <Hash className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-600" />
                <input required type="text" value={formData.rollNo} readOnly className="w-full bg-slate-800 border border-slate-800 rounded-2xl py-3 pl-11 pr-4 text-sm text-slate-400 cursor-not-allowed" />
              </div>
            </div>
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Academic Email</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-600" />
              <input required type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full bg-slate-950 border border-slate-800 rounded-2xl py-3 pl-11 pr-4 text-sm text-slate-200" />
            </div>
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Course Assignment</label>
            <select value={formData.course} onChange={e => setFormData({...formData, course: e.target.value})} className="w-full bg-slate-950 border border-slate-800 rounded-2xl py-3 px-4 text-sm text-slate-200">
              {COURSES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div className="flex gap-4 pt-4">
            <button type="button" onClick={onClose} className="flex-1 py-3 text-sm font-bold text-slate-400 border border-slate-800 rounded-2xl hover:bg-slate-800 transition-all">Discard</button>
            <button type="submit" className="flex-1 py-3 text-sm font-bold text-white bg-indigo-600 rounded-2xl hover:bg-indigo-500 shadow-xl shadow-indigo-600/20 transition-all">Confirm Admission</button>
          </div>
        </form>
      </div>
    </div>
  );
};
