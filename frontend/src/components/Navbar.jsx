import React from 'react';
import { useAuth } from '../context/AuthContext';
import { LogOut, Activity, User, ChevronRight } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

const roleConfig = {
  SUPER_ADMIN: { label: 'Admin Portal', color: 'from-violet-600 to-indigo-600' },
  DOCTOR: { label: 'Doctor Portal', color: 'from-cyan-600 to-blue-600' },
  RECEPTIONIST: { label: 'Receptionist', color: 'from-emerald-600 to-teal-600' },
};

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  if (!user) return null;

  const config = roleConfig[user.role] || { label: 'Portal', color: 'from-indigo-600 to-violet-600' };

  return (
    <header className="sticky top-0 z-50 mb-6">
      <div className="mx-4 mt-4">
        <nav className="glass-card px-5 py-3">
          <div className="flex items-center justify-between gap-4">
            {/* Brand */}
            <div className="flex items-center gap-3">
              <div className={`bg-gradient-to-br ${config.color} p-2 rounded-xl text-white shadow-lg`}>
                <Activity size={20} strokeWidth={2.5} />
              </div>
              <div>
                <div className="flex items-baseline gap-2">
                  <span className="font-bold text-slate-900 text-lg leading-none">HealthEase</span>
                  <span className={`text-[10px] font-bold uppercase tracking-widest bg-gradient-to-r ${config.color} bg-clip-text text-transparent`}>
                    {config.label}
                  </span>
                </div>
              </div>
            </div>

            {/* Right side */}
            <div className="flex items-center gap-3">
              {/* User Info */}
              <div className="hidden md:flex items-center gap-3 pl-4 border-l border-slate-200">
                <div className="text-right">
                  <p className="text-sm font-semibold text-slate-900 leading-tight">{user.name}</p>
                  <p className="text-xs text-slate-400">{user.email}</p>
                </div>
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center text-slate-600 flex-shrink-0">
                  <User size={18} />
                </div>
              </div>

              {/* Logout */}
              <button
                onClick={logout}
                className="flex items-center gap-2 text-xs font-semibold text-slate-500 hover:text-red-600 transition-colors px-3 py-2 rounded-lg hover:bg-red-50"
              >
                <LogOut size={15} />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
