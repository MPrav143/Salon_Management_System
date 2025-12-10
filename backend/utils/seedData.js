const mongoose = require('mongoose');
const User = require('../models/User');
const Service = require('../models/Service');
const Staff = require('../models/Staff');
require('dotenv').config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);

    // Clear existing data
    await User.deleteMany();
    await Service.deleteMany();
    await Staff.deleteMany();

    // Create Admin
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@salon.com',
      password: 'admin123',
      phone: '1234567890',
      role: 'admin'
    });

    // Create Services
    const services = await Service.insertMany([
      {
        name: 'Hair Cut',
        description: 'Professional hair cutting service',
        duration: 30,
        price: 25,
        category: 'hair'
      },
      {
        name: 'Hair Coloring',
        description: 'Full hair coloring service',
        duration: 120,
        price: 80,
        category: 'hair'
      },
      {
        name: 'Manicure',
        description: 'Basic manicure service',
        duration: 45,
        price: 20,
        category: 'nails'
      },
      {
        name: 'Facial',
        description: 'Relaxing facial treatment',
        duration: 60,
        price: 50,
        category: 'skincare'
      }
    ]);

    // Create Staff
    const staffUser = await User.create({
      name: 'Jane Smith',
      email: 'jane@salon.com',
      password: 'staff123',
      phone: '0987654321',
      role: 'staff'
    });

    const staff = await Staff.create({
      user: staffUser._id,
      services: services.map(s => s._id),
      specialization: 'Hair Stylist',
      experience: 5
    });

    // Create Customer
    const customer = await User.create({
      name: 'John Doe',
      email: 'john@example.com',
      password: 'customer123',
      phone: '5551234567',
      role: 'customer'
    });

    console.log('Data seeded successfully');
    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error);
    process.exit(1);
  }
};

seedData();