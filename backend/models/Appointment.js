const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
  doctorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Doctor',
    required: true
  },
  patientId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Patient',
    required: true
  },
  appointmentDate: {
    type: String, 
    required: true
  },
  slotStart: {
    type: String, 
    required: true
  },
  slotEnd: {
    type: String, 
    required: true
  },
  status: {
    type: String,
    enum: ['BOOKED', 'ARRIVED', 'CANCELLED'],
    default: 'BOOKED'
  },
  notes: {
    type: String
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, {
  timestamps: true
});


appointmentSchema.index({ doctorId: 1, appointmentDate: 1, slotStart: 1 }, { unique: true });

const Appointment = mongoose.model('Appointment', appointmentSchema);
module.exports = Appointment;
