import React, { useState, useEffect, useMemo } from 'react';
import axiosInstance from '../../api/axiosInstance';
import AdminLayout from './AdminLayout';
import {
  UserPlus, Save, X, Search, ChevronLeft, ChevronRight,
  UserCheck, AlertCircle, CheckCircle2, Pencil
} from 'lucide-react';

const PAGE_SIZE = 8;

// ─── Add Receptionist Form (panel) ───────────────────────────────────────────
const AddReceptionistPanel = ({ onSuccess, onClose }) => {
  const [form, setForm] = useState({
    name: '', email: '', password: 'password123'
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const update = (field, value) => setForm(p => ({ ...p, [field]: value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await axiosInstance.post('/receptionists', form);
      onSuccess();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create receptionist.');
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
            <h2 className="text-base font-bold text-slate-900">Onboard New Receptionist</h2>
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
            <input type="text" required className="input-field" placeholder="John Doe"
              value={form.name} onChange={e => update('name', e.target.value)} />
          </div>
          <div className="input-group">
            <label className="input-label">Email</label>
            <input type="email" required className="input-field" placeholder="john@clinic.com"
              value={form.email} onChange={e => update('email', e.target.value)} />
          </div>
        </div>

        <div className="input-group">
          <label className="input-label">Temporary Password</label>
          <input type="text" required className="input-field"
            value={form.password} onChange={e => update('password', e.target.value)} />
          <p className="text-xs text-slate-400 mt-0.5">Receptionist uses this to log in initially.</p>
        </div>

        <div className="flex gap-3 pt-1">
          <button type="button" onClick={onClose} className="btn-ghost px-5 py-2">
            <X size={14} /> Cancel
          </button>
          <button type="submit" disabled={loading} className="premium-btn flex-1 py-2.5">
            {loading
              ? <><div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" /> Saving…</>
              : <><Save size={15} /> Save Receptionist</>
            }
          </button>
        </div>
      </form>
    </div>
  );
};

// ─── Edit Receptionist Form (panel) ──────────────────────────────────────────
const EditReceptionistPanel = ({ receptionist, onSuccess, onClose }) => {
  const [form, setForm] = useState({
    name: receptionist.name || '',
    email: receptionist.email || ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const update = (field, value) => setForm(p => ({ ...p, [field]: value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await axiosInstance.put(`/receptionists/${receptionist._id}`, form);
      onSuccess();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update receptionist.');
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
            <h2 className="text-base font-bold text-slate-900">Edit Receptionist Profile</h2>
            <p className="text-xs text-slate-400">Update info for {receptionist.name}</p>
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
            <input type="text" required className="input-field" placeholder="John Doe"
              value={form.name} onChange={e => update('name', e.target.value)} />
          </div>
          <div className="input-group">
            <label className="input-label">Email</label>
            <input type="email" required className="input-field" placeholder="john@clinic.com"
              value={form.email} onChange={e => update('email', e.target.value)} />
          </div>
        </div>

        <div className="flex gap-3 pt-1">
          <button type="button" onClick={onClose} className="btn-ghost px-5 py-2">
            <X size={14} /> Cancel
          </button>
          <button type="submit" disabled={loading} className="premium-btn flex-1 py-2.5" style={{ background: 'linear-gradient(135deg,#f59e0b,#d97706)' }}>
            {loading
              ? <><div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" /> Saving…</>
              : <><Save size={15} /> Update Receptionist</>
            }
          </button>
        </div>
      </form>
    </div>
  );
};

// ─── Manage Receptionists Page ───────────────────────────────────────────────
const ManageReceptionists = () => {
  const [receptionists, setReceptionists] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingReceptionist, setEditingReceptionist] = useState(null);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [toast, setToast] = useState(null);

  const fetchReceptionists = async () => {
    try {
      const { data } = await axiosInstance.get('/receptionists');
      setReceptionists(data);
    } catch {
      console.error('Failed to fetch receptionists');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchReceptionists(); }, []);

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleCreated = () => {
    setShowAddForm(false);
    fetchReceptionists();
    showToast('Receptionist created successfully!');
  };

  const handleUpdated = () => {
    setEditingReceptionist(null);
    fetchReceptionists();
    showToast('Receptionist updated successfully!');
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return receptionists;
    return receptionists.filter(r =>
      r.name?.toLowerCase().includes(q) ||
      r.email?.toLowerCase().includes(q)
    );
  }, [receptionists, search]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const paginated = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  useEffect(() => { setPage(1); }, [search]);

  return (
    <AdminLayout>
      {toast && (
        <div className={`fixed top-5 right-5 z-50 animate-fade-in flex items-center gap-2 px-4 py-3 rounded-xl shadow-lg text-sm font-semibold
          ${toast.type === 'success' ? 'bg-emerald-600 text-white' : 'bg-red-600 text-white'}`}>
          <CheckCircle2 size={16} /> {toast.msg}
        </div>
      )}

      <div className="flex items-center justify-between mb-5">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Manage Receptionists</h1>
          <p className="text-sm text-slate-400 mt-0.5">
            {receptionists.length} receptionist{receptionists.length !== 1 ? 's' : ''} registered
          </p>
        </div>
        {!showAddForm && !editingReceptionist && (
          <button onClick={() => setShowAddForm(true)} className="premium-btn py-2.5 px-5">
            <UserPlus size={16} /> Add Receptionist
          </button>
        )}
      </div>

      {(showAddForm || editingReceptionist) && (
        <div className="mb-8">
          {showAddForm && <AddReceptionistPanel onSuccess={handleCreated} onClose={() => setShowAddForm(false)} />}
          {editingReceptionist && <EditReceptionistPanel receptionist={editingReceptionist} onSuccess={handleUpdated} onClose={() => setEditingReceptionist(null)} />}
        </div>
      )}

      <div className="glass-card overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100 flex items-center gap-3 bg-white/40">
          <div className="relative flex-1 max-w-xs">
            <Search size={14} className="absolute left-3 top-3 text-slate-400 pointer-events-none" />
            <input
              type="text"
              className="input-field pl-8 py-2 text-sm"
              placeholder="Search receptionists…"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          <span className="text-xs font-semibold text-slate-400 ml-auto">
            Showing {paginated.length} of {filtered.length}
          </span>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20 gap-3 text-slate-400">
            <div className="w-5 h-5 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
            <span className="text-sm">Loading receptionists…</span>
          </div>
        ) : paginated.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-slate-400">
            <UserPlus size={36} strokeWidth={1.2} className="mb-3" />
            <p className="text-sm font-medium">
              {search ? 'No receptionists match your search.' : 'No receptionists registered yet.'}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th className="w-12">#</th>
                  <th>Receptionist</th>
                  <th>Joined Date</th>
                  <th>Status</th>
                  <th className="text-center w-24">Actions</th>
                </tr>
              </thead>
              <tbody>
                {paginated.map((rec, idx) => (
                  <tr key={rec._id} className="animate-fade-in group" style={{ animationDelay: `${idx * 40}ms` }}>
                    <td className="text-slate-400 text-xs font-mono">
                      {(currentPage - 1) * PAGE_SIZE + idx + 1}
                    </td>
                    <td>
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-100 to-indigo-200 flex items-center justify-center font-bold text-sm text-indigo-700 flex-shrink-0">
                          {rec.name?.charAt(0) ?? 'R'}
                        </div>
                        <div>
                          <p className="font-semibold text-slate-900 text-sm leading-tight">{rec.name ?? 'Unknown'}</p>
                          <p className="text-xs text-slate-400">{rec.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="text-sm text-slate-600">
                      {new Date(rec.createdAt).toLocaleDateString()}
                    </td>
                    <td><span className="badge badge-success">Active</span></td>
                    <td className="text-center">
                      <button 
                        onClick={() => { setEditingReceptionist(rec); setShowAddForm(false); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                        className="p-2 rounded-lg text-slate-400 hover:text-amber-600 hover:bg-amber-50 transition-all opacity-0 group-hover:opacity-100"
                        title="Edit Receptionist"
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

export default ManageReceptionists;
