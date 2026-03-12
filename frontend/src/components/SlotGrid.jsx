import React from 'react';

const SlotGrid = ({ slots, selectedSlot, onSelectSlot }) => {
  if (!slots || slots.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-slate-300">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="mb-3">
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
          <line x1="16" y1="2" x2="16" y2="6" />
          <line x1="8" y1="2" x2="8" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
        </svg>
        <p className="text-sm font-medium text-slate-400">No slots available for this date</p>
        <p className="text-xs text-slate-300 mt-0.5">Try selecting a different date or doctor</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-2.5">
      {slots.map((slot, index) => {
        const isBooked = slot.status === 'BOOKED';
        const isSelected = selectedSlot?.start === slot.start;

        return (
          <button
            key={index}
            disabled={isBooked}
            onClick={() => onSelectSlot(isSelected ? null : slot)}
            className={`
              relative p-3 rounded-xl text-center transition-all duration-150 border-2 font-medium
              ${isBooked
                ? 'slot-booked'
                : isSelected
                  ? 'slot-selected'
                  : 'slot-available'
              }
            `}
          >
            {isSelected && (
              <div className="absolute inset-0 rounded-xl bg-white/10 animate-pulse-slow" />
            )}
            <div className="text-[10px] font-bold opacity-60 mb-0.5 uppercase tracking-wide">
              {isBooked ? 'Taken' : isSelected ? 'Selected' : 'Open'}
            </div>
            <div className="text-sm font-bold">{slot.start}</div>
            <div className="text-[10px] opacity-60 mt-0.5">→ {slot.end}</div>
          </button>
        );
      })}
    </div>
  );
};

export default SlotGrid;
