import React, { useState, useEffect } from 'react';
import axiosInstance from '../../api/axiosInstance';
import Navbar from '../../components/Navbar';
import SlotGrid from '../../components/SlotGrid';
import PatientSearch from '../../components/PatientSearch';
import { Calendar, SlidersHorizontal, CheckCircle2, AlertCircle, User, X } from 'lucide-react';

const Scheduler = () => {
  const [doctors, setDoctors] = useState([]);
  const [selectedDoctor, setSelectedDoctor] = useState('');
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [slots, setSlots] = useState([]);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    axiosInstance.get('/doctors').then(({ data }) => {
      setDoctors(data);
      if (data.length > 0) setSelectedDoctor(data[0]._id);
    });
  }, []);

  useEffect(() => {
    if (selectedDoctor && selectedDate) fetchSlots();
  }, [selectedDoctor, selectedDate]);

  const fetchSlots = async () => {
    setLoadingSlots(true);
    setSelectedSlot(null);
    try {
      const { data } = await axiosInstance.get(`/doctors/slots?doctorId=${selectedDoctor}&date=${selectedDate}`);
      setSlots(data);
    } catch {
      setSlots([]);
    } finally {
      setLoadingSlots(false);
    }
  };

  const handleBook = async () => {
    if (!selectedSlot || !selectedPatient) return;
    try {
      await axiosInstance.post('/appointments', {
        doctorId: selectedDoctor,
        patientId: selectedPatient._id,
        appointmentDate: selectedDate,
        slotStart: selectedSlot.start,
        slotEnd: selectedSlot.end,
        notes: 'Booked via receptionist',
      });
      setMessage({ type: 'success', text: `Appointment confirmed for ${selectedPatient.name} at ${selectedSlot.start}` });
      setSelectedPatient(null);
      setSelectedSlot(null);
      fetchSlots();
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Booking failed. Please try again.' });
    }
  };

  const selectedDoctorData = doctors.find(d => d._id === selectedDoctor);
  const available = slots.filter(s => s.status !== 'BOOKED').length;
  const booked = slots.filter(s => s.status === 'BOOKED').length;

  return (
    /* Full-viewport layout — navbar + content fills the screen */
    <div className="flex flex-col h-screen overflow-hidden bg-gradient-to-br from-[#f0f4ff] via-[#e8eeff] to-[#f3f0ff]">
      <Navbar />

      {/* Content row fills remaining height */}
      <div className="flex flex-1 min-h-0 gap-5 px-5 pb-5 pt-3">

        {/* ─── Sidebar ─────────────────────────────────────── */}
        <aside className="w-72 flex-shrink-0 flex flex-col gap-3 overflow-y-auto pr-0.5">

          {/* Header */}
          <div className="px-1">
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">Appointment Scheduler</h1>
            <p className="text-xs text-slate-400 mt-0.5">Select a slot and patient to confirm a booking.</p>
          </div>

          {/* Filters */}
          <div className="glass-card p-4 flex-shrink-0">
            <h3 className="sidebar-section-title mb-3">
              <SlidersHorizontal size={14} className="text-indigo-500" />
              Filters
            </h3>
            <div className="space-y-3">
              <div className="input-group">
                <label className="input-label text-xs">Doctor</label>
                <select
                  className="input-field py-2 text-sm"
                  value={selectedDoctor}
                  onChange={(e) => setSelectedDoctor(e.target.value)}
                >
                  {doctors.map(doc => (
                    <option key={doc._id} value={doc._id}>
                      {doc.userId?.name} ({doc.department})
                    </option>
                  ))}
                </select>
              </div>

              <div className="input-group">
                <label className="input-label text-xs">Date</label>
                <div className="relative">
                  <Calendar size={13} className="absolute left-3 top-2.5 text-slate-400 pointer-events-none" />
                  <input
                    type="date"
                    className="input-field pl-8 py-2 text-sm"
                    value={selectedDate}
                    min={new Date().toISOString().split('T')[0]}
                    onChange={(e) => setSelectedDate(e.target.value)}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Slot Summary — inline mini row */}
          {slots.length > 0 && (
            <div className="glass-card px-4 py-3 flex-shrink-0 animate-fade-in">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wide">Slots</span>
                <div className="flex gap-3">
                  <span className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-100 rounded-lg px-2.5 py-1">
                    {available} open
                  </span>
                  <span className="text-xs font-bold text-red-500 bg-red-50 border border-red-100 rounded-lg px-2.5 py-1">
                    {booked} booked
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Patient */}
          <div className="glass-card p-4 flex-shrink-0">
            <h3 className="sidebar-section-title mb-3">
              <User size={14} className="text-indigo-500" />
              Patient
            </h3>

            {!selectedPatient ? (
              <PatientSearch onSelectPatient={setSelectedPatient} />
            ) : (
              <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-3 animate-fade-in">
                <div className="flex justify-between items-start mb-1">
                  <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-wide">Selected</span>
                  <button onClick={() => setSelectedPatient(null)} className="text-slate-400 hover:text-red-500 transition-colors">
                    <X size={13} />
                  </button>
                </div>
                <p className="font-bold text-slate-900 text-sm">{selectedPatient.name}</p>
                <p className="text-xs text-slate-500">{selectedPatient.mobile} · {selectedPatient.age}Y</p>
              </div>
            )}
          </div>

          {/* Booking Summary */}
          {selectedSlot && (
            <div className="glass-card p-4 border-2 border-indigo-200 bg-indigo-50/50 flex-shrink-0 animate-fade-in">
              <h3 className="text-xs font-bold text-slate-900 mb-3 uppercase tracking-wide">Booking Summary</h3>
              <div className="space-y-2 mb-3">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-500">Time</span>
                  <span className="font-bold text-indigo-700 bg-indigo-100 px-2 py-0.5 rounded-lg">
                    {selectedSlot.start} – {selectedSlot.end}
                  </span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-500">Date</span>
                  <span className="font-semibold text-slate-900">{selectedDate}</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-500">Patient</span>
                  <span className="font-semibold text-slate-900">{selectedPatient?.name ?? '—'}</span>
                </div>
              </div>

              {!selectedPatient && (
                <p className="flex items-center gap-1.5 text-amber-600 text-xs font-semibold mb-2">
                  <AlertCircle size={11} /> Select a patient first
                </p>
              )}

              <button
                onClick={handleBook}
                disabled={!selectedPatient}
                className="premium-btn w-full py-2 text-sm"
              >
                <CheckCircle2 size={14} />
                Confirm Booking
              </button>
            </div>
          )}
        </aside>

        {/* ─── Main Slot Area ────────────────────────────────── */}
        <div className="flex-1 min-w-0 flex flex-col gap-3">

          {/* Alert messages */}
          {message && (
            <div className={`flex-shrink-0 animate-fade-in ${message.type === 'success' ? 'alert-success' : 'alert-error'}`}>
              {message.type === 'success' ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
              <span className="flex-1 text-sm">{message.text}</span>
              <button onClick={() => setMessage(null)} className="ml-auto text-current opacity-50 hover:opacity-100">
                <X size={15} />
              </button>
            </div>
          )}

          {/* Slot Grid — fills remaining height */}
          <div className="glass-card p-5 flex-1 min-h-0 flex flex-col">
            <div className="flex items-center justify-between mb-4 flex-shrink-0">
              <div>
                <h2 className="text-base font-bold text-slate-900">Available Slots</h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  {selectedDoctorData
                    ? `${selectedDoctorData.userId?.name} · ${selectedDate}`
                    : 'Select a doctor to view slots'
                  }
                </p>
              </div>
              {loadingSlots && (
                <div className="flex items-center gap-2 text-indigo-600 text-xs font-semibold">
                  <div className="w-3.5 h-3.5 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
                  Refreshing…
                </div>
              )}
            </div>

            <div className="flex-1 overflow-y-auto">
              <SlotGrid
                slots={slots}
                selectedSlot={selectedSlot}
                onSelectSlot={setSelectedSlot}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Scheduler;
