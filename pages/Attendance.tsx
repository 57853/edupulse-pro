
import React, { useState } from 'react';
import { Calendar, ChevronLeft, ChevronRight, CheckCircle2, XCircle } from 'lucide-react';
import { Student, AttendanceRecord } from '../types';

interface AttendanceProps {
  students: Student[];
  attendance: AttendanceRecord[];
  onUpdate: (date: string, studentId: string, status: 'present' | 'absent') => void;
}

export const Attendance: React.FC<AttendanceProps> = ({ students, attendance, onUpdate }) => {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

  const currentDayAttendance = attendance.find(a => a.date === selectedDate)?.records || {};

  const handleDateChange = (days: number) => {
    const d = new Date(selectedDate);
    d.setDate(d.getDate() + days);
    setSelectedDate(d.toISOString().split('T')[0]);
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-jakarta font-bold text-white">Attendance Management</h2>
          <p className="text-slate-500 text-sm">Track student presence and generate daily logs.</p>
        </div>
        <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 rounded-xl p-1 shadow-lg shadow-black/20">
          <button 
            onClick={() => handleDateChange(-1)}
            className="p-2 hover:bg-slate-800 rounded-lg text-slate-500 hover:text-white transition-all"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2 px-4 border-x border-slate-800">
            <Calendar className="w-4 h-4 text-indigo-400" />
            <input 
              type="date" 
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="bg-transparent border-none text-slate-200 text-sm focus:outline-none font-semibold cursor-pointer"
            />
          </div>
          <button 
            onClick={() => handleDateChange(1)}
            className="p-2 hover:bg-slate-800 rounded-lg text-slate-500 hover:text-white transition-all"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="bg-slate-900/40 border border-slate-800 rounded-3xl overflow-hidden backdrop-blur-sm">
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-800/50 bg-slate-900/60 p-4">
          <div className="p-4 flex flex-col items-center text-center group cursor-default">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Total Students</span>
            <span className="text-2xl font-jakarta font-bold text-white group-hover:text-indigo-400 transition-colors">{students.length}</span>
          </div>
          <div className="p-4 flex flex-col items-center text-center group cursor-default">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Present Today</span>
            <span className="text-2xl font-jakarta font-bold text-emerald-400">{Object.values(currentDayAttendance).filter(s => s === 'present').length}</span>
          </div>
          <div className="p-4 flex flex-col items-center text-center group cursor-default">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Absent Today</span>
            <span className="text-2xl font-jakarta font-bold text-rose-400">{Object.values(currentDayAttendance).filter(s => s === 'absent').length}</span>
          </div>
        </div>

        <div className="overflow-x-auto border-t border-slate-800">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-800/20">
                <th className="px-8 py-4 text-xs font-bold text-slate-400 uppercase">Student Name</th>
                <th className="px-8 py-4 text-xs font-bold text-slate-400 uppercase">Roll No</th>
                <th className="px-8 py-4 text-xs font-bold text-slate-400 uppercase">Course</th>
                <th className="px-8 py-4 text-xs font-bold text-slate-400 uppercase text-center">Status Toggle</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50">
              {students.filter(s => s.status === 'active').map((student) => {
                const status = currentDayAttendance[student.id];
                return (
                  <tr key={student.id} className="hover:bg-slate-800/20 transition-all group">
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-xs font-bold text-slate-400 group-hover:bg-indigo-500/20 group-hover:text-indigo-400 transition-colors">
                          {student.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <span className="text-sm font-semibold text-slate-200">{student.name}</span>
                      </div>
                    </td>
                    <td className="px-8 py-5 text-sm text-slate-500 font-mono">
                      {student.rollNo}
                    </td>
                    <td className="px-8 py-5 text-sm text-slate-500">
                      {student.course}
                    </td>
                    <td className="px-8 py-5">
                      <div className="flex items-center justify-center gap-3">
                        <button 
                          onClick={() => onUpdate(selectedDate, student.id, 'present')}
                          className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold transition-all border ${
                            status === 'present' 
                              ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30 ring-4 ring-emerald-500/5' 
                              : 'bg-slate-800/50 text-slate-500 border-slate-700 hover:text-slate-300'
                          }`}
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Present
                        </button>
                        <button 
                          onClick={() => onUpdate(selectedDate, student.id, 'absent')}
                          className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold transition-all border ${
                            status === 'absent' 
                              ? 'bg-rose-500/10 text-rose-400 border-rose-500/30 ring-4 ring-rose-500/5' 
                              : 'bg-slate-800/50 text-slate-500 border-slate-700 hover:text-slate-300'
                          }`}
                        >
                          <XCircle className="w-3.5 h-3.5" />
                          Absent
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
