import React, { useState } from 'react';
import { ShieldCheck, Lock, User as UserIcon, GraduationCap, ArrowRight, AlertCircle, CheckCircle2 } from 'lucide-react';
import { User } from '../types';

interface LoginProps {
  onLogin: (user: User | null) => void;
}

type LoginView = 'signin' | 'signup';

export const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [view, setView] = useState<LoginView>('signin');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    adminId: '',
    pin: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError(null);
  };

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    setTimeout(() => {
      const users: User[] = JSON.parse(localStorage.getItem('edu_users') || '[]');
      const user = users.find(u => u.username === formData.adminId && u.passwordHash === formData.pin);

      if (user) {
        onLogin(user);
      } else {
        setError('Invalid Admin ID or Security PIN. Please try again.');
        setIsLoading(false);
      }
    }, 800);
  };

  const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    setTimeout(() => {
      const users: User[] = JSON.parse(localStorage.getItem('edu_users') || '[]');
      if (users.some(u => u.username === formData.adminId)) {
        setError('Admin ID already exists. Please choose another.');
        setIsLoading(false);
        return;
      }

      const newUser: User = {
        id: Math.random().toString(36).substr(2, 9),
        fullName: formData.adminId || 'Administrator',
        username: formData.adminId,
        email: `${formData.adminId}@edupulse.local`,
        passwordHash: formData.pin,
        createdAt: new Date().toISOString()
      };

      localStorage.setItem('edu_users', JSON.stringify([...users, newUser]));
      setSuccess('Account provisioned. Please sign in to initialize your session.');
      setView('signin');
      setIsLoading(false);
    }, 900);
  };

  const renderForm = () => {
    const isSignIn = view === 'signin';

    return (
      <form onSubmit={isSignIn ? handleSignIn : handleSignUp} className="space-y-5">
        <div className="space-y-1 animate-in slide-in-from-left-4 duration-300">
          <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Admin ID</label>
          <div className="relative group">
            <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-600 group-focus-within:text-indigo-400 transition-colors" />
            <input 
              required
              name="adminId"
              type="text"
              value={formData.adminId}
              onChange={handleChange}
              placeholder="edupulse-admin"
              className="w-full bg-slate-950 border border-slate-800 rounded-2xl py-3.5 pl-12 pr-4 text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-600/50 transition-all text-sm"
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Security PIN</label>
          <div className="relative group">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-600 group-focus-within:text-indigo-400 transition-colors" />
            <input 
              required
              name="pin"
              type="password"
              value={formData.pin}
              onChange={handleChange}
              placeholder="••••••••"
              className="w-full bg-slate-950 border border-slate-800 rounded-2xl py-3.5 pl-12 pr-4 text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-600/50 transition-all text-sm"
            />
          </div>
        </div>

        <button 
          type="submit" 
          disabled={isLoading}
          className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 disabled:cursor-not-allowed text-white py-4 rounded-2xl font-bold transition-all shadow-xl shadow-indigo-600/20 flex items-center justify-center gap-2 group mt-4"
        >
          {isLoading ? (
            <div className="w-5 h-5 border-2 border-slate-400 border-t-white rounded-full animate-spin"></div>
          ) : (
            <>
              {isSignIn ? 'Initialize Session' : 'Create Authority Account'}
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </>
          )}
        </button>
      </form>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center p-6 relative overflow-hidden font-jakarta">
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/10 blur-[120px] rounded-full animate-pulse"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/10 blur-[120px] rounded-full animate-pulse delay-700"></div>

      <div className="w-full max-w-md z-10">
        <div className="text-center mb-8">
          <div className="inline-flex p-4 bg-indigo-600 rounded-3xl shadow-2xl shadow-indigo-600/40 mb-6 group transition-all hover:scale-105">
            <GraduationCap className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-extrabold text-white tracking-tight">EduPulse<span className="text-indigo-500">Pro</span></h1>
          <p className="text-slate-500 mt-2 font-medium">Enterprise Student Management System</p>
        </div>

        <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800/80 p-8 rounded-[2.5rem] shadow-2xl transition-all duration-500">
          <div className="flex bg-slate-950/50 p-1 rounded-2xl mb-8 border border-slate-800">
            <button 
              onClick={() => { setView('signin'); setError(null); setSuccess(null); }}
              className={`flex-1 py-2.5 rounded-xl text-sm font-bold transition-all ${view === 'signin' ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-500 hover:text-slate-300'}`}
            >
              Sign In
            </button>
            <button 
              onClick={() => { setView('signup'); setError(null); setSuccess(null); }}
              className={`flex-1 py-2.5 rounded-xl text-sm font-bold transition-all ${view === 'signup' ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-500 hover:text-slate-300'}`}
            >
              Sign Up
            </button>
          </div>

          {renderForm()}

          <div className="mt-6 space-y-4">
            {error && (
              <div className="bg-rose-500/10 border border-rose-500/20 p-3 rounded-xl flex items-center gap-3 animate-in fade-in duration-300">
                <AlertCircle className="w-5 h-5 text-rose-500 shrink-0" />
                <p className="text-[11px] font-bold text-rose-400 leading-tight">{error}</p>
              </div>
            )}

            {success && (
              <div className="bg-emerald-500/10 border border-emerald-500/20 p-3 rounded-xl flex items-center gap-3 animate-in fade-in duration-300">
                <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                <p className="text-[11px] font-bold text-emerald-400 leading-tight">{success}</p>
              </div>
            )}
          </div>

          <div className="mt-8 pt-6 border-t border-slate-800 text-center">
            <p className="text-[10px] text-slate-600 uppercase font-bold tracking-[0.2em]">Secure Session Protocol v5.0</p>
          </div>
        </div>

        <p className="text-center mt-8 text-slate-600 text-[10px] font-medium uppercase tracking-widest">
          © 2024 EduPulse Infrastructure • Managed by Dept. of Admin
        </p>
      </div>
    </div>
  );
};
