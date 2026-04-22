# Faculty Availability Checker - Setup & Installation Guide

## 🚀 Quick Start Guide

This guide will help you set up and run the Faculty Availability Checker application.

### System Requirements
- **Node.js**: v12.0.0 or higher
- **MongoDB**: v4.0 or higher (local or Atlas)
- **npm**: v6.0.0 or higher
- **RAM**: Minimum 1GB
- **Storage**: Minimum 500MB

---

## 📥 Installation Steps

### Step 1: Install Dependencies
```bash
npm install
```

This will install all required packages:
- **express** - Web framework
- **mongoose** - MongoDB ODM
- **body-parser** - Request parsing
- **cors** - Cross-origin support
- **bcryptjs** - Password hashing
- **dotenv** - Environment variables

### Step 2: Configure MongoDB

#### Option A: Local MongoDB
1. Install MongoDB Community Edition from https://www.mongodb.com/try/download/community
2. Start MongoDB service:
   - **Windows**: `mongod` command
   - **Mac**: `brew services start mongodb-community`
   - **Linux**: `sudo systemctl start mongod`

#### Option B: MongoDB Atlas (Cloud)
1. Create account at https://www.mongodb.com/cloud/atlas
2. Create a free cluster
3. Get connection string
4. Add to `.env`:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/faculty_checker
   ```

### Step 3: Set Environment Variables
Edit the `.env` file:
```bash
PORT=5000
MONGODB_URI=mongodb://localhost:27017/faculty_checker
JWT_SECRET=your_secret_key
```

### Step 4: Seed Database with Sample Data
```bash
node seedDatabase.js
```

**Output should show:**
```
Connected to MongoDB
Cleared existing faculty data
Faculty data seeded successfully!
Seeded Faculties:
[... list of 8 faculty members ...]
```

---

## 🎯 Running the Application

### Development Mode (with auto-restart)
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

### Expected Output
```
MongoDB connected successfully
Server running on http://localhost:5000
```

---

## 🌐 Accessing the Application

1. **Main Page (Student View)**
   - URL: http://localhost:5000
   - Shows all faculty organized by department
   - Lists: Name, Department, Cabin No, Status

2. **Faculty Portal**
   - Click "Faculty Login" button
   - Enter credentials
   - Toggle availability status

---

## 🔐 Demo Credentials

| Email | Password | Department |
|-------|----------|-----------|
| rajesh@gmail.com | password123 | Computer Science |
| priya@gmail.com | password123 | Computer Science |
| amit@gmail.com | password123 | Electronics |
| sneha@gmail.com | password123 | Electronics |
| vikram@gmail.com | password123 | Mechanical |
| anjali@gmail.com | password123 | Mechanical |
| rohan@gmail.com | password123 | Civil |
| divya@gmail.com | password123 | Civil |

---

## 🏗️ Project Structure Explanation

```
awp project/
│
├── public/                  # Frontend files
│   ├── index.html          # Main page (student view)
│   ├── faculty.html        # Faculty login & dashboard
│   ├── js/
│   │   └── app.js          # AngularJS controllers & services
│   └── css/
│       └── style.css       # Professional styling
│
├── models/
│   └── Faculty.js          # MongoDB schema & validation
│
├── controllers/
│   └── facultyController.js # Business logic for API endpoints
│
├── routes/
│   └── routes.js           # API endpoint definitions
│
├── server.js               # Express app initialization
├── seedDatabase.js         # Sample data insertion script
├── package.json            # Dependencies & scripts
├── .env                    # Environment configuration
├── .gitignore              # Git ignore rules
└── README.md               # Project documentation
```

---

## 🔧 Troubleshooting

### Issue: "Cannot find module 'express'"
**Solution**: Run `npm install`

### Issue: "MongoDB connection error"
**Solution**:
- Check if MongoDB is running: `mongod` command in terminal
- Verify MONGODB_URI in .env
- For MongoDB Atlas, check connection whitelist

### Issue: "Port 5000 already in use"
**Solution**:
- Change PORT in .env file
- Or kill the process: `fuser -k 5000/tcp` (Linux/Mac)

### Issue: "No faculties showing"
**Solution**:
- Run `node seedDatabase.js` again
- Check MongoDB database: `mongosh` → `use faculty_checker` → `db.faculties.find()`

### Issue: "Login button not working"
**Solution**:
- Check browser console for errors (F12)
- Verify server is running
- Clear browser cache

### Issue: "AJAX requests not working"
**Solution**:
- Ensure server has CORS enabled
- Check Network tab in DevTools
- Verify API endpoints are returning data

---

## 📊 Testing the Application

### Test Student View
1. Navigate to http://localhost:5000
2. Verify faculties load organized by department
3. Check all columns display correctly
4. Verify status indicators show

### Test Faculty Portal
1. Click "Faculty Login"
2. Enter any demo credentials
3. Verify toggle button activates
4. Toggle ON → Check green color & "Available" text
5. Toggle OFF → Check red color & "Unavailable" text
6. Go back to main page in new tab
7. Verify status updated for that faculty

### Test Responsiveness
1. Open DevTools (F12)
2. Toggle Device Toolbar
3. Test on different screen sizes
4. Verify layout adapts properly

---

## 🚨 Common Issues & Solutions

| Issue | Cause | Solution |
|-------|-------|----------|
| Blank page | Server not running | Run `npm start` |
| 404 Not Found | Wrong URL path | Check URL in address bar |
| CORS error | Missing CORS setup | Restart server |
| Data not updating | AJAX issue | Check Network tab in DevTools |
| Password cipher fails | MongoDB encoding | Ensure UTF-8 encoding |
| Port conflict | Another process using 5000 | Change PORT in .env |

---

## 🔄 Restarting MongoDB

**Windows:**
```bash
net start MongoDB
```

**Mac:**
```bash
brew services restart mongodb-community
```

**Linux:**
```bash
sudo systemctl restart mongod
```

---

## 📱 Browser Testing

Tested & compatible with:
- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ✅ Mobile Chrome/Safari

---

## 🎓 Learning Resources

### Technologies Used
- **Node.js**: https://nodejs.org/
- **Express.js**: https://expressjs.com/
- **MongoDB**: https://docs.mongodb.com/
- **AngularJS**: https://angularjs.org/
- **Bootstrap**: https://getbootstrap.com/

### Documentation
- Project README: See `README.md`
- API Endpoints: Check `controllers/facultyController.js`
- Database Schema: Check `models/Faculty.js`

---

## 📝 Notes

- All passwords are hashed using bcryptjs
- AJAX is used for seamless updates without page reload
- Status indicators pulse to draw attention
- Fully responsive design for all screen sizes
- Professional gradient UI elements

---

## ✅ Verification Checklist

Before deploying, verify:
- [ ] Node.js installed: `node --version`
- [ ] npm installed: `npm --version`
- [ ] MongoDB running: Check mongod process
- [ ] Dependencies installed: `npm list`
- [ ] .env file configured correctly
- [ ] Database seeded: `node seedDatabase.js`
- [ ] Server starts: `npm start`
- [ ] Main page loads: http://localhost:5000
- [ ] Faculty page loads: http://localhost:5000/faculty
- [ ] Login works with demo credentials
- [ ] Toggle functionality works
- [ ] Status updates reflect on main page

---

## 🤝 Support Resources

If you encounter issues:
1. Check error messages in terminal
2. Review browser console (F12)
3. Check Network tab for API responses
4. Verify MongoDB connection
5. Review README.md for API documentation

---

**Application ready to use! Happy coding! 🚀**
