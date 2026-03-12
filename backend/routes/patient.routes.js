const express = require('express');
const { getPatients, createPatient } = require('../controllers/patient.controller');
const { protect } = require('../middleware/auth.middleware');
const router = express.Router();

router.get('/', protect, getPatients);
router.post('/', protect, createPatient);

module.exports = router;
