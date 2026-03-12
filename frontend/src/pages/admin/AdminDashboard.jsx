import React, { useState, useEffect } from 'react';
import axiosInstance from '../../api/axiosInstance';
import AdminLayout from './AdminLayout';
import { Users, Stethoscope, CalendarCheck, Activity, Wifi, WifiOff } from 'lucide-react';

const StatCard = ({ title, value, icon, gradient, change, changeColor }) => (
  <div className="glass-card p-6 relative overflow-hidden group hover:-translate-y-0.5 transition-all duration-200">
    <div className="absolute top-0 right-0 w-24 h-24 rounded-full -mr-8 -mt-8 opacity-10 group-hover:opacity-20 transition-opacity"
      style={{ background: gradient }} />
    <div className="flex items-start gap-4">
      <div className="p-3 rounded-xl text-white flex-shrink-0" style={{ background: gradient }}>
        {React.cloneElement(icon, { size: 20, strokeWidth: 2 })}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider truncate">{title}</p>
        <p className="text-2xl font-bold text-slate-900 mt-0.5">{value}</p>
        {change && <p className={`text-xs font-medium mt-0.5 ${changeColor ?? 'text-emerald-600'}`}>{change}</p>}
      </div>
    </div>
  </div>
);

const SystemHealthCard = ({ status }) => {
  const isOptimal = status === 'Optimal';
  return (
    <div className="glass-card p-6 relative overflow-hidden group hover:-translate-y-0.5 transition-all duration-200">
      <div className="absolute top-0 right-0 w-24 h-24 rounded-full -mr-8 -mt-8 opacity-10 group-hover:opacity-20 transition-opacity"
        style={{ background: 'linear-gradient(135deg,#06b6d4,#0891b2)' }} />
      <div className="flex items-start gap-4">
        <div className="p-3 rounded-xl text-white flex-shrink-0" style={{ background: 'linear-gradient(135deg,#06b6d4,#0891b2)' }}>
          <Activity size={20} strokeWidth={2} />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">System Health</p>
          <div className="flex items-center gap-2 mt-0.5">
            <span className="relative flex h-2.5 w-2.5 flex-shrink-0">
              <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${isOptimal ? 'bg-emerald-400' : 'bg-red-400'}`} />
              <span className={`relative inline-flex rounded-full h-2.5 w-2.5 ${isOptimal ? 'bg-emerald-500' : 'bg-red-500'}`} />
            </span>
            <p className="text-2xl font-bold text-slate-900">{status ?? '…'}</p>
          </div>
          <div className="flex items-center gap-1.5 mt-0.5">
            {isOptimal
              ? <><Wifi size={11} className="text-emerald-500" /><p className="text-xs font-medium text-emerald-600">All systems online</p></>
              : <><WifiOff size={11} className="text-red-500" /><p className="text-xs font-medium text-red-500">DB connection issue</p></>
            }
          </div>
        </div>
      </div>
    </div>
  );
};

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axiosInstance.get('/stats')
      .then(({ data }) => setStats(data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const v = (key) => loading ? '…' : (stats?.[key] ?? '—');

  return (
    <AdminLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Admin Overview</h1>
        <p className="text-sm text-slate-400 mt-0.5">Monitor clinic health and key metrics at a glance.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
        <StatCard
          title="Total Doctors"
          value={v('totalDoctors')}
          icon={<Stethoscope />}
          gradient="linear-gradient(135deg,#6366f1,#4f46e5)"
          change="Active & Scheduled"
        />
        <StatCard
          title="Active Patients"
          value={v('totalPatients')}
          icon={<Users />}
          gradient="linear-gradient(135deg,#10b981,#059669)"
          change="Total registered"
        />
        <StatCard
          title="Today's Appointments"
          value={v('todayAppointments')}
          icon={<CalendarCheck />}
          gradient="linear-gradient(135deg,#f59e0b,#d97706)"
          change={loading ? '' : `${stats?.pendingToday ?? '—'} pending`}
          changeColor="text-amber-600"
        />
        <SystemHealthCard status={loading ? '…' : (stats?.systemHealth ?? 'Unknown')} />
      </div>

      {/* Quick tips card */}
      <div className="glass-card p-6">
        <h2 className="text-base font-bold text-slate-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { label: 'Onboard a new doctor', desc: 'Add credentials and schedule', href: '/admin/manage-doctors', color: 'from-indigo-500 to-violet-500' },
            { label: 'View all doctors', desc: 'Search, paginate and manage', href: '/admin/manage-doctors', color: 'from-emerald-500 to-teal-500' },
            { label: 'System is healthy', desc: stats?.systemHealth ?? 'Checking…', href: null, color: 'from-cyan-500 to-blue-500' },
          ].map((item, i) => (
            item.href ? (
              <a key={i} href={item.href}
                className="flex flex-col gap-1 p-4 rounded-xl border border-slate-100 hover:border-indigo-200 hover:bg-indigo-50/50 transition-all group">
                <span className={`text-xs font-bold uppercase tracking-wide bg-gradient-to-r ${item.color} bg-clip-text text-transparent`}>{item.label}</span>
                <span className="text-xs text-slate-400">{item.desc}</span>
              </a>
            ) : (
              <div key={i} className="flex flex-col gap-1 p-4 rounded-xl border border-slate-100 bg-slate-50/50">
                <span className={`text-xs font-bold uppercase tracking-wide bg-gradient-to-r ${item.color} bg-clip-text text-transparent`}>{item.label}</span>
                <span className="text-xs text-slate-400">{item.desc}</span>
              </div>
            )
          ))}
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminDashboard;
