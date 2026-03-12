import React, { useState, useEffect, useMemo } from 'react';
import axiosInstance from '../../api/axiosInstance';
import AdminLayout from './AdminLayout';
import {
  UserPlus, Save, X, Search, Clock, ChevronLeft, ChevronRight,
  Stethoscope, AlertCircle, CheckCircle2, Pencil, Plus, Trash2
} from 'lucide-react';


const PAGE_SIZE = 8;
const DEPARTMENTS = ['Cardiology','Neurology','Pediatrics','General Medicine','Orthopedics','Dermatology','Ophthalmology','ENT'];

// ─── Add Doctor Form (panel) ─────────────────────────────────────────────────
const AddDoctorPanel = ({ onSuccess, onClose }) => {
  const [form, setForm] = useState({
    name: '', email: '', password: 'password123',
    department: '',
    workingHours: { start: '09:00', end: '17:00' },
    slotDuration: 15,
    breakTimes: []
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const update = (field, value) => setForm(p => ({ ...p, [field]: value }));
  const updateHours = (field, value) => setForm(p => ({ ...p, workingHours: { ...p.workingHours, [field]: value } }));

  const addBreak = () => setForm(p => ({ ...p, breakTimes: [...p.breakTimes, { start: '13:00', end: '14:00' }] }));
  const removeBreak = (idx) => setForm(p => ({ ...p, breakTimes: p.breakTimes.filter((_, i) => i !== idx) }));
  const updateBreak = (idx, field, value) => setForm(p => {
    const next = [...p.breakTimes];
    next[idx] = { ...next[idx], [field]: value };
    return { ...p, breakTimes: next };
  });


  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await axiosInstance.post('/doctors', form);
      onSuccess();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create doctor.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass-card p-6 animate-fade-in shadow-xl shadow-indigo-100/50">
      <div className="flex items-center justify-between mb-5 pb-4 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl text-white" style={{ background: 'linear-gradient(135deg,#6366f1,#4f46e5)' }}>
            <UserPlus size={18} />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900">Onboard New Doctor</h2>
            <p className="text-xs text-slate-400">Fill details and save to create account</p>
          </div>
        </div>
        <button onClick={onClose} className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors">
          <X size={16} />
        </button>
      </div>

      {error && (
        <div className="alert-error mb-4 animate-fade-in text-sm">
          <AlertCircle size={14} />
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="input-group">
            <label className="input-label">Full Name</label>
            <input type="text" required className="input-field" placeholder="Dr. Jane Smith"
              value={form.name} onChange={e => update('name', e.target.value)} />
          </div>
          <div className="input-group">
            <label className="input-label">Email</label>
            <input type="email" required className="input-field" placeholder="jane@clinic.com"
              value={form.email} onChange={e => update('email', e.target.value)} />
          </div>
        </div>

        <div className="input-group">
          <label className="input-label">Temporary Password</label>
          <input type="text" required className="input-field"
            value={form.password} onChange={e => update('password', e.target.value)} />
          <p className="text-xs text-slate-400 mt-0.5">Doctor uses this to log in initially.</p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="input-group">
            <label className="input-label">Department</label>
            <select required className="input-field" value={form.department} onChange={e => update('department', e.target.value)}>
              <option value="">Select…</option>
              {DEPARTMENTS.map(d => <option key={d} value={d}>{d}</option>)}
            </select>
          </div>
          <div className="input-group">
            <label className="input-label">Slot Duration</label>
            <select className="input-field" value={form.slotDuration} onChange={e => update('slotDuration', +e.target.value)}>
              {[10,15,20,30,45,60].map(m => <option key={m} value={m}>{m} minutes</option>)}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="input-group">
            <label className="input-label">Shift Start</label>
            <input type="time" required className="input-field"
              value={form.workingHours.start} onChange={e => updateHours('start', e.target.value)} />
          </div>
          <div className="input-group">
            <label className="input-label">Shift End</label>
            <input type="time" required className="input-field"
              value={form.workingHours.end} onChange={e => updateHours('end', e.target.value)} />
          </div>
        </div>

        <div className="space-y-3 pt-2">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Break Times</label>
            <button type="button" onClick={addBreak} className="text-[10px] font-bold text-indigo-600 hover:text-indigo-700 uppercase flex items-center gap-1">
              <Plus size={12} /> Add Break
            </button>
          </div>
          
          {form.breakTimes.length === 0 ? (
            <p className="text-xs text-slate-400 italic">No breaks scheduled.</p>
          ) : (
            <div className="space-y-2">
              {form.breakTimes.map((br, idx) => (
                <div key={idx} className="flex gap-2 items-center animate-fade-in">
                  <input type="time" required className="input-field py-1.5 text-xs"
                    value={br.start} onChange={e => updateBreak(idx, 'start', e.target.value)} />
                  <span className="text-slate-300">—</span>
                  <input type="time" required className="input-field py-1.5 text-xs"
                    value={br.end} onChange={e => updateBreak(idx, 'end', e.target.value)} />
                  <button type="button" onClick={() => removeBreak(idx)} className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors">
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>


        <div className="flex gap-3 pt-1">
          <button type="button" onClick={onClose} className="btn-ghost px-5 py-2">
            <X size={14} /> Cancel
          </button>
          <button type="submit" disabled={loading} className="premium-btn flex-1 py-2.5">
            {loading
              ? <><div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" /> Saving…</>
              : <><Save size={15} /> Save Doctor</>
            }
          </button>
        </div>
      </form>
    </div>
  );
};

// ─── Edit Doctor Form (panel) ────────────────────────────────────────────────
const EditDoctorPanel = ({ doctor, onSuccess, onClose }) => {
  const [form, setForm] = useState({
    name: doctor.userId?.name || '',
    department: doctor.department || '',
    workingHours: doctor.workingHours || { start: '09:00', end: '17:00' },
    slotDuration: doctor.slotDuration || 15,
    breakTimes: doctor.breakTimes || []
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const update = (field, value) => setForm(p => ({ ...p, [field]: value }));
  const updateHours = (field, value) => setForm(p => ({ ...p, workingHours: { ...p.workingHours, [field]: value } }));

  const addBreak = () => setForm(p => ({ ...p, breakTimes: [...p.breakTimes, { start: '13:00', end: '14:00' }] }));
  const removeBreak = (idx) => setForm(p => ({ ...p, breakTimes: p.breakTimes.filter((_, i) => i !== idx) }));
  const updateBreak = (idx, field, value) => setForm(p => {
    const next = [...p.breakTimes];
    next[idx] = { ...next[idx], [field]: value };
    return { ...p, breakTimes: next };
  });


  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await axiosInstance.put(`/doctors/${doctor._id}`, form);
      onSuccess();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update doctor.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass-card p-6 animate-fade-in shadow-xl shadow-amber-100/50">
      <div className="flex items-center justify-between mb-5 pb-4 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl text-white" style={{ background: 'linear-gradient(135deg,#f59e0b,#d97706)' }}>
            <Pencil size={18} />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900">Edit Doctor Profile</h2>
            <p className="text-xs text-slate-400">Update professional info for {doctor.userId?.name}</p>
          </div>
        </div>
        <button onClick={onClose} className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors">
          <X size={16} />
        </button>
      </div>

      {error && (
        <div className="alert-error mb-4 animate-fade-in text-sm">
          <AlertCircle size={14} />
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="input-group col-span-2">
            <label className="input-label">Full Name</label>
            <input type="text" required className="input-field" placeholder="Dr. Jane Smith"
              value={form.name} onChange={e => update('name', e.target.value)} />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="input-group">
            <label className="input-label">Department</label>
            <select required className="input-field" value={form.department} onChange={e => update('department', e.target.value)}>
              <option value="">Select…</option>
              {DEPARTMENTS.map(d => <option key={d} value={d}>{d}</option>)}
            </select>
          </div>
          <div className="input-group">
            <label className="input-label">Slot Duration</label>
            <select className="input-field" value={form.slotDuration} onChange={e => update('slotDuration', +e.target.value)}>
              {[10,15,20,30,45,60].map(m => <option key={m} value={m}>{m} minutes</option>)}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="input-group">
            <label className="input-label">Shift Start</label>
            <input type="time" required className="input-field"
              value={form.workingHours.start} onChange={e => updateHours('start', e.target.value)} />
          </div>
          <div className="input-group">
            <label className="input-label">Shift End</label>
            <input type="time" required className="input-field"
              value={form.workingHours.end} onChange={e => updateHours('end', e.target.value)} />
          </div>
        </div>

        <div className="space-y-3 pt-2">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Break Times</label>
            <button type="button" onClick={addBreak} className="text-[10px] font-bold text-indigo-600 hover:text-indigo-700 uppercase flex items-center gap-1">
              <Plus size={12} /> Add Break
            </button>
          </div>
          
          {form.breakTimes.length === 0 ? (
            <p className="text-xs text-slate-400 italic">No breaks scheduled.</p>
          ) : (
            <div className="space-y-2">
              {form.breakTimes.map((br, idx) => (
                <div key={idx} className="flex gap-2 items-center animate-fade-in">
                  <input type="time" required className="input-field py-1.5 text-xs"
                    value={br.start} onChange={e => updateBreak(idx, 'start', e.target.value)} />
                  <span className="text-slate-300">—</span>
                  <input type="time" required className="input-field py-1.5 text-xs"
                    value={br.end} onChange={e => updateBreak(idx, 'end', e.target.value)} />
                  <button type="button" onClick={() => removeBreak(idx)} className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors">
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>


        <div className="flex gap-3 pt-1">
          <button type="button" onClick={onClose} className="btn-ghost px-5 py-2">
            <X size={14} /> Cancel
          </button>
          <button type="submit" disabled={loading} className="premium-btn flex-1 py-2.5" style={{ background: 'linear-gradient(135deg,#f59e0b,#d97706)' }}>
            {loading
              ? <><div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" /> Saving…</>
              : <><Save size={15} /> Update Doctor</>
            }
          </button>
        </div>
      </form>
    </div>
  );
};

// ─── Manage Doctors Page ─────────────────────────────────────────────────────
const ManageDoctors = () => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingDoctor, setEditingDoctor] = useState(null);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [toast, setToast] = useState(null);

  const fetchDoctors = async () => {
    try {
      const { data } = await axiosInstance.get('/doctors');
      setDoctors(data);
    } catch {
      console.error('Failed to fetch doctors');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchDoctors(); }, []);

  // Show toast then hide after 3s
  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleCreated = () => {
    setShowAddForm(false);
    fetchDoctors();
    showToast('Doctor created successfully!');
  };

  const handleUpdated = () => {
    setEditingDoctor(null);
    fetchDoctors();
    showToast('Doctor updated successfully!');
  };

  // ── Frontend search + pagination ────────────────────────────
  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return doctors;
    return doctors.filter(d =>
      d.userId?.name?.toLowerCase().includes(q) ||
      d.department?.toLowerCase().includes(q) ||
      d.userId?.email?.toLowerCase().includes(q)
    );
  }, [doctors, search]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const paginated = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  // Reset to page 1 when search changes
  useEffect(() => { setPage(1); }, [search]);

  return (
    <AdminLayout>
      {/* Toast */}
      {toast && (
        <div className={`fixed top-5 right-5 z-50 animate-fade-in flex items-center gap-2 px-4 py-3 rounded-xl shadow-lg text-sm font-semibold
          ${toast.type === 'success' ? 'bg-emerald-600 text-white' : 'bg-red-600 text-white'}`}>
          <CheckCircle2 size={16} /> {toast.msg}
        </div>
      )}

      {/* Page header */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Manage Doctors</h1>
          <p className="text-sm text-slate-400 mt-0.5">
            {doctors.length} doctor{doctors.length !== 1 ? 's' : ''} registered
          </p>
        </div>
        {!showAddForm && !editingDoctor && (
          <button onClick={() => setShowAddForm(true)} className="premium-btn py-2.5 px-5">
            <UserPlus size={16} /> Add Doctor
          </button>
        )}
      </div>

      {/* Forms container */}
      {(showAddForm || editingDoctor) && (
        <div className="mb-8">
          {showAddForm && <AddDoctorPanel onSuccess={handleCreated} onClose={() => setShowAddForm(false)} />}
          {editingDoctor && <EditDoctorPanel doctor={editingDoctor} onSuccess={handleUpdated} onClose={() => setEditingDoctor(null)} />}
        </div>
      )}

      {/* Doctors table card */}
      <div className="glass-card overflow-hidden">

        {/* Toolbar */}
        <div className="px-5 py-4 border-b border-slate-100 flex items-center gap-3 bg-white/40">
          <div className="relative flex-1 max-w-xs">
            <Search size={14} className="absolute left-3 top-3 text-slate-400 pointer-events-none" />
            <input
              type="text"
              className="input-field pl-8 py-2 text-sm"
              placeholder="Search doctors…"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          <span className="text-xs font-semibold text-slate-400 ml-auto">
            Showing {paginated.length} of {filtered.length}
          </span>
        </div>

        {/* Table */}
        {loading ? (
          <div className="flex items-center justify-center py-20 gap-3 text-slate-400">
            <div className="w-5 h-5 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
            <span className="text-sm">Loading doctors…</span>
          </div>
        ) : paginated.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-slate-400">
            <Stethoscope size={36} strokeWidth={1.2} className="mb-3" />
            <p className="text-sm font-medium">
              {search ? 'No doctors match your search.' : 'No doctors registered yet.'}
            </p>
            {search && (
              <button onClick={() => setSearch('')} className="mt-2 text-indigo-600 text-xs font-semibold hover:underline">
                Clear search
              </button>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th className="w-12">#</th>
                  <th>Doctor</th>
                  <th>Department</th>
                  <th>Working Hours</th>
                  <th>Slot</th>
                  <th className="text-center w-24">Actions</th>
                </tr>
              </thead>
              <tbody>
                {paginated.map((doc, idx) => (
                  <tr key={doc._id} className="animate-fade-in group" style={{ animationDelay: `${idx * 40}ms` }}>
                    <td className="text-slate-400 text-xs font-mono">
                      {(currentPage - 1) * PAGE_SIZE + idx + 1}
                    </td>
                    <td>
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-100 to-indigo-200 flex items-center justify-center font-bold text-sm text-indigo-700 flex-shrink-0">
                          {doc.userId?.name?.charAt(0) ?? 'D'}
                        </div>
                        <div>
                          <p className="font-semibold text-slate-900 text-sm leading-tight">{doc.userId?.name ?? 'Unknown'}</p>
                          <p className="text-xs text-slate-400">{doc.userId?.email}</p>
                        </div>
                      </div>
                    </td>
                    <td><span className="badge badge-info">{doc.department}</span></td>
                    <td>
                      <div className="flex items-center gap-1.5 text-slate-600 text-sm">
                        <Clock size={13} className="text-slate-400" />
                        {doc.workingHours?.start} — {doc.workingHours?.end}
                      </div>
                    </td>
                    <td><span className="text-sm font-semibold text-slate-700">{doc.slotDuration}min</span></td>
                    <td className="text-center">
                      <button 
                        onClick={() => { setEditingDoctor(doc); setShowAddForm(false); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                        className="p-2 rounded-lg text-slate-400 hover:text-amber-600 hover:bg-amber-50 transition-all opacity-0 group-hover:opacity-100"
                        title="Edit Doctor"
                      >
                        <Pencil size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination */}
        {!loading && totalPages > 1 && (
          <div className="px-5 py-3 border-t border-slate-100 flex items-center justify-between bg-slate-50/30">
            <p className="text-xs text-slate-400">
              Page {currentPage} of {totalPages}
            </p>
            <div className="flex items-center gap-1">
              <button
                disabled={currentPage === 1}
                onClick={() => setPage(p => p - 1)}
                className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft size={16} />
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                <button
                  key={p}
                  onClick={() => setPage(p)}
                  className={`w-7 h-7 text-xs font-bold rounded-lg transition-colors ${
                    p === currentPage
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'text-slate-500 hover:bg-slate-100'
                  }`}
                >
                  {p}
                </button>
              ))}
              <button
                disabled={currentPage === totalPages}
                onClick={() => setPage(p => p + 1)}
                className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default ManageDoctors;
