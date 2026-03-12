const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('../models/User');
const Doctor = require('../models/Doctor');
const Patient = require('../models/Patient');

dotenv.config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected for seeding...');

    // Clear existing data
    await User.deleteMany();
    await Doctor.deleteMany();
    await Patient.deleteMany();

    // Create Super Admin
    const admin = await User.create({
      name: 'Super Admin',
      email: 'admin@test.com',
      password: 'password123',
      role: 'SUPER_ADMIN'
    });
    console.log('Super Admin created');

    // Create Receptionist
    const receptionist = await User.create({
      name: 'Receptionist Jane',
      email: 'jane@test.com',
      password: 'password123',
      role: 'RECEPTIONIST'
    });
    console.log('Receptionist created');

    // Create Doctor User
    const doctorUser = await User.create({
      name: 'Dr. Smith',
      email: 'smith@test.com',
      password: 'password123',
      role: 'DOCTOR'
    });
    console.log('Doctor User created');

    // Create Doctor Profile
    const doctor = await Doctor.create({
      userId: doctorUser._id,
      department: 'Cardiology',
      workingHours: { start: '09:00', end: '11:00' }, // Short hours for easy testing
      slotDuration: 30,
      breakTimes: [{ start: '10:00', end: '10:30' }]
    });
    console.log('Doctor Profile created');

    // Create a Patient
    const patient = await Patient.create({
      name: 'John Doe',
      mobile: '1234567890',
      age: 30,
      gender: 'MALE'
    });
    console.log('Patient created');

    console.log('Seeding completed successfully');
    process.exit();
  } catch (error) {
    console.error(`Error seeding data: ${error.message}`);
    process.exit(1);
  }
};

seedData();
