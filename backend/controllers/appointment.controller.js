const Appointment = require('../models/Appointment');
const AuditLog = require('../models/AuditLog');
const Patient = require('../models/Patient');

const createAppointment = async (req, res) => {
  const { doctorId, patientId, appointmentDate, slotStart, slotEnd, notes } = req.body;

  try {
    const appointment = await Appointment.create({
      doctorId,
      patientId,
      appointmentDate,
      slotStart,
      slotEnd,
      notes,
      createdBy: req.user._id
    });

    await AuditLog.create({
      userId: req.user._id,
      role: req.user.role,
      action: 'CREATE_APPOINTMENT',
      entity: 'Appointment',
      entityId: appointment._id
    });

    res.status(201).json(appointment);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ message: 'Slot already booked' });
    }
    res.status(400).json({ message: error.message });
  }
};


const updateAppointment = async (req, res) => {
  const appointment = await Appointment.findById(req.params.id);

  if (appointment) {
    appointment.notes = req.body.notes || appointment.notes;
    appointment.status = req.body.status || appointment.status;

    const updatedAppointment = await appointment.save();

    await AuditLog.create({
      userId: req.user._id,
      role: req.user.role,
      action: 'UPDATE_APPOINTMENT',
      entity: 'Appointment',
      entityId: updatedAppointment._id
    });

    res.json(updatedAppointment);
  } else {
    res.status(404).json({ message: 'Appointment not found' });
  }
};


const deleteAppointment = async (req, res) => {
  const appointment = await Appointment.findById(req.params.id);

  if (appointment) {
    appointment.status = 'CANCELLED';
    await appointment.save();

    await AuditLog.create({
      userId: req.user._id,
      role: req.user.role,
      action: 'DELETE_APPOINTMENT',
      entity: 'Appointment',
      entityId: appointment._id
    });

    res.json({ message: 'Appointment cancelled' });
  } else {
    res.status(404).json({ message: 'Appointment not found' });
  }
};


const markArrived = async (req, res) => {
  const appointment = await Appointment.findById(req.params.id);

  if (appointment) {
    appointment.status = 'ARRIVED';
    await appointment.save();

    await AuditLog.create({
      userId: req.user._id,
      role: req.user.role,
      action: 'MARK_ARRIVED',
      entity: 'Appointment',
      entityId: appointment._id
    });

    res.json(appointment);
  } else {
    res.status(404).json({ message: 'Appointment not found' });
  }
};


const getAppointments = async (req, res) => {
  const { doctorId, patientId, date } = req.query;
  const filter = {};

  if (doctorId) filter.doctorId = doctorId;
  if (patientId) filter.patientId = patientId;
  if (date) filter.appointmentDate = date;

  if (req.user.role === 'DOCTOR') {
    const Doctor = require('../models/Doctor');
    const doctorProfile = await Doctor.findOne({ userId: req.user._id });
    if (!doctorProfile) return res.status(404).json({ message: 'Doctor profile not found' });
    filter.doctorId = doctorProfile._id;
  }

  const appointments = await Appointment.find(filter)
    .populate('patientId', 'name mobile age gender')
    .populate({
      path: 'doctorId',
      populate: { path: 'userId', select: 'name' }
    })
    .sort({ slotStart: 1 });

  res.json(appointments);
};

module.exports = {
  getAppointments,
  createAppointment,
  updateAppointment,
  deleteAppointment,
  markArrived
};
