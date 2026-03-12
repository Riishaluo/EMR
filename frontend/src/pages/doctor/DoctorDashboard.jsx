import React, { useState, useEffect } from 'react';
import axiosInstance from '../../api/axiosInstance';
import Navbar from '../../components/Navbar';
import { Clock, Phone, CheckCircle2, Calendar, User, XCircle, ChevronLeft, ChevronRight } from 'lucide-react';

const statusConfig = {
  BOOKED: { cls: 'badge-info', label: 'Booked' },
  ARRIVED: { cls: 'badge-success', label: 'Arrived' },
  CANCELLED: { cls: 'badge-error', label: 'Cancelled' },
  COMPLETED: { cls: 'badge bg-slate-100 text-slate-600', label: 'Completed' },
};

const DoctorDashboard = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  const fetchAppointments = async () => {
    setLoading(true);
    try {
      const { data } = await axiosInstance.get(`/appointments?date=${date}`);
      setAppointments(data);
    } catch (err) {
      console.error('Failed to fetch appointments');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchAppointments(); }, [date]);

  const shiftDate = (days) => {
    const d = new Date(date);
    d.setDate(d.getDate() + days);
    setDate(d.toISOString().split('T')[0]);
  };

  const handleMarkArrived = async (id) => {
    try {
      await axiosInstance.post(`/appointments/${id}/arrive`);
      fetchAppointments();
    } catch {
      alert('Failed to update status');
    }
  };

  const todayLabel = (() => {
    const d = new Date(date);
    const today = new Date();
    if (d.toDateString() === today.toDateString()) return 'Today';
    const tomorrow = new Date(); tomorrow.setDate(today.getDate() + 1);
    if (d.toDateString() === tomorrow.toDateString()) return 'Tomorrow';
    return d.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });
  })();

  const stats = {
    total: appointments.length,
    arrived: appointments.filter(a => a.status === 'ARRIVED').length,
    pending: appointments.filter(a => a.status === 'BOOKED').length,
  };

  return (
    <div className="page-wrapper">
      <Navbar />

      <main className="px-4">
        {/* Header Row */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8 px-2">
          <div>
            <h1 className="page-title">My Schedule</h1>
            <p className="page-subtitle">Manage your patient appointments and track arrivals.</p>
          </div>

          {/* Date Navigator */}
          <div className="glass-card flex items-center gap-1 p-1">
            <button onClick={() => shiftDate(-1)} className="btn-ghost p-2 rounded-lg">
              <ChevronLeft size={16} />
            </button>
            <div className="flex items-center gap-2 px-3">
              <Calendar size={15} className="text-indigo-500" />
              <div className="text-center">
                <p className="text-xs font-bold text-slate-900">{todayLabel}</p>
                <input
                  type="date"
                  className="text-[10px] text-slate-400 bg-transparent border-0 focus:ring-0 p-0 w-24 cursor-pointer"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                />
              </div>
            </div>
            <button onClick={() => shiftDate(1)} className="btn-ghost p-2 rounded-lg">
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

        {/* Mini Stats */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          {[
            { label: 'Total', value: stats.total, color: 'text-indigo-600 bg-indigo-50' },
            { label: 'Arrived', value: stats.arrived, color: 'text-emerald-600 bg-emerald-50' },
            { label: 'Pending', value: stats.pending, color: 'text-amber-600 bg-amber-50' },
          ].map(s => (
            <div key={s.label} className="glass-card p-4 text-center">
              <p className={`text-2xl font-bold ${s.color.split(' ')[0]}`}>{s.value}</p>
              <p className="text-xs font-semibold text-slate-500 mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Appointments List */}
        {loading ? (
          <div className="flex items-center justify-center py-24">
            <div className="w-10 h-10 border-3 border-indigo-500 border-t-transparent rounded-full animate-spin" style={{ borderWidth: 3 }} />
          </div>
        ) : appointments.length === 0 ? (
          <div className="glass-card p-16 text-center animate-fade-in">
            <Calendar size={48} strokeWidth={1} className="mx-auto text-slate-300 mb-4" />
            <h3 className="text-lg font-bold text-slate-700">No appointments {todayLabel === 'Today' ? 'today' : `on ${todayLabel}`}</h3>
            <p className="text-sm text-slate-400 mt-1">Enjoy your free time or check another date.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {appointments.map((app, idx) => {
              const sc = statusConfig[app.status] ?? statusConfig.BOOKED;
              return (
                <div
                  key={app._id}
                  className="glass-card p-5 flex flex-col md:flex-row items-start md:items-center gap-4 hover:shadow-card transition-all duration-200 animate-fade-in"
                  style={{ animationDelay: `${idx * 60}ms` }}
                >
                  {/* Time */}
                  <div className="bg-indigo-50 border border-indigo-100 rounded-xl px-4 py-3 text-center min-w-[90px] flex-shrink-0">
                    <p className="text-lg font-bold text-indigo-700 leading-none">{app.slotStart}</p>
                    <p className="text-[10px] text-indigo-400 font-medium mt-0.5">to {app.slotEnd}</p>
                  </div>

                  {/* Patient Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="font-bold text-slate-900 text-base">{app.patientId?.name ?? 'Unknown'}</span>
                      <span className="text-xs text-slate-400 font-medium">{app.patientId?.age}y · {app.patientId?.gender}</span>
                      <span className={`badge ${sc.cls}`}>{sc.label}</span>
                    </div>
                    <div className="flex flex-wrap gap-4 text-sm text-slate-500">
                      {app.patientId?.mobile && (
                        <span className="flex items-center gap-1">
                          <Phone size={12} />
                          {app.patientId.mobile}
                        </span>
                      )}
                      {app.notes && <span className="text-slate-400 italic text-xs">{app.notes}</span>}
                    </div>
                  </div>

                  {/* Action */}
                  <div className="flex items-center gap-2 flex-shrink-0">
                    {app.status === 'BOOKED' && (
                      <button
                        onClick={() => handleMarkArrived(app._id)}
                        className="premium-btn text-sm py-2 px-4"
                      >
                        <CheckCircle2 size={15} />
                        Mark Arrived
                      </button>
                    )}
                    {app.status === 'ARRIVED' && (
                      <div className="flex items-center gap-1.5 text-emerald-600 text-sm font-bold bg-emerald-50 px-3 py-2 rounded-xl border border-emerald-100">
                        <CheckCircle2 size={16} />
                        Patient Present
                      </div>
                    )}
                    {app.status === 'CANCELLED' && (
                      <div className="flex items-center gap-1.5 text-red-400 text-sm font-medium bg-red-50 px-3 py-2 rounded-xl border border-red-100">
                        <XCircle size={16} />
                        Cancelled
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
};

export default DoctorDashboard;
