const express = require('express');
const { 
  getReceptionists, 
  createReceptionist, 
  updateReceptionist 
} = require('../controllers/receptionist.controller');
const { protect } = require('../middleware/auth.middleware');
const { authorize } = require('../middleware/role.middleware');

const router = express.Router();

router.use(protect);
router.use(authorize('SUPER_ADMIN'));

router.route('/')
  .get(getReceptionists)
  .post(createReceptionist);

router.route('/:id')
  .put(updateReceptionist);

module.exports = router;
