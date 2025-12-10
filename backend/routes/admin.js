const express = require('express');
const adminController = require('../controllers/adminController');
const authController = require('../controllers/authController');

const router = express.Router();

router.use(authController.protect, authController.restrictTo('admin'));

router.get('/dashboard-stats', adminController.getDashboardStats);
router.get('/appointments-report', adminController.getAppointmentsReport);
router.get('/users', adminController.getAllUsers);
router.patch('/users/:id', adminController.updateUser);

module.exports = router;