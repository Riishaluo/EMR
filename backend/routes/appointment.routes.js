const express = require('express');
const {
  getAppointments,
  createAppointment,
  updateAppointment,
  deleteAppointment,
  markArrived
} = require('../controllers/appointment.controller');
const { protect } = require('../middleware/auth.middleware');
const { authorize } = require('../middleware/role.middleware');
const router = express.Router();

router.get('/', protect, getAppointments);
router.post('/', protect, authorize('RECEPTIONIST', 'SUPER_ADMIN'), createAppointment);
router.put('/:id', protect, updateAppointment);
router.delete('/:id', protect, deleteAppointment);
router.post('/:id/arrive', protect, markArrived);

module.exports = router;
