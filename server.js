const path = require('path');
const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');
require('dotenv').config();

// Fail fast if the secret is missing (tokens can't be signed/verified without it)
if (!process.env.JWT_SECRET) {
  console.error('FATAL: JWT_SECRET is not set in .env');
  process.exit(1);
}

const app = express();

// CORS Configuration
const allowedOrigins = [
  'http://localhost:3000',
  'http://localhost:5000',
  'http://127.0.0.1:5000',
  'https://faculty-status-informer.onrender.com'
];

const corsOptions = {
  origin: function (origin, callback) {
    // Allow same-origin / non-browser requests (no Origin header) and listed origins
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }
    return callback(new Error('Not allowed by CORS'));
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
};

// Middleware
app.use(cors(corsOptions));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/faculty_checker')
.then(async () => {
  console.log('MongoDB connected successfully');

  // Auto-seed database if empty
  try {
    const Faculty = require('./models/Faculty');
    const count = await Faculty.countDocuments();

    if (count === 0) {
      console.log('Database is empty. Auto-seeding faculty data...');
      const { facultyData } = require('./seedDatabase');

      for (const data of facultyData) {
        const faculty = new Faculty(data);
        await faculty.save();
      }
      console.log(`Successfully seeded ${facultyData.length} faculty members!`);
    } else {
      console.log(`Database contains ${count} existing faculty members. Skipping seed.`);
    }
  } catch (seedError) {
    console.error('Auto-seed error (continuing anyway):', seedError.message);
  }
})
.catch(err => {
  console.error('MongoDB connection error:', err);
});

// Routes
const routes = require('./routes/routes');
app.use('/api', routes);

// Serve main page
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Serve faculty page
app.get('/faculty', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'faculty.html'));
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});