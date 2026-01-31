
import React from 'react';
import { Award, Calculator, Info } from 'lucide-react';
import { Student, Marks } from '../types';
import { SUBJECTS } from '../constants';

interface MarksProps {
  students: Student[];
  marks: Marks[];
  onUpdate: (marks: Marks) => void;
}

export const MarksView: React.FC<MarksProps> = ({ students, marks, onUpdate }) => {
  const getStudentMarks = (id: string) => marks.find(m => m.studentId === id) || { studentId: id, math: 0, science: 0, english: 0, history: 0 };

  const calculateTotal = (m: any) => (Number(m.math) || 0) + (Number(m.science) || 0) + (Number(m.english) || 0) + (Number(m.history) || 0);
  const calculatePercentage = (m: any) => (calculateTotal(m) / 4).toFixed(1);

  const getGrade = (percentage: number) => {
    if (percentage >= 90) return { label: 'A+', color: 'text-indigo-400' };
    if (percentage >= 80) return { label: 'A', color: 'text-emerald-400' };
    if (percentage >= 70) return { label: 'B', color: 'text-amber-400' };
    if (percentage >= 60) return { label: 'C', color: 'text-slate-400' };
    return { label: 'F', color: 'text-rose-400' };
  };

  return (
    <div className="space-y-6 animate-in fade-in zoom-in-95 duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-jakarta font-bold text-white">Academic Gradebook</h2>
          <p className="text-slate-500 text-sm">Enter scores and evaluate student performance automatically.</p>
        </div>
        <div className="bg-indigo-500/10 border border-indigo-500/20 px-4 py-2 rounded-xl flex items-center gap-2">
          <Info className="w-4 h-4 text-indigo-400" />
          <span className="text-xs font-semibold text-indigo-300">Marks are calculated out of 100</span>
        </div>
      </div>

      <div className="bg-slate-900/40 border border-slate-800 rounded-3xl overflow-hidden backdrop-blur-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-800/20 border-b border-slate-800">
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase">Student</th>
                {SUBJECTS.map(subj => (
                  <th key={subj.id} className="px-6 py-4 text-xs font-bold text-slate-400 uppercase text-center">{subj.label}</th>
                ))}
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase text-center bg-slate-800/40">Evaluation</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50">
              {students.filter(s => s.status === 'active').map((student) => {
                const currentMarks = getStudentMarks(student.id);
                const perc = parseFloat(calculatePercentage(currentMarks));
                const grade = getGrade(perc);

                return (
                  <tr key={student.id} className="hover:bg-slate-800/30 transition-all">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <Award className={`w-5 h-5 ${perc > 80 ? 'text-amber-400' : 'text-slate-600'}`} />
                        <div>
                          <p className="text-sm font-semibold text-white">{student.name}</p>
                          <p className="text-[10px] text-slate-500 font-mono tracking-tighter uppercase">{student.rollNo}</p>
                        </div>
                      </div>
                    </td>
                    {SUBJECTS.map(subj => (
                      <td key={subj.id} className="px-6 py-4">
                        <div className="flex justify-center">
                          <input 
                            type="number" 
                            max="100"
                            min="0"
                            value={(currentMarks as any)[subj.id]}
                            onChange={(e) => onUpdate({ ...currentMarks, [subj.id]: parseInt(e.target.value) || 0 })}
                            className="w-16 bg-slate-800 border border-slate-700 text-center text-sm rounded-lg py-1.5 focus:outline-none focus:ring-2 focus:ring-indigo-600/50 text-slate-200 transition-all"
                          />
                        </div>
                      </td>
                    ))}
                    <td className="px-6 py-4 bg-slate-800/20">
                      <div className="flex flex-col items-center">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold text-white">{perc}%</span>
                          <span className={`text-xs font-extrabold px-1.5 py-0.5 rounded-md bg-slate-900 border border-slate-700 ${grade.color}`}>
                            {grade.label}
                          </span>
                        </div>
                        <div className="w-24 h-1 bg-slate-800 rounded-full mt-2 overflow-hidden">
                          <div className={`h-full transition-all duration-500 bg-indigo-500`} style={{ width: `${perc}%` }}></div>
                        </div>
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
