const express = require('express');
const router = express.Router();
const facultyController = require('../controllers/facultyController');

// Faculty routes
router.post('/login', facultyController.loginFaculty);
router.put('/faculty/:id/availability', facultyController.updateAvailability);
router.get('/faculties', facultyController.getAllFaculties);
router.get('/faculties/department/:department', facultyController.getFacultyByDepartment);

module.exports = router;
