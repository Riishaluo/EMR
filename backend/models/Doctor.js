const mongoose = require('mongoose');

const doctorSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  department: {
    type: String,
    required: true
  },
  workingHours: {
    start: {
      type: String,
      required: true,
      default: "09:00"
    },
    end: {
      type: String,
      required: true, 
      default: "17:00"
    }
  },
  slotDuration: {
    type: Number,
    required: true,
    default: 15 
  },
  breakTimes: [{
    start: String,
    end: String
  }]
}, {
  timestamps: true
});

const Doctor = mongoose.model('Doctor', doctorSchema);
module.exports = Doctor;
