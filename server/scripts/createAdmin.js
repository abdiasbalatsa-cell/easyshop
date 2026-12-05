require('dotenv').config();

const mongoose = require('mongoose');
const readline = require('readline');
const User = require('../models/User');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const ask = (question) => {
  return new Promise((resolve) => {
    rl.question(question, resolve);
  });
};

async function createAdmin() {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error('MONGO_URI is missing');
    }

    await mongoose.connect(process.env.MONGO_URI);

    const existingAdmin = await User.findOne({ role: 'admin' });

    if (existingAdmin) {
      console.log('An administrator already exists.');
      return;
    }

    const name = (await ask('Admin name: ')).trim();
    const email = (await ask('Admin email: ')).trim().toLowerCase();
    const password = await ask('Admin password: ');

    if (!name || name.length < 2 || name.length > 60) {
      throw new Error('Name must contain between 2 and 60 characters');
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      throw new Error('Invalid email address');
    }

    if (password.length < 8) {
      throw new Error('Password must contain at least 8 characters');
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      throw new Error('This email is already registered');
    }

    await User.create({
      name,
      email,
      password,
      role: 'admin'
    });

    console.log('Administrator created successfully.');

  } catch (error) {
    console.error('Admin creation failed:', error.message);
    process.exitCode = 1;

  } finally {
    rl.close();
    await mongoose.disconnect();
  }
}

createAdmin();