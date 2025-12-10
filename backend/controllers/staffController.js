const Staff = require('../models/Staff');
const User = require('../models/User');

exports.getAllStaff = async (req, res, next) => {
  try {
    const staff = await Staff.find({ isAvailable: true })
      .populate('user services');
    
    res.status(200).json({
      status: 'success',
      results: staff.length,
      data: {
        staff
      }
    });
  } catch (error) {
    res.status(400).json({
      status: 'error',
      message: error.message
    });
  }
};

exports.getStaff = async (req, res, next) => {
  try {
    const staff = await Staff.findById(req.params.id)
      .populate('user services');
    
    if (!staff) {
      return res.status(404).json({
        status: 'error',
        message: 'Staff not found'
      });
    }
    
    res.status(200).json({
      status: 'success',
      data: {
        staff
      }
    });
  } catch (error) {
    res.status(400).json({
      status: 'error',
      message: error.message
    });
  }
};

exports.createStaff = async (req, res, next) => {
  try {
    const { userId, services, specialization, experience, workingHours } = req.body;
    
    const user = await User.findById(userId);
    if (!user || user.role !== 'staff') {
      return res.status(400).json({
        status: 'error',
        message: 'User not found or not a staff member'
      });
    }
    
    const existingStaff = await Staff.findOne({ user: userId });
    if (existingStaff) {
      return res.status(400).json({
        status: 'error',
        message: 'Staff profile already exists for this user'
      });
    }
    
    const staff = await Staff.create({
      user: userId,
      services,
      specialization,
      experience,
      workingHours
    });
    
    await staff.populate('user services');
    
    res.status(201).json({
      status: 'success',
      data: {
        staff
      }
    });
  } catch (error) {
    res.status(400).json({
      status: 'error',
      message: error.message
    });
  }
};

exports.updateStaff = async (req, res, next) => {
  try {
    const staff = await Staff.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    ).populate('user services');
    
    if (!staff) {
      return res.status(404).json({
        status: 'error',
        message: 'Staff not found'
      });
    }
    
    res.status(200).json({
      status: 'success',
      data: {
        staff
      }
    });
  } catch (error) {
    res.status(400).json({
      status: 'error',
      message: error.message
    });
  }
};

exports.getStaffAvailability = async (req, res, next) => {
  try {
    const { date } = req.query;
    const staff = await Staff.findById(req.params.id);
    
    if (!staff) {
      return res.status(404).json({
        status: 'error',
        message: 'Staff not found'
      });
    }
    
    const appointmentDate = new Date(date);
    const appointments = await Appointment.find({
      staff: req.params.id,
      appointmentDate: appointmentDate,
      status: { $in: ['pending', 'confirmed'] }
    });
    
    const availableSlots = generateTimeSlots(staff.workingHours, appointments);
    
    res.status(200).json({
      status: 'success',
      data: {
        availableSlots
      }
    });
  } catch (error) {
    res.status(400).json({
      status: 'error',
      message: error.message
    });
  }
};

function generateTimeSlots(workingHours, appointments) {
  const slots = [];
  const [startHour, startMinute] = workingHours.start.split(':').map(Number);
  const [endHour, endMinute] = workingHours.end.split(':').map(Number);
  
  let currentTime = startHour * 60 + startMinute;
  const endTime = endHour * 60 + endMinute;
  
  const bookedSlots = appointments.map(apt => apt.startTime);
  
  while (currentTime < endTime) {
    const hours = Math.floor(currentTime / 60);
    const minutes = currentTime % 60;
    const timeString = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
    
    if (!bookedSlots.includes(timeString)) {
      slots.push(timeString);
    }
    
    currentTime += 30;
  }
  
  return slots;
}