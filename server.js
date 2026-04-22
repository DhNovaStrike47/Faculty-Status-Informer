const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const app = express();

// CORS Configuration
const corsOptions = {
  origin: [
    'http://localhost:3000',
    'http://localhost:5000',
    'https://faculty-status-informer-eight.vercel.app',
    'https://faculty-status-informer.onrender.com'
  ],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
};

// Middleware
app.use(cors(corsOptions));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));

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
  console.log('MongoDB connection error:', err);
});

// Routes
const routes = require('./routes/routes');
app.use('/api', routes);

// Serve main page
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/public/index.html');
});

// Serve faculty page
app.get('/faculty', (req, res) => {
  res.sendFile(__dirname + '/public/faculty.html');
});

// Start server
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/faculty';
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});