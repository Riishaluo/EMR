const express = require('express');
const { getDashboardStats } = require('../controllers/stats.controller');
const { protect } = require('../middleware/auth.middleware');
const { authorize } = require('../middleware/role.middleware');
const router = express.Router();

router.get('/', protect, authorize('SUPER_ADMIN'), getDashboardStats);

module.exports = router;
