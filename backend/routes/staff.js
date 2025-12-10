const express = require('express');
const staffController = require('../controllers/staffController');
const authController = require('../controllers/authController');

const router = express.Router();

router.get('/', staffController.getAllStaff);
router.get('/:id', staffController.getStaff);
router.get('/:id/availability', staffController.getStaffAvailability);

router.use(authController.protect, authController.restrictTo('admin'));

router.post('/', staffController.createStaff);
router.patch('/:id', staffController.updateStaff);

module.exports = router;