require('dotenv').config({ quiet: true });
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const User = require('./models/User');

async function seedFaculty() {
  const name = process.env.FACULTY_NAME?.trim();
  const email = process.env.FACULTY_EMAIL?.trim().toLowerCase();
  const password = process.env.FACULTY_PASSWORD;
  if (!name || !email || !password?.trim() || !process.env.MONGO_URI) {
    throw new Error('Set MONGO_URI, FACULTY_NAME, FACULTY_EMAIL and FACULTY_PASSWORD in .env');
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || Buffer.byteLength(password) > 72) {
    throw new Error('Use a valid faculty email and a password of at most 72 bytes');
  }
  await mongoose.connect(process.env.MONGO_URI);
  const existing = await User.findOne({ email });
  if (existing) {
    if (existing.role !== 'faculty') throw new Error('Email belongs to a student');
    console.log('Faculty already exists. Password unchanged.');
    return;
  }
  const hash = await bcrypt.hash(password, 10);
  await User.create({ name, email, password: hash, role: 'faculty' });
  console.log('Faculty created:', email);
}

seedFaculty().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
}).finally(() => mongoose.disconnect());
