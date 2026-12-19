const jwt = require('jsonwebtoken');
const Faculty = require('../models/Faculty');

// Create a real, signed JWT (expires in 8 hours)
function signToken(faculty) {
  return jwt.sign(
    { id: faculty._id, email: faculty.email },
    process.env.JWT_SECRET,
    { expiresIn: '8h' }
  );
}

// Login Faculty
exports.loginFaculty = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Please provide email and password' });
    }

    // Find faculty by email (trim + lowercase so "A@x.com " still matches)
    const faculty = await Faculty.findOne({ email: String(email).trim().toLowerCase() });

    if (!faculty) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const isPasswordValid = await faculty.matchPassword(password);

    if (!isPasswordValid) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    res.status(200).json({
      success: true,
      token: signToken(faculty),
      faculty: {
        id: faculty._id,
        name: faculty.name,
        email: faculty.email,
        department: faculty.department,
        cabinNo: faculty.cabinNo,
        isAvailable: faculty.isAvailable
      }
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// Update availability status (route is protected by auth middleware)
exports.updateAvailability = async (req, res) => {
  try {
    const { isAvailable } = req.body;
    const facultyId = req.params.id;

    // A faculty may only change THEIR OWN status
    if (req.user.id !== facultyId) {
      return res.status(403).json({ message: 'You can only update your own availability' });
    }

    if (typeof isAvailable !== 'boolean') {
      return res.status(400).json({ message: 'isAvailable must be true or false' });
    }

    const faculty = await Faculty.findByIdAndUpdate(
      facultyId,
      { isAvailable },
      { new: true }
    ).select('-password');

    if (!faculty) {
      return res.status(404).json({ message: 'Faculty not found' });
    }

    res.status(200).json({
      success: true,
      message: 'Availability updated successfully',
      faculty: faculty
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// Get all faculties
exports.getAllFaculties = async (req, res) => {
  try {
    const faculties = await Faculty.find().sort({ department: 1, srNo: 1 }).select('-password');

    res.status(200).json({
      success: true,
      faculties: faculties
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// Get faculty by department
exports.getFacultyByDepartment = async (req, res) => {
  try {
    const { department } = req.params;

    const faculties = await Faculty.find({ department }).select('-password').sort({ srNo: 1 });

    if (faculties.length === 0) {
      return res.status(404).json({ message: 'No faculties found in this department' });
    }

    res.status(200).json({
      success: true,
      faculties: faculties
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};