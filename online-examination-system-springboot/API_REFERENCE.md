# API Reference Guide

## Base URL
```
http://localhost:8080/api
```

## Authentication

All protected endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

Get token by login:
```json
POST /auth/login
{
  "email": "user@example.com",
  "password": "password123"
}
```

---

## 1. Authentication API

### Register New User
```http
POST /auth/register
Content-Type: application/json

{
  "email": "student@example.com",
  "password": "password123",
  "firstName": "John",
  "lastName": "Doe",
  "enrollmentNumber": "STU001",
  "phoneNumber": "+1234567890",
  "address": "123 Main St",
  "city": "New York",
  "state": "NY",
  "country": "USA"
}
```

**Response (201 Created):**
```json
{
  "token": "eyJhbGciOiJIUzUxMiJ9...",
  "type": "Bearer",
  "id": 2,
  "email": "student@example.com",
  "firstName": "John",
  "lastName": "Doe",
  "role": "USER",
  "message": "User registered successfully"
}
```

### Login
```http
POST /auth/login
Content-Type: application/json

{
  "email": "student@example.com",
  "password": "password123"
}
```

**Response (200 OK):**
```json
{
  "token": "eyJhbGciOiJIUzUxMiJ9...",
  "type": "Bearer",
  "id": 2,
  "email": "student@example.com",
  "firstName": "John",
  "lastName": "Doe",
  "role": "USER",
  "message": "Login successful"
}
```

### Validate Token
```http
GET /auth/validate
Authorization: Bearer <token>
```

---

## 2. Admin API

### Student Management

#### Get All Students
```http
GET /admin/students
Authorization: Bearer <admin_token>
```

**Response (200 OK):**
```json
[
  {
    "id": 2,
    "email": "john@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "enrollmentNumber": "STU001",
    "role": "USER",
    "isActive": true,
    "totalExamsTaken": 3,
    "averageScore": 75.5,
    "createdAt": "2024-01-15T10:30:00",
    "lastLoginAt": "2024-01-20T14:45:00"
  },
  ...
]
```

#### Get Student by ID
```http
GET /admin/students/{studentId}
Authorization: Bearer <admin_token>
```

#### Search Students
```http
GET /admin/students/search?searchTerm=john
Authorization: Bearer <admin_token>
```

#### Update Student
```http
PUT /admin/students/{studentId}
Authorization: Bearer <admin_token>
Content-Type: application/json

{
  "firstName": "John",
  "lastName": "Doe",
  "phoneNumber": "+19876543210",
  "address": "456 Oak St",
  "city": "Boston",
  "state": "MA",
  "country": "USA"
}
```

#### Deactivate Student
```http
PUT /admin/students/{studentId}/deactivate
Authorization: Bearer <admin_token>
```

**Response (200 OK):**
```json
"Student deactivated successfully"
```

#### Activate Student
```http
PUT /admin/students/{studentId}/activate
Authorization: Bearer <admin_token>
```

### Exam Management

#### Get All Exams
```http
GET /admin/exams
Authorization: Bearer <admin_token>
```

#### Get Exam by ID
```http
GET /admin/exams/{examId}
Authorization: Bearer <admin_token>
```

#### Search Exams
```http
GET /admin/exams/search?keyword=java
Authorization: Bearer <admin_token>
```

### Analytics

#### Dashboard Statistics
```http
GET /admin/dashboard/statistics
Authorization: Bearer <admin_token>
```

**Response (200 OK):**
```json
{
  "totalStudents": 10,
  "totalExams": 5,
  "publishedExams": 3
}
```

#### Exam Results
```http
GET /admin/exams/{examId}/results
Authorization: Bearer <admin_token>
```

**Response (200 OK):**
```json
[
  {
    "id": 1,
    "userId": 2,
    "userName": "John Doe",
    "examId": 1,
    "examTitle": "Java Fundamentals",
    "obtainedMarks": 75,
    "totalMarks": 100,
    "percentage": 75.0,
    "totalQuestions": 5,
    "correctAnswers": 4,
    "wrongAnswers": 1,
    "attemptedQuestions": 5,
    "timeSpent": 2400,
    "resultStatus": "SUBMITTED",
    "isPassed": true,
    "submittedAt": "2024-01-20T15:30:00"
  },
  ...
]
```

#### Exam Analytics
```http
GET /admin/exams/{examId}/analytics
Authorization: Bearer <admin_token>
```

