const express = require('express');
const appointmentController = require('../controllers/appointmentController');
const authController = require('../controllers/authController');

const router = express.Router();

router.use(authController.protect);

router.post('/', appointmentController.createAppointment);
router.get('/my-appointments', appointmentController.getMyAppointments);
router.get('/staff-appointments', appointmentController.getStaffAppointments);
router.patch('/:id', appointmentController.updateAppointment);
router.delete('/:id/cancel', appointmentController.cancelAppointment);

module.exports = router;