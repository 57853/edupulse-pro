
import React from 'react';
import { Users, GraduationCap, CheckCircle, TrendingUp, FileDown, ArrowUpRight, ArrowDownRight, Clock } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Student, AttendanceRecord } from '../types';

interface DashboardProps {
  students: Student[];
  attendance: AttendanceRecord[];
  onNewAdmission: () => void;
}

const data = [
  { name: 'Mon', count: 45 },
  { name: 'Tue', count: 52 },
  { name: 'Wed', count: 48 },
  { name: 'Thu', count: 61 },
  { name: 'Fri', count: 55 },
  { name: 'Sat', count: 32 },
  { name: 'Sun', count: 41 },
];

const systemActivity = [
  { id: 'ACT-1024', action: 'New student registered', owner: 'Alex Thompson', time: '2 hours ago', status: 'Completed' },
  { id: 'ACT-1025', action: 'Attendance sync', owner: 'Faculty CSE', time: '4 hours ago', status: 'Synced' },
  { id: 'ACT-1026', action: 'Gradebook export', owner: 'Sarah Jenkins', time: 'Yesterday', status: 'Queued' },
  { id: 'ACT-1027', action: 'Security audit', owner: 'System', time: '2 days ago', status: 'Verified' },
];

export const Dashboard: React.FC<DashboardProps> = ({ students, attendance, onNewAdmission }) => {
  const courses = Array.from(new Set(students.map(s => s.course))).length;

  const handleDownloadReport = () => {
    const headers = ["ID", "Name", "Email", "Roll No", "Course", "Status", "Join Date"];
    const rows = students.map(s => [
      s.id, s.name, s.email, s.rollNo, s.course, s.status, s.joinDate
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map(r => r.join(","))
    ].join("\n");

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `EduPulse_Report_${new Date().toLocaleDateString()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const stats = [
    { label: 'Total Students', value: students.length, icon: Users, trend: '+12%', isUp: true },
    { label: 'Courses Offered', value: courses || 0, icon: GraduationCap, trend: '+2', isUp: true },
    { label: 'Avg Attendance', value: '94.2%', icon: CheckCircle, trend: '-0.5%', isUp: false },
    { label: 'Performance', value: '88.4', icon: TrendingUp, trend: '+4.2%', isUp: true },
  ];

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-900 border border-slate-800 p-3 rounded-xl shadow-2xl">
          <p className="text-sm font-bold text-white">{label}</p>
          <p className="text-xs text-indigo-400 font-medium">count : {payload[0].value}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-4xl font-jakarta font-extrabold text-white tracking-tight">System Insights</h2>
          <p className="text-slate-400 mt-2 text-base font-medium">Monitor your institution's health at a glance.</p>
        </div>
        <div className="flex items-center gap-4">
          <button 
            onClick={handleDownloadReport}
            className="bg-slate-900/40 text-slate-300 border border-slate-800 px-6 py-3 rounded-2xl text-sm font-bold hover:bg-slate-800 transition-all flex items-center gap-2 group backdrop-blur-sm"
          >
            <FileDown className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
            Download Report
          </button>
          <button 
            onClick={onNewAdmission}
            className="bg-indigo-600 text-white px-7 py-3 rounded-2xl text-sm font-bold hover:bg-indigo-500 transition-all shadow-[0_0_25px_-5px_rgba(79,70,229,0.5)] active:scale-95"
          >
            New Admission
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-slate-900/40 border border-slate-800/60 p-6 rounded-[2rem] relative group overflow-hidden hover:border-indigo-500/50 transition-all duration-500 backdrop-blur-sm">
            <div className="flex items-start justify-between relative z-10">
              <div className="p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800 group-hover:border-indigo-500/30 transition-colors">
                <stat.icon className="w-6 h-6 text-indigo-400" />
              </div>
              <div className={`flex items-center gap-1 text-xs font-bold ${stat.isUp ? 'text-emerald-400' : 'text-rose-400'}`}>
                {stat.trend} {stat.isUp ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
              </div>
            </div>
            <div className="mt-8 relative z-10">
              <h3 className="text-4xl font-jakarta font-extrabold text-white tracking-tighter">{stat.value}</h3>
              <p className="text-sm text-slate-500 font-bold mt-1.5 uppercase tracking-wider">{stat.label}</p>
            </div>
            {/* Watermark Icon */}
            <stat.icon className="absolute -bottom-6 -right-6 w-32 h-32 text-slate-800/10 -rotate-12 transition-transform group-hover:scale-110 duration-700 pointer-events-none" />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
         <div className="lg:col-span-8 bg-slate-900/40 border border-slate-800/60 p-8 rounded-[2.5rem] backdrop-blur-sm">
            <div className="flex items-center justify-between mb-10">
              <h3 className="text-xl font-jakarta font-bold text-white tracking-tight">Registration Trend</h3>
              <select className="bg-slate-950 border border-slate-800 text-xs font-bold text-slate-400 rounded-xl px-4 py-2 focus:outline-none focus:ring-1 focus:ring-indigo-500/50">
                <option>Last 7 days</option>
                <option>Last 30 days</option>
              </select>
            </div>
            <div className="h-[320px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{fill: '#64748b', fontSize: 13, fontWeight: 600}} 
                    dy={10}
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{fill: '#64748b', fontSize: 13, fontWeight: 600}} 
                  />
                  <Tooltip cursor={{fill: '#1e293b'}} content={<CustomTooltip />} />
                  <Bar dataKey="count" radius={[8, 8, 0, 0]} barSize={40}>
                    {data.map((entry, index) => (
                      <Cell 
                        key={`cell-${index}`} 
                        fill={entry.name === 'Mon' ? '#f8fafc' : '#6366f1'} 
                        fillOpacity={entry.name === 'Mon' ? 0.9 : 0.8}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
         </div>

         <div className="lg:col-span-4 bg-slate-900/40 border border-slate-800/60 p-8 rounded-[2.5rem] backdrop-blur-sm">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-jakarta font-bold text-white tracking-tight">System Activity</h3>
              <button className="text-xs font-bold text-indigo-400 hover:text-indigo-300 transition-colors">View All</button>
            </div>
            <div className="overflow-hidden rounded-2xl border border-slate-800/60 bg-slate-950/40">
              <table className="w-full text-left">
                <thead className="bg-slate-900/60">
                  <tr>
                    <th className="px-4 py-3 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Activity</th>
                    <th className="px-4 py-3 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Owner</th>
                    <th className="px-4 py-3 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Time</th>
                    <th className="px-4 py-3 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70">
                  {systemActivity.map(item => (
                    <tr key={item.id} className="hover:bg-slate-900/60 transition-colors">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
                            <CheckCircle className="w-4 h-4 text-indigo-400" />
                          </div>
                          <div>
                            <p className="text-xs font-bold text-white">{item.action}</p>
                            <p className="text-[10px] text-slate-500 font-medium">{item.id}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-xs font-semibold text-slate-300">{item.owner}</td>
                      <td className="px-4 py-3 text-xs text-slate-500">
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="w-3 h-3" />
                          {item.time}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide">
                          {item.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
         </div>
      </div>
    </div>
  );
};
