import React, { useState, useEffect, useRef } from 'react';
import axiosInstance from '../api/axiosInstance';
import { Search, UserPlus, Check, Loader2, X, ArrowLeft, Phone, User2, AlertCircle } from 'lucide-react';

// ─── Sub-component: the inline create form ─────────────────────────────────
const CreatePatientForm = ({ prefillMobile, onCreated, onBack }) => {
  const [form, setForm] = useState({ name: '', mobile: prefillMobile || '', age: '', gender: 'MALE' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (field) => (e) => {
    setError('');
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const { data } = await axiosInstance.post('/patients', {
        ...form,
        age: Number(form.age),
      });
      onCreated(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to register patient. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="flex items-center gap-3 mb-5">
        <button
          type="button"
          onClick={onBack}
          className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
          title="Back to search"
        >
          <ArrowLeft size={15} />
        </button>
        <div>
          <p className="text-xs font-bold text-indigo-600 uppercase tracking-wide">New Patient</p>
          <h4 className="text-sm font-bold text-slate-900 leading-tight">Quick Registration</h4>
        </div>
      </div>

      {error && (
        <div className="mb-4 flex items-start gap-2 text-xs text-red-700 bg-red-50 border border-red-100 rounded-xl px-3 py-2.5 animate-fade-in">
          <AlertCircle size={13} className="mt-0.5 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-3">
        {/* Full Name */}
        <div className="input-group">
          <label className="input-label">Full Name <span className="text-red-400">*</span></label>
          <div className="relative">
            <User2 size={14} className="absolute left-3 top-3 text-slate-400 pointer-events-none" />
            <input
              type="text"
              required
              className="input-field pl-8"
              placeholder="e.g. Rahul Sharma"
              value={form.name}
              onChange={handleChange('name')}
              autoFocus
            />
          </div>
        </div>

        {/* Mobile */}
        <div className="input-group">
          <label className="input-label">Mobile Number <span className="text-red-400">*</span></label>
          <div className="relative">
            <Phone size={14} className="absolute left-3 top-3 text-slate-400 pointer-events-none" />
            <input
              type="tel"
              required
              className="input-field pl-8"
              placeholder="10-digit mobile"
              value={form.mobile}
              onChange={handleChange('mobile')}
              maxLength={15}
            />
          </div>
        </div>

        {/* Age + Gender row */}
        <div className="grid grid-cols-2 gap-3">
          <div className="input-group">
            <label className="input-label">Age <span className="text-red-400">*</span></label>
            <input
              type="number"
              required
              min={1}
              max={120}
              className="input-field"
              placeholder="Years"
              value={form.age}
              onChange={handleChange('age')}
            />
          </div>
          <div className="input-group">
            <label className="input-label">Gender <span className="text-red-400">*</span></label>
            <select
              className="input-field"
              value={form.gender}
              onChange={handleChange('gender')}
            >
              <option value="MALE">Male</option>
              <option value="FEMALE">Female</option>
              <option value="OTHER">Other</option>
            </select>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="premium-btn w-full py-2.5 mt-1"
        >
          {loading ? (
            <><Loader2 size={15} className="animate-spin" /> Registering…</>
          ) : (
            <><UserPlus size={15} /> Register & Select</>
          )}
        </button>
      </form>
    </div>
  );
};

// ─── Main PatientSearch ─────────────────────────────────────────────────────
const PatientSearch = ({ onSelectPatient }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showCreate, setShowCreate] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const containerRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handle = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handle);
    return () => document.removeEventListener('mousedown', handle);
  }, []);

  // Debounced search
  useEffect(() => {
    if (showCreate) return;
    const digits = query.replace(/\D/g, '');
    if (digits.length < 3) {
      setResults([]);
      setDropdownOpen(false);
      return;
    }

    const id = setTimeout(async () => {
      setLoading(true);
      try {
        const { data } = await axiosInstance.get(`/patients?mobile=${digits}`);
        setResults(data);
        setDropdownOpen(true);
      } catch {
        setResults([]);
      } finally {
        setLoading(false);
      }
    }, 400);

    return () => clearTimeout(id);
  }, [query, showCreate]);

  const handleSelect = (patient) => {
    onSelectPatient(patient);
    setQuery('');
    setResults([]);
    setDropdownOpen(false);
  };

  const handleCreated = (patient) => {
    onSelectPatient(patient);
    setShowCreate(false);
    setQuery('');
  };

  const openCreate = () => {
    setDropdownOpen(false);
    setShowCreate(true);
  };

  const backToSearch = () => {
    setShowCreate(false);
    setResults([]);
  };

  // ── Create form view ──────────────────────────────────────────────────────
  if (showCreate) {
    return (
      <CreatePatientForm
        prefillMobile={query.replace(/\D/g, '')}
        onCreated={handleCreated}
        onBack={backToSearch}
      />
    );
  }

  // ── Search view ───────────────────────────────────────────────────────────
  return (
    <div ref={containerRef} className="relative space-y-0">
      {/* Search input */}
      <div className="relative">
        <Search size={14} className="absolute left-3 top-3 text-slate-400 pointer-events-none" />
        <input
          type="tel"
          className="input-field pl-8 pr-8"
          placeholder="Search by mobile number…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => results.length > 0 && setDropdownOpen(true)}
          maxLength={15}
        />
        {loading && (
          <Loader2 size={14} className="absolute right-3 top-3 animate-spin text-indigo-500" />
        )}
        {query && !loading && (
          <button
            onClick={() => { setQuery(''); setResults([]); setDropdownOpen(false); }}
            className="absolute right-3 top-3 text-slate-400 hover:text-slate-600 transition-colors"
          >
            <X size={14} />
          </button>
        )}
      </div>

      {/* Hint text */}
      {!dropdownOpen && (
        <p className="text-[11px] text-slate-400 mt-1.5 ml-0.5">
          Type at least 3 digits to search
        </p>
      )}

      {/* Dropdown results */}
      {dropdownOpen && (
        <div className="absolute z-20 left-0 right-0 top-full mt-1.5 glass-card overflow-hidden animate-fade-in">
          {results.length > 0 ? (
            <>
              <p className="px-3 pt-2.5 pb-1 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                {results.length} patient{results.length > 1 ? 's' : ''} found
              </p>
              <ul className="divide-y divide-slate-100 max-h-48 overflow-y-auto">
                {results.map((p) => (
                  <li key={p._id}>
                    <button
                      onClick={() => handleSelect(p)}
                      className="w-full px-3 py-2.5 text-left hover:bg-indigo-50 transition-colors flex items-center justify-between group"
                    >
                      <div>
                        <p className="text-sm font-bold text-slate-900">{p.name}</p>
                        <p className="text-[11px] text-slate-500 mt-0.5">
                          {p.mobile} · {p.age}Y · {p.gender}
                        </p>
                      </div>
                      <Check
                        size={15}
                        className="text-emerald-500 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity"
                      />
                    </button>
                  </li>
                ))}
              </ul>

              {/* Divider + create option */}
              <div className="border-t border-slate-100 px-3 py-2.5">
                <button
                  onClick={openCreate}
                  className="w-full flex items-center justify-center gap-1.5 text-xs font-semibold text-indigo-600 hover:text-indigo-700 transition-colors py-0.5"
                >
                  <UserPlus size={13} /> Not in the list? Register new patient
                </button>
              </div>
            </>
          ) : (
            /* No results found */
            <div className="p-4 text-center">
              <p className="text-sm text-slate-500 mb-3">No patient found for this number.</p>
              <button
                onClick={openCreate}
                className="premium-btn text-xs px-4 py-2 w-full"
              >
                <UserPlus size={13} /> Register New Patient
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default PatientSearch;
