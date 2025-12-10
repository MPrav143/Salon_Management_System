const mongoose = require('mongoose');
const User = require('../models/User');
const Service = require('../models/Service');
const Staff = require('../models/Staff');
require('dotenv').config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);

    // Clear existing data
    await User.deleteMany({});
    await Service.deleteMany({});
    await Staff.deleteMany({});

    // Create admin user
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@salon.com',
      password: 'admin123',
      phone: '1234567890',
      role: 'admin'
    });

    // Create staff users
    const staff1 = await User.create({
      name: 'Jane Smith',
      email: 'jane@salon.com',
      password: 'staff123',
      phone: '1234567891',
      role: 'staff'
    });

    const staff2 = await User.create({
      name: 'Mike Johnson',
      email: 'mike@salon.com',
      password: 'staff123',
      phone: '1234567892',
      role: 'staff'
    });

    // Create customer user
    const customer = await User.create({
      name: 'John Doe',
      email: 'john@example.com',
      password: 'customer123',
      phone: '1234567893',
      role: 'customer'
    });

    // Create services
    const services = await Service.create([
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

    // Create staff profiles
    await Staff.create([
      {
        user: staff1._id,
        services: [services[0]._id, services[1]._id],
        specialization: 'Hair Stylist',
        experience: 5
      },
      {
        user: staff2._id,
        services: [services[2]._id, services[3]._id],
        specialization: 'Nail Technician & Esthetician',
        experience: 3
      }
    ]);

    console.log('Database seeded successfully');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedData();