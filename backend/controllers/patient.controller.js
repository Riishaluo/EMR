const Patient = require('../models/Patient');


const getPatients = async (req, res) => {
  try {
    const { mobile } = req.query;
    const filter = {};
    if (mobile) filter.mobile = new RegExp(mobile, 'i');

    const patients = await Patient.find(filter).limit(10).lean();
    res.json(patients);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createPatient = async (req, res) => {
  const { name, mobile, age, gender } = req.body;

  try {
    const patientExists = await Patient.findOne({ mobile });
    if (patientExists) {
      return res.status(400).json({ message: 'Patient with this mobile already exists' });
    }

    const patient = await Patient.create({ name, mobile, age, gender });
    res.status(201).json(patient);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = { getPatients, createPatient };
