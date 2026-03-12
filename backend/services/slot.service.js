
const addMinutes = (time, mins) => {
  const [h, m] = time.split(':').map(Number);
  const total = h * 60 + m + mins;
  const newH = Math.floor(total / 60) % 24;
  const newM = total % 60;
  return `${String(newH).padStart(2, '0')}:${String(newM).padStart(2, '0')}`;
};

const isBetween = (time, start, end) => {
  return time >= start && time < end;
};

const generateSlots = (doctor, appointments, date) => {
  const slots = [];
  let currentTime = doctor.workingHours.start;
  const endTime = doctor.workingHours.end;

  while (currentTime < endTime) {
    const nextTime = addMinutes(currentTime, doctor.slotDuration);
    if (nextTime > endTime) break;

    const inBreak = doctor.breakTimes.some(br => 
      isBetween(currentTime, br.start, br.end) || isBetween(addMinutes(currentTime, 1), br.start, br.end)
    );

    if (!inBreak) {
      const isBooked = appointments.some(app => 
        app.appointmentDate === date && app.slotStart === currentTime
      );

      slots.push({
        start: currentTime,
        end: nextTime,
        status: isBooked ? 'BOOKED' : 'AVAILABLE'
      });
    }

    currentTime = nextTime;
  }

  return slots;
};

module.exports = { generateSlots };