**Response (200 OK):**
```json
{
  "averageScore": 72.5,
  "totalAttempts": 8,
  "passedStudents": 6,
  "passPercentage": 75.0
}
```

#### Student Performance
```http
GET /admin/students/{studentId}/performance
Authorization: Bearer <admin_token>
```

**Response (200 OK):**
```json
{
  "student": {
    "id": 2,
    "email": "john@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "totalExamsTaken": 3,
    "averageScore": 78.5
  },
  "totalExamsTaken": 3,
  "averagePercentage": 78.5,
  "examsResults": [
    {
      "id": 1,
      "examTitle": "Java Fundamentals",
      "obtainedMarks": 75,
      "percentage": 75.0,
      "isPassed": true
    },
    ...
  ]
}
```

---

## 3. Exam API

### Create Exam
```http
POST /exams
Authorization: Bearer <admin_token>
Content-Type: application/json

{
  "title": "Advanced Java",
  "description": "Advanced Java Programming Concepts",
  "difficulty": "HARD",
  "timeLimit": 90,
  "totalMarks": 150,
  "passingMarks": 75,
  "totalAttempts": 3,
  "shuffleQuestions": true,
  "showAnswers": true,
  "negativeMarking": true,
  "negativeMarkingValue": 25
}
```

**Response (201 Created):**
```json
{
  "id": 2,
  "title": "Advanced Java",
  "description": "Advanced Java Programming Concepts",
  "difficulty": "HARD",
  "totalQuestions": 0,
  "timeLimit": 90,
  "totalMarks": 150.0,
  "passingMarks": 75.0,
  "totalAttempts": 3,
  "status": "DRAFT",
  "shuffleQuestions": true,
  "showAnswers": true,
  "negativeMarking": true,
  "negativeMarkingValue": 25.0,
  "createdAt": "2024-01-20T16:00:00"
}
```

### Get All Exams
```http
GET /exams
```

### Get Published Exams
```http
GET /exams/published
```

### Get Active Exams
```http
GET /exams/active
```

### Get Exam by ID
```http
GET /exams/{examId}
```

### Update Exam
```http
PUT /exams/{examId}
Authorization: Bearer <admin_token>
Content-Type: application/json

{
  "title": "Updated Title",
  "description": "Updated Description",
  "timeLimit": 120,
  ...
}
```

### Publish Exam
```http
PUT /exams/{examId}/publish
Authorization: Bearer <admin_token>
```

**Response (200 OK):**
```json
"Exam published successfully"
```

### Archive Exam
```http
PUT /exams/{examId}/archive
Authorization: Bearer <admin_token>
```

### Delete Exam
```http
DELETE /exams/{examId}
Authorization: Bearer <admin_token>
```

---

## 4. Question API

### Add Question to Exam
```http
POST /exams/{examId}/questions
Authorization: Bearer <admin_token>
Content-Type: application/json

{
  "questionText": "What is the output of 2+2?",
  "questionType": "MULTIPLE_CHOICE",
  "option1": "3",
  "option2": "4",
  "option3": "5",
  "option4": "6",
  "correctOption": 2,
  "explanation": "2+2 = 4",
  "marks": 2.0,
  "questionNumber": 1
}
```

**Response (201 Created):**
```json
{
  "id": 10,
  "examId": 1,
  "questionText": "What is the output of 2+2?",
  "questionType": "MULTIPLE_CHOICE",
  "option1": "3",
  "option2": "4",
  "option3": "5",
  "option4": "6",
  "correctOption": 2,
  "explanation": "2+2 = 4",
  "marks": 2.0,
  "questionNumber": 1,
  "createdAt": "2024-01-20T16:15:00"
}
```

### Get Exam Questions
```http
GET /exams/{examId}/questions
Authorization: Bearer <admin_token>
```

### Get Question by ID
```http
GET /exams/questions/{questionId}
Authorization: Bearer <admin_token>
```

### Update Question
```http
PUT /exams/questions/{questionId}
Authorization: Bearer <admin_token>
Content-Type: application/json

{
  "questionText": "Updated question text?",
  "option1": "Updated option 1",
  ...
}
```

### Delete Question
```http
DELETE /exams/questions/{questionId}
Authorization: Bearer <admin_token>
```

---

## 5. Student API

### Get Available Exams
```http
GET /student/exams/available
Authorization: Bearer <student_token>
```

