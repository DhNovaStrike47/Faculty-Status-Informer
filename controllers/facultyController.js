const Faculty = require('../models/Faculty');
const bcrypt = require('bcryptjs');

// Dummy JWT signing (since we're not using a full JWT library in the controller)
function getToken(data) {
  return Buffer.from(JSON.stringify(data)).toString('base64');
}

// Login Faculty
exports.loginFaculty = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Please provide email and password' });
    }

    // Find faculty by email
    const faculty = await Faculty.findOne({ email });

    if (!faculty) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Check password
    const isPasswordValid = await faculty.matchPassword(password);

    if (!isPasswordValid) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Create token
    const token = getToken({
      id: faculty._id,
      email: faculty.email
    });

    res.status(200).json({
      success: true,
      token: token,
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

// Update availability status
exports.updateAvailability = async (req, res) => {
  try {
    const { isAvailable } = req.body;
    const facultyId = req.params.id;

    const faculty = await Faculty.findByIdAndUpdate(
      facultyId,
      { isAvailable },
      { new: true }
    );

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
