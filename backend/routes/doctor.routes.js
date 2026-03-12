const express = require('express');
const { getDoctors, getAvailableSlots, createDoctor, updateDoctor } = require('../controllers/doctor.controller');
const { protect } = require('../middleware/auth.middleware');
const { authorize } = require('../middleware/role.middleware');
const router = express.Router();

// Doctor routes
router.get('/', protect, getDoctors);
router.post('/', protect, authorize('SUPER_ADMIN'), createDoctor);
router.put('/:id', protect, authorize('SUPER_ADMIN'), updateDoctor);
router.get('/slots', protect, getAvailableSlots);

module.exports = router;

