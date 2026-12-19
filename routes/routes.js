const express = require('express');
const router = express.Router();
const facultyController = require('../controllers/facultyController');
const auth = require('../middleware/auth');

// Public routes
router.post('/login', facultyController.loginFaculty);
router.get('/faculties', facultyController.getAllFaculties);
router.get('/faculties/department/:department', facultyController.getFacultyByDepartment);

// Protected route: only a logged-in faculty can change availability
router.put('/faculty/:id/availability', auth, facultyController.updateAvailability);

module.exports = router;