### Get Exam Details
```http
GET /student/exams/{examId}
Authorization: Bearer <student_token>
```

### Get Exam Questions (For Taking Exam)
```http
GET /student/exams/{examId}/questions
Authorization: Bearer <student_token>
```

**Response (200 OK):**
```json
[
  {
    "id": 1,
    "examId": 1,
    "questionText": "What is 2+2?",
    "questionType": "MULTIPLE_CHOICE",
    "option1": "3",
    "option2": "4",
    "option3": "5",
    "option4": "6",
    "correctOption": null,
    "marks": 2.0,
    "questionNumber": 1
  },
  ...
]
```

### Submit Exam
```http
POST /student/exams/{examId}/submit
Authorization: Bearer <student_token>
Content-Type: application/json

{
  "answers": [
    {
      "questionId": 1,
      "selectedAnswer": "2",
      "isAttempted": true
    },
    {
      "questionId": 2,
      "selectedAnswer": "1",
      "isAttempted": true
    },
    {
      "questionId": 3,
      "selectedAnswer": null,
      "isAttempted": false
    }
  ]
}
```

**Response (200 OK):**
```json
{
  "id": 5,
  "userId": 2,
  "userName": "John Doe",
  "examId": 1,
  "examTitle": "Java Fundamentals",
  "obtainedMarks": 80.0,
  "totalMarks": 100.0,
  "percentage": 80.0,
  "totalQuestions": 5,
  "correctAnswers": 4,
  "wrongAnswers": 1,
  "attemptedQuestions": 5,
  "timeSpent": 1800,
  "resultStatus": "SUBMITTED",
  "isPassed": true,
  "submittedAt": "2024-01-20T17:00:00"
}
```

### Get My Results
```http
GET /student/results
Authorization: Bearer <student_token>
```

**Response (200 OK):**
```json
[
  {
    "id": 1,
    "examTitle": "Java Fundamentals",
    "obtainedMarks": 75.0,
    "totalMarks": 100.0,
    "percentage": 75.0,
    "isPassed": true,
    "submittedAt": "2024-01-15T15:30:00"
  },
  ...
]
```

### Get Result Details
```http
GET /student/results/{resultId}
Authorization: Bearer <student_token>
```

### Get My Exam Result
```http
GET /student/exams/{examId}/result
Authorization: Bearer <student_token>
```

### Get My Performance
```http
GET /student/performance
Authorization: Bearer <student_token>
```

**Response (200 OK):**
```json
{
  "totalExamsTaken": 3,
  "passedExams": 2,
  "failedExams": 1,
  "averageScore": 76.67,
  "results": [
    {
      "id": 1,
      "examTitle": "Java Fundamentals",
      "obtainedMarks": 75.0,
      "percentage": 75.0,
      "isPassed": true
    },
    ...
  ]
}
```

---

## Error Responses

### 400 Bad Request
```json
{
  "message": "Invalid input data"
}
```

### 401 Unauthorized
```json
{
  "message": "Invalid email or password"
}
```

### 403 Forbidden
```json
{
  "message": "Insufficient permissions"
}
```

### 404 Not Found
```json
{
  "message": "Resource not found"
}
```

### 500 Internal Server Error
```json
{
  "message": "Internal server error"
}
```

---

## Status Codes

| Code | Meaning |
|------|---------|
| 200 | OK - Successful request |
| 201 | Created - Resource created successfully |
| 400 | Bad Request - Invalid input |
| 401 | Unauthorized - Invalid credentials |
| 403 | Forbidden - Insufficient permissions |
| 404 | Not Found - Resource not found |
| 500 | Server Error - Internal error |

---

## Example Usage with Frontend

### React Implementation Example

```javascript
// Login
const login = async (email, password) => {
  const response = await fetch('http://localhost:8080/api/auth/login', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ email, password })
  });
  
  const data = await response.json();
  localStorage.setItem('token', data.token);
  return data;
};

// Get Available Exams
const getExams = async () => {
  const token = localStorage.getItem('token');
  const response = await fetch('http://localhost:8080/api/student/exams/available', {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  });
  return response.json();
};

// Submit Exam
const submitExam = async (examId, answers) => {
  const token = localStorage.getItem('token');
  const response = await fetch(`http://localhost:8080/api/student/exams/${examId}/submit`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify({ answers })
  });
  return response.json();
};
```

---

This API is production-ready and can be extended with additional features as needed!
