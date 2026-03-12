const Doctor = require('../models/Doctor');
const Appointment = require('../models/Appointment');
const { generateSlots } = require('../services/slot.service');


const getDoctors = async (req, res) => {
  const doctors = await Doctor.find({}).populate('userId', 'name email');
  res.json(doctors);
};


const getAvailableSlots = async (req, res) => {
  const { doctorId, date } = req.query;

  if (!doctorId || !date) {
    return res.status(400).json({ message: 'Doctor ID and Date are required' });
  }

  const doctor = await Doctor.findById(doctorId);
  if (!doctor) {
    return res.status(404).json({ message: 'Doctor not found' });
  }

  const appointments = await Appointment.find({
    doctorId,
    appointmentDate: date,
    status: { $ne: 'CANCELLED' }
  });

  const slots = generateSlots(doctor, appointments, date);

  res.json(slots);
};

const createDoctor = async (req, res) => {
  const { name, email, password, department, workingHours, slotDuration, breakTimes } = req.body;

  try {
    const User = require('../models/User');
    const userExists = await User.findOne({ email, role: 'DOCTOR' });

    if (userExists) {
      return res.status(400).json({ message: 'User with this email already exists as a Doctor' });
    }


    const user = await User.create({
      name,
      email,
      password,
      role: 'DOCTOR'
    });

    const doctor = await Doctor.create({
      userId: user._id,
      department,
      workingHours,
      slotDuration,
      breakTimes
    });

    res.status(201).json({
      _id: doctor._id,
      name: user.name,
      email: user.email,
      department: doctor.department
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const updateDoctor = async (req, res) => {
  try {
    const { name, department, workingHours, slotDuration, breakTimes } = req.body;

    const doctor = await Doctor.findById(req.params.id);
    if (!doctor) return res.status(404).json({ message: 'Doctor not found' });

    // Update schedule fields on Doctor document
    if (department)    doctor.department    = department;
    if (workingHours)  doctor.workingHours  = workingHours;
    if (slotDuration)  doctor.slotDuration  = slotDuration;
    if (breakTimes)    doctor.breakTimes    = breakTimes;

    await doctor.save();

    // Optionally update the linked User's name
    if (name) {
      const User = require('../models/User');
      await User.findByIdAndUpdate(doctor.userId, { name });
    }

    const updated = await Doctor.findById(doctor._id).populate('userId', 'name email');
    res.json(updated);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = { getDoctors, getAvailableSlots, createDoctor, updateDoctor };
