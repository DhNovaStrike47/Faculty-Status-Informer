const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/faculty_checker')
.then(() => {
  console.log('MongoDB connected successfully');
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