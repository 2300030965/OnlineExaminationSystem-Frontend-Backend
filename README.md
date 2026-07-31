# 🖥️ Online Examination System

A Full Stack Online Examination System developed using **React.js** for the frontend and **Spring Boot** for the backend. The application allows students to attend online exams, while administrators can manage users, subjects, questions, and results.

---

## 📌 Features

### 👨‍🎓 Student
- Student Registration & Login
- Secure Authentication
- View Available Exams
- Attend Online Exams
- Automatic Timer
- Instant Result Generation
- View Previous Results

### 👨‍💼 Admin
- Admin Login
- Dashboard
- Manage Students
- Manage Subjects
- Manage Exams
- Add/Edit/Delete Questions
- View Student Results
- Monitor Exam Statistics

---

# 🛠️ Tech Stack

## Frontend
- React.js
- React Router
- Axios
- Bootstrap / CSS
- JavaScript
- HTML5

## Backend
- Spring Boot
- Spring MVC
- Spring Data JPA
- Spring Security (Optional)
- Maven

## Database
- MySQL

## Tools
- IntelliJ IDEA / Eclipse
- VS Code
- Postman
- Git
- GitHub

---

# 📂 Project Structure

```
OnlineExaminationSystem-Frontend-Backend
│
├── online-exam-frontend
│   ├── public
│   ├── src
│   ├── package.json
│   └── ...
│
├── online-examination-system-springboot
│   ├── src
│   ├── pom.xml
│   └── ...
│
├── COMPLETE_SETUP_AND_RUN.md
├── QUICK_START.md
├── STEP_BY_STEP_EXECUTION.md
└── README.md
```

---

# ⚙️ Prerequisites

Before running the project, install the following:

- Java 17 or above
- Node.js (18+ Recommended)
- npm
- MySQL Server
- Maven
- Git

---

# 🗄️ Database Setup

1. Install MySQL.
2. Create a database.

```sql
CREATE DATABASE online_exam;
```

3. Update the database credentials inside

```
src/main/resources/application.properties
```

Example:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/online_exam
spring.datasource.username=root
spring.datasource.password=your_password

spring.jpa.hibernate.ddl-auto=update
```

---

# 🚀 Backend Setup (Spring Boot)

Navigate to backend folder

```bash
cd online-examination-system-springboot
```

Build the project

```bash
mvn clean install
```

Run the application

```bash
mvn spring-boot:run
```

or

```bash
Run the main Spring Boot Application from IntelliJ/Eclipse
```

Backend URL

```
http://localhost:8080
```

---

# 🚀 Frontend Setup (React)

Navigate to frontend

```bash
cd online-exam-frontend
```

Install dependencies

```bash
npm install
```

Start React application

```bash
npm start
```

Frontend URL

```
http://localhost:3000
```

---

# 🔗 API Connection

Update the API URL inside Axios if required.

Example:

```javascript
const BASE_URL = "http://localhost:8080";
```

---

# 📸 Screenshots

Add screenshots here.

```
Home Page

Admin Dashboard

Student Dashboard

Exam Page

Result Page
```

---

# 📦 REST APIs

### Authentication

- POST /login
- POST /register

### Student

- GET /students
- GET /student/{id}

### Exams

- GET /exams
- POST /exam
- PUT /exam/{id}
- DELETE /exam/{id}

### Questions

- GET /questions
- POST /question
- PUT /question/{id}
- DELETE /question/{id}

### Results

- GET /results
- GET /result/{studentId}

---

# 🔐 Authentication

- Admin Login
- Student Login
- Role Based Authorization
- JWT Authentication (if implemented)

---

# 📈 Future Enhancements

- JWT Authentication
- Email Notifications
- Random Question Generation
- Negative Marking
- AI Proctoring
- Certificate Generation
- Performance Analytics
- Leaderboard
- Cloud Deployment (AWS)

---

# 🧪 Testing

Frontend

```bash
npm test
```

Backend

```bash
mvn test
```

---

# ☁️ Deployment

Frontend

- Vercel
- Netlify

Backend

- Render
- Railway
- AWS EC2
- Docker

Database

- MySQL
- AWS RDS

---

# 👨‍💻 Contributors

- Pasupuleti Vamshi Karthik

---

# 🤝 Contributing

Contributions are welcome!

1. Fork the repository
2. Create a new branch

```bash
git checkout -b feature-name
```

3. Commit changes

```bash
git commit -m "Added new feature"
```

4. Push to GitHub

```bash
git push origin feature-name
```

5. Create a Pull Request

---

# ⭐ Support

If you found this project helpful, please give it a ⭐ on GitHub.

---

# 📄 License

This project is developed for educational and learning purposes.
