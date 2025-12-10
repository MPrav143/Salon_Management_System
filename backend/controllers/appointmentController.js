const Appointment = require('../models/Appointment');
const Staff = require('../models/Staff');
const Service = require('../models/Service');

exports.createAppointment = async (req, res, next) => {
  try {
    const { staffId, serviceId, appointmentDate, startTime, notes } = req.body;
    
    const service = await Service.findById(serviceId);
    if (!service) {
      return res.status(404).json({
        status: 'error',
        message: 'Service not found'
      });
    }
    
    const staff = await Staff.findById(staffId).populate('user');
    if (!staff || !staff.isAvailable) {
      return res.status(404).json({
        status: 'error',
        message: 'Staff not available'
      });
    }
    
    const appointmentDateTime = new Date(appointmentDate);
    const dayOfWeek = appointmentDateTime.getDay();
    
    const existingAppointment = await Appointment.findOne({
      staff: staffId,
      appointmentDate: appointmentDateTime,
      startTime,
      status: { $in: ['pending', 'confirmed'] }
    });
    
    if (existingAppointment) {
      return res.status(400).json({
        status: 'error',
        message: 'Time slot not available'
      });
    }
    
    const endTime = calculateEndTime(startTime, service.duration);
    
    const appointment = await Appointment.create({
      customer: req.user._id,
      staff: staffId,
      service: serviceId,
      appointmentDate: appointmentDateTime,
      startTime,
      endTime,
      notes,
      totalPrice: service.price
    });
    
    await appointment.populate('staff service');
    
    res.status(201).json({
      status: 'success',
      data: {
        appointment
      }
    });
  } catch (error) {
    res.status(400).json({
      status: 'error',
      message: error.message
    });
  }
};

exports.getMyAppointments = async (req, res, next) => {
  try {
    const appointments = await Appointment.find({ customer: req.user._id })
      .populate('staff service')
      .sort({ appointmentDate: -1 });
    
    res.status(200).json({
      status: 'success',
      results: appointments.length,
      data: {
        appointments
      }
    });
  } catch (error) {
    res.status(400).json({
      status: 'error',
      message: error.message
    });
  }
};

exports.getStaffAppointments = async (req, res, next) => {
  try {
    const staff = await Staff.findOne({ user: req.user._id });
    if (!staff) {
      return res.status(404).json({
        status: 'error',
        message: 'Staff profile not found'
      });
    }
    
    const appointments = await Appointment.find({ staff: staff._id })
      .populate('customer service')
      .sort({ appointmentDate: 1 });
    
    res.status(200).json({
      status: 'success',
      results: appointments.length,
      data: {
        appointments
      }
    });
  } catch (error) {
    res.status(400).json({
      status: 'error',
      message: error.message
    });
  }
};

exports.updateAppointment = async (req, res, next) => {
  try {
    const { status, notes } = req.body;
    
    const appointment = await Appointment.findById(req.params.id);
    
    if (!appointment) {
      return res.status(404).json({
        status: 'error',
        message: 'Appointment not found'
      });
    }
    
    if (req.user.role === 'customer' && appointment.customer.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        status: 'error',
        message: 'You can only update your own appointments'
      });
    }
    
    if (status) appointment.status = status;
    if (notes) appointment.notes = notes;
    
    await appointment.save();
    await appointment.populate('customer staff service');
    
    res.status(200).json({
      status: 'success',
      data: {
        appointment
      }
    });
  } catch (error) {
    res.status(400).json({
      status: 'error',
      message: error.message
    });
  }
};

exports.cancelAppointment = async (req, res, next) => {
  try {
    const appointment = await Appointment.findById(req.params.id);
    
    if (!appointment) {
      return res.status(404).json({
        status: 'error',
        message: 'Appointment not found'
      });
    }
    
    if (appointment.customer.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({
        status: 'error',
        message: 'You can only cancel your own appointments'
      });
    }
    
    appointment.status = 'cancelled';
    await appointment.save();
    
    res.status(200).json({
      status: 'success',
      message: 'Appointment cancelled successfully'
    });
  } catch (error) {
    res.status(400).json({
      status: 'error',
      message: error.message
    });
  }
};

function calculateEndTime(startTime, duration) {
  const [hours, minutes] = startTime.split(':').map(Number);
  const totalMinutes = hours * 60 + minutes + duration;
  const endHours = Math.floor(totalMinutes / 60);
  const endMinutes = totalMinutes % 60;
  return `${endHours.toString().padStart(2, '0')}:${endMinutes.toString().padStart(2, '0')}`;
}