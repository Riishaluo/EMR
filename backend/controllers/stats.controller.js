const Doctor = require('../models/Doctor');
const Patient = require('../models/Patient');
const Appointment = require('../models/Appointment');
const mongoose = require('mongoose');


const getDashboardStats = async (req, res) => {
  try {
    const today = new Date().toISOString().split('T')[0]; // "YYYY-MM-DD"

    const [totalDoctors, totalPatients, todayAppointments, pendingToday] = await Promise.all([
      Doctor.countDocuments(),
      Patient.countDocuments(),
      Appointment.countDocuments({ appointmentDate: today, status: { $ne: 'CANCELLED' } }),
      Appointment.countDocuments({ appointmentDate: today, status: 'BOOKED' }),
    ]);

    const dbStatus = mongoose.connection.readyState === 1 ? 'Optimal' : 'Degraded';

    res.json({
      totalDoctors,
      totalPatients,
      todayAppointments,
      pendingToday, 
      systemHealth: dbStatus,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getDashboardStats };
