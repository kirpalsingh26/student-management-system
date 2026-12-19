import dotenv from 'dotenv';
dotenv.config();

import mongoose from 'mongoose';
import connectDB from '../config/db.js';
import User from '../models/User.js';
import Student from '../models/Student.js';

const firstNames = [
  'Aarav', 'Vivaan', 'Aditya', 'Vihaan', 'Arjun', 'Sai', 'Reyansh', 'Ayaan',
  'Krishna', 'Ishaan', 'Ananya', 'Aadhya', 'Diya', 'Saanvi', 'Myra', 'Aisha',
  'Kiara', 'Pari', 'Anika', 'Riya', 'Rohan', 'Kabir', 'Dev', 'Neil',
  'Meera', 'Tara', 'Zara', 'Isha', 'Kavya', 'Nisha', 'Rahul', 'Aman',
];

const lastNames = [
  'Sharma', 'Patel', 'Singh', 'Kumar', 'Gupta', 'Reddy', 'Nair', 'Iyer',
  'Mehta', 'Joshi', 'Kapoor', 'Malhotra', 'Chopra', 'Verma', 'Rao', 'Das',
  'Banerjee', 'Chatterjee', 'Pillai', 'Menon',
];

const departments = [
  'Computer Science',
  'Information Technology',
  'Mechanical',
  'Civil',
  'Electronics',
  'Other',
];

const coursesByDept = {
  'Computer Science': ['B.Tech CSE', 'M.Tech CSE', 'BCA'],
  'Information Technology': ['B.Tech IT', 'M.Tech IT', 'B.Sc IT'],
  Mechanical: ['B.Tech Mechanical', 'M.Tech Mechanical'],
  Civil: ['B.Tech Civil', 'M.Tech Civil'],
  Electronics: ['B.Tech ECE', 'B.Tech EEE'],
  Other: ['BBA', 'MBA', 'B.Com'],
};

const cities = [
  { city: 'Mumbai', state: 'Maharashtra', postalCode: '400001' },
  { city: 'Delhi', state: 'Delhi', postalCode: '110001' },
  { city: 'Bengaluru', state: 'Karnataka', postalCode: '560001' },
  { city: 'Hyderabad', state: 'Telangana', postalCode: '500001' },
  { city: 'Chennai', state: 'Tamil Nadu', postalCode: '600001' },
  { city: 'Pune', state: 'Maharashtra', postalCode: '411001' },
  { city: 'Ahmedabad', state: 'Gujarat', postalCode: '380001' },
  { city: 'Jaipur', state: 'Rajasthan', postalCode: '302001' },
  { city: 'Kolkata', state: 'West Bengal', postalCode: '700001' },
  { city: 'Chandigarh', state: 'Chandigarh', postalCode: '160001' },
  { city: 'Lucknow', state: 'Uttar Pradesh', postalCode: '226001' },
  { city: 'Indore', state: 'Madhya Pradesh', postalCode: '452001' },
];

const genders = ['Male', 'Female', 'Other'];
const statuses = ['Active', 'Active', 'Active', 'Active', 'Inactive', 'Graduated'];

const randomItem = (arr) => arr[Math.floor(Math.random() * arr.length)];
const randomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

const randomDate = (start, end) => {
  return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
};

const seed = async () => {
  try {
    await connectDB();

    await Student.deleteMany({});
    console.log('Cleared existing students');

    let admin = await User.findOne({ email: 'admin@sms.dev' });
    if (!admin) {
      admin = await User.create({
        name: 'Admin User',
        email: 'admin@sms.dev',
        password: 'password123',
        role: 'admin',
      });
      console.log('Created admin user: admin@sms.dev / password123');
    }

    let demo = await User.findOne({ email: 'demo@sms.dev' });
    if (!demo) {
      demo = await User.create({
        name: 'Kirpal Singh',
        email: 'demo@sms.dev',
        password: 'password123',
        role: 'user',
      });
      console.log('Created demo user: demo@sms.dev / password123');
    }

    const students = [];
    const usedEmails = new Set();
    const usedIds = new Set();

    for (let i = 0; i < 35; i++) {
      const firstName = randomItem(firstNames);
      const lastName = randomItem(lastNames);
      const department = randomItem(departments);
      const course = randomItem(coursesByDept[department]);
      const location = randomItem(cities);
      const gender = randomItem(genders);
      const status = randomItem(statuses);
      const year = status === 'Graduated' ? 4 : randomInt(1, 4);
      const semester = Math.min(year * 2, randomInt(1, 8));

      let email;
      do {
        email = `${firstName.toLowerCase()}.${lastName.toLowerCase()}${i}@college.edu`;
      } while (usedEmails.has(email));
      usedEmails.add(email);

      let studentId;
      do {
        studentId = `STU${2020 + year}${String(1000 + i).slice(-4)}`;
      } while (usedIds.has(studentId));
      usedIds.add(studentId);

      const enrollmentDate = randomDate(new Date('2021-01-01'), new Date('2025-12-01'));
      const dateOfBirth = randomDate(new Date('1998-01-01'), new Date('2006-12-31'));

      students.push({
        firstName,
        lastName,
        studentId,
        email,
        phone: `9${randomInt(100000000, 999999999)}`,
        dateOfBirth,
        gender,
        address: `${randomInt(1, 200)}, ${randomItem(['MG Road', 'Park Street', 'Station Road', 'Lake View', 'Green Avenue'])}`,
        city: location.city,
        state: location.state,
        postalCode: location.postalCode,
        course,
        department,
        year,
        semester,
        enrollmentDate,
        guardianName: `${randomItem(firstNames)} ${lastName}`,
        guardianPhone: `8${randomInt(100000000, 999999999)}`,
        status,
        createdBy: demo._id,
      });
    }

    await Student.insertMany(students);
    console.log(`Seeded ${students.length} students successfully`);
    console.log('\nLogin credentials:');
    console.log('  demo@sms.dev / password123');
    console.log('  admin@sms.dev / password123');

    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('Seed failed:', error);
    process.exit(1);
  }
};

seed();