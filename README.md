# Faculty Availability Checker

A professional web application for managing faculty availability status. Students can view faculty availability and their cabin numbers, while faculty members can update their presence status.

## 🎯 Features

- **Student View (Main Page)**
  - View all faculty members organized by department
  - See faculty information: Name, Department, Cabin Number
  - Real-time availability status with visual indicators
  - Professional and user-friendly interface

- **Faculty Portal (Login Page)**
  - Secure login with Gmail and password
  - Password visibility toggle with eye icon
  - Real-time availability toggle (On/Off)
  - Visual feedback for availability status
  - Green toggle for Available, Red for Unavailable
  - Instant status synchronization

- **Technical Highlights**
  - AJAX for fast, responsive updates
  - Real-time status changes without page reload
  - Professional design with Bootstrap framework
  - Organized faculty records by department
  - Secure password hashing with bcryptjs

## 🛠️ Technology Stack

- **Backend**: Node.js with Express.js
- **Database**: MongoDB
- **Frontend**: AngularJS
- **UI Framework**: Bootstrap 4
- **Icons**: Font Awesome
- **Styling**: Custom CSS with modern design

## 📦 Installation

### Prerequisites
- Node.js (v12 or higher)
- MongoDB (running locally or connection string)
- npm (Node Package Manager)

### Setup Steps

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Configure Environment**
   Edit `.env` file with your MongoDB connection:
   ```
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/faculty_checker
   JWT_SECRET=your_secret_key
   ```

3. **Seed Sample Data**
   ```bash
   node seedDatabase.js
   ```
   This will insert sample faculty data into MongoDB.

4. **Start the Server**
   ```bash
   npm start
   ```
   Or for development with auto-reload:
   ```bash
   npm run dev
   ```

5. **Access the Application**
   - Open browser and navigate to: `http://localhost:5000`
   - Main Page: Student view of faculty availability
   - Faculty Login: Click "Faculty Login" button at top-right

## 🔐 Demo Credentials

Use these credentials to test the faculty portal:

| Email | Password |
|-------|----------|
| rajesh@gmail.com | password123 |
| priya@gmail.com | password123 |
| amit@gmail.com | password123 |
| sneha@gmail.com | password123 |
| vikram@gmail.com | password123 |
| anjali@gmail.com | password123 |
| rohan@gmail.com | password123 |
| divya@gmail.com | password123 |

## 📁 Project Structure

```
faculty-availability-checker/
├── public/
│   ├── css/
│   │   └── style.css           # Professional styling
│   ├── js/
│   │   └── app.js              # AngularJS application logic
│   ├── index.html              # Main page (student view)
│   └── faculty.html            # Faculty login and dashboard
├── models/
│   └── Faculty.js              # MongoDB faculty schema
├── controllers/
│   └── facultyController.js    # API logic and handlers
├── routes/
│   └── routes.js               # API endpoints
├── server.js                   # Express server setup
├── seedDatabase.js             # Database seeding script
├── package.json                # Dependencies and scripts
├── .env                        # Environment variables
└── README.md                   # Documentation
```

## 🌐 API Endpoints

### Faculty Login
- **POST** `/api/login`
  - Body: `{ email, password }`
  - Returns: JWT token and faculty info

### Get All Faculties
- **GET** `/api/faculties`
  - Returns: List of all faculty members

### Update Availability
- **PUT** `/api/faculty/:id/availability`
  - Body: `{ isAvailable: true/false }`
  - Returns: Updated faculty info

### Get Faculty by Department
- **GET** `/api/faculties/department/:department`
  - Returns: Faculty members in specific department

## 🎨 Design Features

- **Responsive Design**: Works on desktop, tablet, and mobile
- **Gradient Backgrounds**: Modern gradient UI elements
- **Smooth Animations**: Fade-in and slide-in animations
- **Color Indicators**: Green for available, red for unavailable
- **Professional Typography**: Clean, readable fonts
- **Hover Effects**: Interactive table rows with smooth transitions
- **Loading Animations**: Pulsing status indicators
- **Accessibility**: Proper semantic HTML and ARIA labels

## ✨ Key Features Implemented

✅ Two-page application (Main + Faculty)  
✅ Faculty authentication system  
✅ Professional login form with password toggle  
✅ Real-time availability toggle  
✅ AJAX-based updates  
✅ Status indicators (green/red dots)  
✅ Department-wise faculty grouping  
✅ Responsive and beautiful UI  
✅ Security with password hashing  
✅ Organized code structure  

## 🚀 Usage Guide

### For Students
1. Open the application homepage
2. View all faculty members organized by department
3. Check availability status (green = available, red = unavailable)
4. See cabin numbers for easy location

### For Faculty
1. Click "Faculty Login" button
2. Enter Gmail and password
3. Toggle availability status on/off
4. See real-time green/red indicator
5. Status instantly updates for students
6. Click "Logout" when done

## 📱 Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers

## 🔧 Troubleshooting

**MongoDB connection error:**
- Ensure MongoDB is running locally
- Check MONGODB_URI in .env file
- Verify MongoDB is accessible

**Faculties not loading:**
- Run `node seedDatabase.js` to populate data
- Check MongoDB connection
- Check browser console for errors

**Toggle not updating:**
- Clear browser cache
- Check network tab in developer tools
- Verify server is running

## 📝 License

This project is open source and available for educational purposes.

## 🤝 Support

For issues or questions, please check:
1. MongoDB connection status
2. Server logs in terminal
3. Browser console for JavaScript errors
4. Verify all dependencies are installed

---

**Created with ❤️ for better faculty availability management**
