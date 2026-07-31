# 📋 STEP-BY-STEP EXECUTION GUIDE

## Step 1: Setup Database (One-time setup)

### Open PowerShell/CMD and run:

```powershell
# Connect to MySQL
mysql -u root -p

# In MySQL console, type:
CREATE DATABASE examhub_db;
EXIT;

# Back in PowerShell, import sample data:
mysql -u root -p examhub_db < "c:\Users\pasup\OneDrive\Desktop\Online Examination System\online-examination-system-springboot\database_setup.sql"
```

**Expected:** Database created and populated with sample data

---

## Step 2: Update Backend Configuration

### Edit this file:
```
c:\Users\pasup\OneDrive\Desktop\Online Examination System\online-examination-system-springboot\src\main\resources\application.properties
```

### Update these lines with your MySQL password:
```properties
spring.datasource.username=root
spring.datasource.password=YOUR_MYSQL_PASSWORD  ← Change this
```

---

## Step 3: Terminal 1 - Start Backend (Spring Boot)

### Copy and paste this entire command:

```powershell
cd "c:\Users\pasup\OneDrive\Desktop\Online Examination System\online-examination-system-springboot"; mvn clean install; mvn spring-boot:run
```

### Or do it step by step:

```powershell
# Navigate to backend folder
cd "c:\Users\pasup\OneDrive\Desktop\Online Examination System\online-examination-system-springboot"

# Build project (first time takes 2-3 minutes)
mvn clean install

# Run the application
mvn spring-boot:run
```

**Success message to wait for:**
```
Started ExamHubApplication in X seconds
```

**Backend is now running on:** `http://localhost:8080/api`

---

## Step 4: Terminal 2 - Start Frontend (React)

### Copy and paste this in a NEW terminal:

```powershell
cd "c:\Users\pasup\OneDrive\Desktop\Online Examination System\online-exam-frontend"; npm install; npm run dev
```

### Or do it step by step:

```powershell
# Open a NEW PowerShell/CMD window

# Navigate to frontend folder
cd "c:\Users\pasup\OneDrive\Desktop\Online Examination System\online-exam-frontend"

# Install dependencies (first time only, takes 1-2 minutes)
npm install

# Start development server
npm run dev
```

**Success message to wait for:**
```
Local:   http://localhost:5173/
```

**Frontend is now running on:** `http://localhost:5173`

---

## Step 5: Open the Application

### Click this link or type in browser:
```
http://localhost:5173
```

---

## Step 6: Login and Test

### Click "Login" button

### Select "Student" and use:
```
Email: john@example.com
Password: password123
```

### OR Select "Admin" and use:
```
Email: admin@examhub.com
Password: password123
```

---

## 📊 What You Should See

### After Login as Student:
- Dashboard showing "Available Exams"
- "Java Fundamentals" exam card
- Button to start the exam

### After Login as Admin:
- Admin Dashboard
- Statistics showing 3 students
- Students list
- Exams management

---

## 🔄 Terminal State After Execution

### Terminal 1 (Backend) output should show:
```
Started ExamHubApplication in 4.523 seconds
Application started successfully
```

### Terminal 2 (Frontend) output should show:
```
  VITE v4.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

---

## ✅ Connection Status

### Check backend is running:
```powershell
curl http://localhost:8080/api/exams/published
```

### Check frontend is running:
Browser should load pages without errors

### Check API is connected:
- Login should work
- No "Cannot reach server" errors
- DevTools Network tab shows successful API calls

---

## 🎯 Test Flow

### STUDENT TEST:
1. Login with `john@example.com`
2. See "Java Fundamentals" exam
3. Click "Start Exam"
4. Answer the 5 questions
5. Click "Submit"
6. See your results and score

### ADMIN TEST:
1. Login with `admin@example.com`
2. Go to Students
3. See 3 students listed
4. Click on a student
5. See their exam results

---

## ⏱️ Timing

- **Database setup:** 2-3 minutes
- **Backend build (first time):** 2-3 minutes
- **Backend startup:** 5-10 seconds
- **Frontend setup:** 1-2 minutes
- **Frontend startup:** 3-5 seconds

**Total first-time setup:** ~10 minutes

---

## 📞 If It Doesn't Work

### Backend Won't Start?
```powershell
# Kill any process on port 8080
netstat -ano | findstr :8080
# Note the PID, then:
taskkill /PID <PID> /F

# Try again:
mvn spring-boot:run
```

### Frontend Won't Start?
```powershell
# Clear npm cache
npm cache clean --force

# Reinstall dependencies
rm -r node_modules
npm install

# Try again:
npm run dev
```

### MySQL Connection Error?
```powershell
# Check if MySQL is running
mysql -u root -p

# If error, verify:
# 1. MySQL service is running
# 2. Password is correct
# 3. Database exists: SHOW DATABASES;
```

### API Not Responding?
1. Check backend is running (Terminal 1 should show "Started ExamHubApplication")
2. Check `.env` file has: `VITE_API_URL=http://localhost:8080/api`
3. Open DevTools (F12) → Network tab → check API calls

---

## 🎉 SUCCESS INDICATORS

When everything is working:
- ✅ Browser shows login page
- ✅ Login works without errors
- ✅ Dashboard loads data
- ✅ Can view exams, students, results
- ✅ Network tab shows API calls working

---

## 📖 Additional Resources

- **Detailed Setup:** See `COMPLETE_SETUP_AND_RUN.md`
- **API Documentation:** See `API_REFERENCE.md` in backend folder
- **Troubleshooting:** See bottom of `COMPLETE_SETUP_AND_RUN.md`

---

**You're all set! Happy testing! 🚀**
