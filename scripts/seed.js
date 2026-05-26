require('dotenv').config();
const connectDB = require('../config/db');
const User = require('../models/User');
const Contact = require('../models/Contact');
const bcrypt = require('bcryptjs');

const seed = async () => {
  try {
    await connectDB();

    const adminEmail = 'admin@example.com';
    let user = await User.findOne({ email: adminEmail }).select('+password');
    if (!user) {
      const salt = await bcrypt.genSalt(10);
      const hashed = await bcrypt.hash('password123', salt);
      user = await User.create({ name: 'Admin', email: adminEmail, password: hashed });
      console.log('Created user:', adminEmail);
    } else {
      console.log('User already exists:', adminEmail);
    }

    const contactEmail = 'contact@example.com';
    let contact = await Contact.findOne({ email: contactEmail });
    if (!contact) {
      contact = await Contact.create({ name: 'Sample Contact', email: contactEmail, message: 'Hello from seed script.' });
      console.log('Created contact:', contactEmail);
    } else {
      console.log('Contact already exists:', contactEmail);
    }

    console.log('Seeding complete. Collections created if they did not exist.');
    process.exit(0);
  } catch (err) {
    console.error('Seed error:', err);
    process.exit(1);
  }
};

seed();
