import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { LogIn, Mail, Lock, Loader2, Activity, Heart, Shield } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    try {
      const user = await login(email, password);
      if (user.role === 'SUPER_ADMIN') navigate('/admin');
      else if (user.role === 'DOCTOR') navigate('/doctor');
      else navigate('/receptionist');
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid credentials. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Panel - Branding */}
      <div className="hidden lg:flex flex-col w-5/12 bg-gradient-to-br from-indigo-900 via-indigo-800 to-violet-900 p-12 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-indigo-400/10 rounded-full blur-2xl" />
        </div>

        {/* Brand */}
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-16">
            <div className="bg-white/15 backdrop-blur-sm p-2.5 rounded-xl">
              <Activity size={24} className="text-white" />
            </div>
            <span className="text-white font-bold text-xl">HealthEase EMR</span>
          </div>

          <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
            Smarter Healthcare,<br />
            <span className="text-indigo-300">Delivered Faster.</span>
          </h1>
          <p className="text-indigo-200 text-lg leading-relaxed mb-12">
            A complete EMR platform for modern healthcare teams — schedule, track, and manage with ease.
          </p>

          {/* Feature badges */}
          <div className="space-y-3">
            {[
              { icon: <Shield size={16} />, text: 'Secure JWT-based authentication' },
              { icon: <Heart size={16} />, text: 'Real-time appointment scheduling' },
              { icon: <Activity size={16} />, text: 'Role-based access control' },
            ].map((f, i) => (
              <div key={i} className="flex items-center gap-3 text-indigo-200 text-sm">
                <div className="bg-white/10 p-1.5 rounded-lg text-indigo-300">{f.icon}</div>
                {f.text}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom credits */}
        <div className="relative z-10 mt-auto">
          <p className="text-indigo-400 text-xs">
            © 2026 HealthEase — HIPAA-compliant patient management
          </p>
        </div>
      </div>

      {/* Right Panel - Login Form */}
      <div className="flex-1 flex flex-col items-center justify-center p-8 bg-gradient-to-br from-slate-50 to-indigo-50/40">
        <div className="w-full max-w-md animate-fade-in">
          {/* Mobile Brand */}
          <div className="flex lg:hidden items-center gap-2 mb-10 justify-center">
            <div className="bg-indigo-600 p-2 rounded-xl text-white">
              <Activity size={20} />
            </div>
            <span className="font-bold text-xl text-slate-900">HealthEase EMR</span>
          </div>

          <h2 className="text-2xl font-bold text-slate-900 mb-1.5">Welcome back</h2>
          <p className="text-slate-500 text-sm mb-8">Sign in to your dashboard to continue</p>

          {error && (
            <div className="alert-error mb-6 animate-fade-in">
              <span className="w-2 h-2 bg-red-500 rounded-full flex-shrink-0" />
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="input-group">
              <label className="input-label">Email address</label>
              <div className="relative">
                <Mail size={16} className="absolute left-3.5 top-3 text-slate-400 pointer-events-none" />
                <input
                  id="email"
                  type="email"
                  required
                  className="input-field pl-10"
                  placeholder="admin@test.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div className="input-group">
              <label className="input-label">Password</label>
              <div className="relative">
                <Lock size={16} className="absolute left-3.5 top-3 text-slate-400 pointer-events-none" />
                <input
                  id="password"
                  type="password"
                  required
                  className="input-field pl-10"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="premium-btn w-full py-3 text-sm gap-2 mt-2"
            >
              {isLoading
                ? <><Loader2 size={16} className="animate-spin" /> Signing in...</>
                : <><LogIn size={16} /> Sign in to Dashboard</>
              }
            </button>
          </form>

          {/* Demo hints */}
          <div className="mt-8 p-4 rounded-xl bg-slate-100/80 border border-slate-200 space-y-2">
            <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">Demo accounts</p>
            {[
              { role: 'Admin', email: 'admin@test.com', color: 'text-violet-600' },
              { role: 'Doctor', email: 'smith@test.com', color: 'text-cyan-600' },
              { role: 'Receptionist', email: 'jane@test.com', color: 'text-emerald-600' },
            ].map((a) => (
              <button
                key={a.role}
                type="button"
                onClick={() => { setEmail(a.email); setPassword('password123'); }}
                className="flex items-center gap-2 w-full text-xs text-slate-600 hover:text-slate-900 transition-colors group"
              >
                <span className={`font-bold w-24 ${a.color}`}>{a.role}</span>
                <span className="font-mono text-slate-400 group-hover:text-slate-600">{a.email}</span>
              </button>
            ))}
            <p className="text-[10px] text-slate-400 mt-1">All use password: password123</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
