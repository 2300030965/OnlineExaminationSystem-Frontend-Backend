# 🚀 QUICK START - RUN EVERYTHING IN 5 MINUTES

## Prerequisites Checklist
- [ ] MySQL 8.0+ installed and running
- [ ] Java 17+ installed
- [ ] Maven installed
- [ ] Node.js + npm installed

---

## TERMINAL 1: Setup Database (Run Once)

```bash
mysql -u root -p

# Then in MySQL:
CREATE DATABASE examhub_db;
EXIT;

# Then in terminal:
mysql -u root -p examhub_db < "c:\Users\pasup\OneDrive\Desktop\Online Examination System\online-examination-system-springboot\database_setup.sql"
```

---

## TERMINAL 1: Start Backend

```bash
cd "c:\Users\pasup\OneDrive\Desktop\Online Examination System\online-examination-system-springboot"

# First time only:
mvn clean install

# Then run:
mvn spring-boot:run
```

✅ **Wait for:** `Started ExamHubApplication in X seconds`

---

## TERMINAL 2: Start Frontend

```bash
cd "c:\Users\pasup\OneDrive\Desktop\Online Examination System\online-exam-frontend"

# First time only:
npm install

# Then run:
npm run dev
```

✅ **Wait for:** `Local: http://localhost:5173/`

---

## ✨ OPEN BROWSER

Navigate to: **http://localhost:5173**

Click "Login" and use:

### Option 1: Admin Account
- **Email:** `admin@examhub.com`
- **Password:** `password123`

### Option 2: Student Account
- **Email:** `john@example.com`
- **Password:** `password123`

---

## 🎯 WHAT TO TEST

### Admin:
1. ✅ Login as admin
2. ✅ View Dashboard (total students: 3)
3. ✅ Go to Students tab
4. ✅ Search for a student
5. ✅ Click on student to see performance

### Student:
1. ✅ Login as student
2. ✅ View available exams
3. ✅ Click "Java Fundamentals" exam
4. ✅ Take the exam (answer 5 questions)
5. ✅ Submit and see results

---

## 🔌 APIs Connected

All frontend pages now use real API calls:

| Feature | Status |
|---------|--------|
| Login | ✅ Connected |
| Register | ✅ Connected |
| Student Dashboard | ✅ Ready |
| Admin Dashboard | ✅ Ready |
| Exam Management | ✅ Ready |
| Results | ✅ Ready |

---

## 🐛 If Something Doesn't Work

### Backend won't start (Port 8080 in use)?
```bash
# Kill the process:
netstat -ano | findstr :8080
taskkill /PID <PID> /F
```

### Frontend won't start (Port 5173 in use)?
```bash
# Kill the process:
netstat -ano | findstr :5173
taskkill /PID <PID> /F
```

### MySQL connection error?
```bash
# Verify MySQL is running:
mysql -u root -p

# If not running, start MySQL service
```

### API not connecting?
1. Check if backend is running on port 8080
2. Check if .env file has: `VITE_API_URL=http://localhost:8080/api`
3. Check Chrome DevTools Network tab for failed requests

---

## 📊 Database Pre-loaded Data

- **Admin User:** admin@examhub.com
- **3 Students:** john, jane, bob (all password123)
- **1 Exam:** Java Fundamentals (5 questions)
- **All sample data ready to use**

---

**That's it! You're done! 🎉**

Both applications should now be running and communicating perfectly.
