var app = angular.module('facultyApp', []);

/* ============================================
   API Configuration
   ============================================ */
// For local development: http://localhost:5000
// For production: https://faculty-status-informer.onrender.com
const API_BASE_URL = window.location.hostname === 'localhost'
    ? 'http://localhost:5000'
    : 'https://faculty-status-informer.onrender.com';

/* ============================================
   Main Controller (Faculty Listing Page)
   ============================================ */
app.controller('MainController', function($scope, $http, $filter, $interval) {
    $scope.faculties = [];
    $scope.groupedFaculties = {};
    $scope.searchFacultyName = '';
    $scope.searchDepartment = '';
    $scope.allDepartments = [];
    $scope.filteredFaculties = [];

    // Get all faculties and group by department
    $scope.getAllFaculties = function() {
        $http.get(API_BASE_URL + '/api/faculties')
            .then(function(response) {
                // Handle both array format and object with faculties property
                $scope.faculties = response.data.faculties || response.data;
                $scope.extractDepartments();
                $scope.applyFilters();
            })
            .catch(function(error) {
                console.error('Error fetching faculty data:', error);
                $scope.faculties = [];
            });
    };

    // Extract unique departments for filter dropdown
    $scope.extractDepartments = function() {
        var departments = {};
        $scope.faculties.forEach(function(faculty) {
            if (faculty.department && !departments[faculty.department]) {
                departments[faculty.department] = true;
            }
        });
        $scope.allDepartments = Object.keys(departments).sort();
    };

    // Apply search and department filters
    $scope.applyFilters = function() {
        var filtered = $scope.faculties;

        // Filter by faculty name
        if ($scope.searchFacultyName.trim()) {
            filtered = $filter('filter')(filtered, function(faculty) {
                return faculty.name.toLowerCase().indexOf($scope.searchFacultyName.toLowerCase()) !== -1;
            });
        }

        // Filter by department
        if ($scope.searchDepartment.trim()) {
            filtered = $filter('filter')(filtered, function(faculty) {
                return faculty.department === $scope.searchDepartment;
            });
        }

        $scope.filteredFaculties = filtered;
        $scope.groupFaculties(filtered);
    };

    // Group faculties by department
    $scope.groupFaculties = function(faculties) {
        $scope.groupedFaculties = {};
        faculties.forEach(function(faculty) {
            if (!$scope.groupedFaculties[faculty.department]) {
                $scope.groupedFaculties[faculty.department] = [];
            }
            $scope.groupedFaculties[faculty.department].push(faculty);
        });
    };

    // Get status text
    $scope.getStatus = function(isAvailable) {
        return isAvailable ? 'AVAILABLE' : 'UNAVAILABLE';
    };

    // Get status indicator color
    $scope.getDotColor = function(isAvailable) {
        return isAvailable ? '#28a745' : '#dc3545'; // Green for available, red for unavailable
    };

    // Get status CSS class
    $scope.getStatusClass = function(isAvailable) {
        return isAvailable ? 'text-success' : 'text-danger';
    };

    // Navigate to faculty page
    $scope.goToFacultyPage = function() {
        window.location.href = '/faculty.html';
    };

    // Clear all filters
    $scope.clearFilters = function() {
        $scope.searchFacultyName = '';
        $scope.searchDepartment = '';
        $scope.applyFilters();
    };

    // Load faculties on page load
    $scope.getAllFaculties();

    // Refresh faculties every 10 seconds for real-time updates
    // ($interval triggers the digest itself and is cleaned up below)
    var refreshTimer = $interval($scope.getAllFaculties, 10000);
    $scope.$on('$destroy', function() {
        $interval.cancel(refreshTimer);
    });
});

/* ============================================
   Faculty Controller (Login & Dashboard)
   ============================================ */
app.controller('FacultyController', function($scope, $http) {
    $scope.isLoggedIn = false;
    $scope.currentFaculty = {};
    $scope.email = '';
    $scope.password = '';
    $scope.loginError = '';
    $scope.showPassword = false;
    $scope.isAvailable = false;
    $scope.toggleDisabled = false;

    // Toggle password visibility
    $scope.togglePasswordVisibility = function() {
        $scope.showPassword = !$scope.showPassword;
    };

    // Faculty login
    $scope.login = function() {
        $scope.loginError = '';

        if (!$scope.email || !$scope.password) {
            $scope.loginError = 'Email and password are required';
            return;
        }

        $http.post(API_BASE_URL + '/api/login', {
            email: $scope.email,
            password: $scope.password
        })
            .then(function(response) {
                if (response.data && response.data.faculty) {
                    localStorage.setItem('facultyToken', response.data.token);
                    localStorage.setItem('currentFaculty', JSON.stringify(response.data.faculty));
                    $scope.currentFaculty = response.data.faculty;
                    $scope.isAvailable = response.data.faculty.isAvailable || false;
                    $scope.isLoggedIn = true;
                    $scope.email = '';
                    $scope.password = '';
                }
            })
            .catch(function(error) {
                if (error.data && error.data.message) {
                    $scope.loginError = error.data.message;
                } else {
                    $scope.loginError = 'Login failed. Please check your credentials.';
                }
                console.error('Login error:', error);
            });
    };

    // Toggle faculty availability (sends the JWT so the server can verify us)
    $scope.toggleAvailability = function() {
        $scope.toggleDisabled = true;
        const facultyId = $scope.currentFaculty._id || $scope.currentFaculty.id;
        const token = localStorage.getItem('facultyToken');

        $http.put(
            API_BASE_URL + '/api/faculty/' + facultyId + '/availability',
            { isAvailable: $scope.isAvailable },
            { headers: { Authorization: 'Bearer ' + token } }
        )
            .then(function(response) {
                $scope.currentFaculty.isAvailable = $scope.isAvailable;
                localStorage.setItem('currentFaculty', JSON.stringify($scope.currentFaculty));
            })
            .catch(function(error) {
                console.error('Error updating availability:', error);
                // Revert the toggle on error
                $scope.isAvailable = !$scope.isAvailable;

                if (error.status === 401) {
                    // Token missing/expired: force a fresh login
                    $scope.logout();
                    $scope.loginError = 'Session expired. Please log in again.';
                } else {
                    alert('Failed to update availability. Please try again.');
                }
            })
            .finally(function() {
                $scope.toggleDisabled = false;
            });
    };

    // Faculty logout
    $scope.logout = function() {
        localStorage.removeItem('facultyToken');
        localStorage.removeItem('currentFaculty');
        $scope.isLoggedIn = false;
        $scope.currentFaculty = {};
        $scope.email = '';
        $scope.password = '';
        $scope.loginError = '';
        $scope.isAvailable = false;
    };

    // Navigate to main page
    $scope.goToMainPage = function() {
        window.location.href = '/';
    };

    // Check if faculty is already logged in
    $scope.checkLogin = function() {
        const token = localStorage.getItem('facultyToken');
        const faculty = localStorage.getItem('currentFaculty');

        if (token && faculty) {
            $scope.currentFaculty = JSON.parse(faculty);
            $scope.isAvailable = $scope.currentFaculty.isAvailable || false;
            $scope.isLoggedIn = true;
        }
    };

    // Initialize on page load
    $scope.checkLogin();
});