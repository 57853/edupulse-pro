
import React, { useState, useEffect } from 'react';
import { ShieldCheck, Lock, User as UserIcon, GraduationCap, ArrowRight, Mail, UserPlus, AlertCircle, CheckCircle2, KeyRound } from 'lucide-react';
import { User } from '../types';

interface LoginProps {
  onLogin: (user: User | null) => void;
}

type LoginView = 'signin' | 'signup' | 'forgot-request' | 'forgot-verify' | 'forgot-reset';

export const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [view, setView] = useState<LoginView>('signin');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    fullName: '',
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    otp: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError(null);
  };

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    setTimeout(() => {
      const users: User[] = JSON.parse(localStorage.getItem('edu_users') || '[]');
      const user = users.find(u => 
        (u.username === formData.username || u.email === formData.username) && 
        u.passwordHash === formData.password
      );

      if (user) {
        onLogin(user);
      } else {
        setError('Invalid username or password. Please try again.');
        setIsLoading(false);
      }
    }, 1000);
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      setIsLoading(false);
      return;
    }

    setTimeout(() => {
      const users: User[] = JSON.parse(localStorage.getItem('edu_users') || '[]');
      
      if (users.some(u => u.username === formData.username)) {
        setError('Username already exists');
        setIsLoading(false);
        return;
      }

      if (users.some(u => u.email === formData.email)) {
        setError('Email already registered');
        setIsLoading(false);
        return;
      }

      const newUser: User = {
        id: Math.random().toString(36).substr(2, 9),
        fullName: formData.fullName,
        username: formData.username,
        email: formData.email,
        passwordHash: formData.password,
        createdAt: new Date().toISOString()
      };

      localStorage.setItem('edu_users', JSON.stringify([...users, newUser]));
      
      setSuccess('Account created successfully! Please sign in.');
      setView('signin');
      setIsLoading(false);
      setFormData({ ...formData, password: '', confirmPassword: '' });
    }, 1200);
  };

  /**
   * FORGOT PASSWORD FLOW - FIX FOR HANGING LOADING STATE
   */
  const handleForgotRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setSuccess(null);

    // Create a controller to handle request timeouts
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 15000); // 15 second timeout

    try {
      const response = await fetch('send_otp.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: formData.email }),
        signal: controller.signal
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        throw new Error(`Server responded with ${response.status}: ${response.statusText}`);
      }

      const result = await response.json();

      if (result.success) {
        setSuccess(`A security code has been sent to your email. Please check your inbox.`);
        setView('forgot-verify');
      } else {
        setError(result.error || 'Identity verification failed.');
      }
    } catch (err: any) {
      if (err.name === 'AbortError') {
        setError('The request timed out. Please check your internet connection or server SMTP settings.');
      } else {
        console.error('Request failed:', err);
        setError('The server could not be reached. Please ensure your backend PHP environment is running.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleForgotVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('verify_otp.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: formData.email, otp: formData.otp })
      });

      const result = await response.json();

      if (result.success) {
        setSuccess('Identity verified! Please update your security pin.');
        setView('forgot-reset');
      } else {
        setError(result.error || 'Invalid verification code.');
      }
    } catch (err) {
      setError('Communication error. Please try again later.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleForgotReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    if (formData.password !== formData.confirmPassword) {
      setError('Security pins do not match');
      setIsLoading(false);
      return;
    }

    try {
      const response = await fetch('reset_password.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: formData.email, password: formData.password, otp: formData.otp })
      });

      const result = await response.json();

      if (result.success) {
        setSuccess('Security pin updated successfully. Please sign in.');
        setView('signin');
        setFormData({ ...formData, password: '', confirmPassword: '', otp: '' });
      } else {
        setError(result.error || 'Failed to update security pin.');
      }
    } catch (err) {
      setError('An error occurred during the reset process.');
    } finally {
      setIsLoading(false);
    }
  };

  const renderForm = () => {
    switch (view) {
      case 'signin':
        return (
          <form onSubmit={handleSignIn} className="space-y-5">
            <div className="space-y-1 animate-in slide-in-from-left-4 duration-300">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Username or Email</label>
              <div className="relative group">
                <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-600 group-focus-within:text-indigo-400 transition-colors" />
                <input 
                  required name="username" type="text" value={formData.username} onChange={handleChange}
                  placeholder="Admin ID"
                  className="w-full bg-slate-950 border border-slate-800 rounded-2xl py-3.5 pl-12 pr-4 text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-600/50 transition-all text-sm"
                />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between items-center ml-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Security Pin</label>
                <button 
                  type="button" 
                  onClick={() => { setView('forgot-request'); setError(null); setSuccess(null); }}
                  className="text-[10px] font-bold text-indigo-400 hover:underline"
                >
                  Forgot?
                </button>
              </div>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-600 group-focus-within:text-indigo-400 transition-colors" />
                <input 
                  required name="password" type="password" value={formData.password} onChange={handleChange}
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
                  Initialize Session
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>
        );

      case 'signup':
        return (
          <form onSubmit={handleSignUp} className="space-y-5">
            <div className="space-y-1 animate-in slide-in-from-left-4 duration-300">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Full Name</label>
              <div className="relative group">
                <UserPlus className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-600 group-focus-within:text-indigo-400 transition-colors" />
                <input 
                  required name="fullName" type="text" value={formData.fullName} onChange={handleChange}
                  placeholder="John Doe"
                  className="w-full bg-slate-950 border border-slate-800 rounded-2xl py-3.5 pl-12 pr-4 text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-600/50 transition-all text-sm"
                />
              </div>
            </div>

            <div className="space-y-1 animate-in slide-in-from-left-4 duration-300">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Username</label>
              <div className="relative group">
                <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-600 group-focus-within:text-indigo-400 transition-colors" />
                <input 
                  required name="username" type="text" value={formData.username} onChange={handleChange}
                  placeholder="johndoe123"
                  className="w-full bg-slate-950 border border-slate-800 rounded-2xl py-3.5 pl-12 pr-4 text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-600/50 transition-all text-sm"
                />
              </div>
            </div>

            <div className="space-y-1 animate-in slide-in-from-right-4 duration-300">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Official Email</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-600 group-focus-within:text-indigo-400 transition-colors" />
                <input 
                  required name="email" type="email" value={formData.email} onChange={handleChange}
                  placeholder="john@edupulse.com"
                  className="w-full bg-slate-950 border border-slate-800 rounded-2xl py-3.5 pl-12 pr-4 text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-600/50 transition-all text-sm"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Security Pin</label>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-600 group-focus-within:text-indigo-400 transition-colors" />
                <input 
                  required name="password" type="password" value={formData.password} onChange={handleChange}
                  placeholder="••••••••"
                  className="w-full bg-slate-950 border border-slate-800 rounded-2xl py-3.5 pl-12 pr-4 text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-600/50 transition-all text-sm"
                />
              </div>
            </div>

            <div className="space-y-1 animate-in slide-in-from-bottom-4 duration-300">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Confirm Pin</label>
              <div className="relative group">
                <ShieldCheck className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-600 group-focus-within:text-indigo-400 transition-colors" />
                <input 
                  required name="confirmPassword" type="password" value={formData.confirmPassword} onChange={handleChange}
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
                  Create Authority Account
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>
        );

      case 'forgot-request':
        return (
          <form onSubmit={handleForgotRequest} className="space-y-5 animate-in fade-in duration-500">
            <div className="text-center mb-4">
              <h3 className="text-xl font-bold text-white">Identity Recovery</h3>
              <p className="text-xs text-slate-500 mt-1">A secure verification code will be sent to your email.</p>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Registered Email</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-600 group-focus-within:text-indigo-400 transition-colors" />
                <input 
                  required name="email" type="email" value={formData.email} onChange={handleChange}
                  placeholder="john@edupulse.com"
                  className="w-full bg-slate-950 border border-slate-800 rounded-2xl py-3.5 pl-12 pr-4 text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-600/50 transition-all text-sm"
                />
              </div>
            </div>
            <button 
              type="submit" 
              disabled={isLoading}
              className="w-full bg-indigo-600 hover:bg-indigo-500 text-white py-4 rounded-2xl font-bold transition-all shadow-xl shadow-indigo-600/20 flex items-center justify-center gap-2 group"
            >
              {isLoading ? <div className="w-5 h-5 border-2 border-slate-400 border-t-white rounded-full animate-spin"></div> : 'Send Security OTP'}
            </button>
            <button 
              type="button" 
              onClick={() => { setView('signin'); setError(null); setSuccess(null); }}
              className="w-full text-xs font-bold text-slate-500 hover:text-white transition-colors"
            >
              Back to Portal Access
            </button>
          </form>
        );

      case 'forgot-verify':
        return (
          <form onSubmit={handleForgotVerify} className="space-y-5 animate-in slide-in-from-right-4 duration-500">
            <div className="text-center mb-4">
              <h3 className="text-xl font-bold text-white">Security Verification</h3>
              <p className="text-xs text-slate-500 mt-1">Please enter the unique code received in your inbox.</p>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Unique Security OTP</label>
              <div className="relative group">
                <KeyRound className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-600 group-focus-within:text-indigo-400 transition-colors" />
                <input 
                  required name="otp" type="text" maxLength={6} value={formData.otp} onChange={handleChange}
                  placeholder="000000"
                  className="w-full bg-slate-950 border border-slate-800 rounded-2xl py-3.5 pl-12 pr-4 text-center tracking-[0.5em] text-indigo-400 font-mono font-bold focus:outline-none focus:ring-2 focus:ring-indigo-600/50 transition-all text-lg"
                />
              </div>
            </div>
            <button 
              type="submit" 
              disabled={isLoading}
              className="w-full bg-indigo-600 hover:bg-indigo-500 text-white py-4 rounded-2xl font-bold transition-all shadow-xl shadow-indigo-600/20 flex items-center justify-center gap-2"
            >
              {isLoading ? <div className="w-5 h-5 border-2 border-slate-400 border-t-white rounded-full animate-spin"></div> : 'Confirm Verification'}
            </button>
            <button 
              type="button" 
              onClick={() => { setView('forgot-request'); setError(null); setSuccess(null); }}
              className="w-full text-xs font-bold text-slate-500 hover:text-white transition-colors"
            >
              Didn't receive? Resend.
            </button>
          </form>
        );

      case 'forgot-reset':
        return (
          <form onSubmit={handleForgotReset} className="space-y-5 animate-in slide-in-from-bottom-4 duration-500">
            <div className="text-center mb-4">
              <h3 className="text-xl font-bold text-white">Update Authority Pin</h3>
              <p className="text-xs text-slate-500 mt-1">Set a new secure access code for your admin profile.</p>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">New Access Pin</label>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-600 group-focus-within:text-indigo-400 transition-colors" />
                <input 
                  required name="password" type="password" value={formData.password} onChange={handleChange}
                  placeholder="••••••••"
                  className="w-full bg-slate-950 border border-slate-800 rounded-2xl py-3.5 pl-12 pr-4 text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-600/50 transition-all text-sm"
                />
              </div>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Confirm New Pin</label>
              <div className="relative group">
                <ShieldCheck className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-600 group-focus-within:text-indigo-400 transition-colors" />
                <input 
                  required name="confirmPassword" type="password" value={formData.confirmPassword} onChange={handleChange}
                  placeholder="••••••••"
                  className="w-full bg-slate-950 border border-slate-800 rounded-2xl py-3.5 pl-12 pr-4 text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-600/50 transition-all text-sm"
                />
              </div>
            </div>
            <button 
              type="submit" 
              disabled={isLoading}
              className="w-full bg-indigo-600 hover:bg-indigo-500 text-white py-4 rounded-2xl font-bold transition-all shadow-xl shadow-indigo-600/20 flex items-center justify-center gap-2"
            >
              {isLoading ? <div className="w-5 h-5 border-2 border-slate-400 border-t-white rounded-full animate-spin"></div> : 'Secure Access Pin'}
            </button>
          </form>
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6 relative overflow-hidden font-jakarta">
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
          {(view === 'signin' || view === 'signup') && (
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
          )}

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
