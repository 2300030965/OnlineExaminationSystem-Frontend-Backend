# Online Examination System - Spring Boot Backend

A complete Spring Boot backend for an online examination system with user authentication, exam management, question management, and result tracking.

## Features

- **User Authentication & Authorization**
  - User registration and login
  - JWT token-based authentication
  - Role-based access (Admin, Student)

- **Admin Dashboard**
  - Manage students (view, update, deactivate/activate)
  - Create and manage exams
  - Manage exam questions
  - View exam analytics and statistics
  - Track student performance

- **Exam Management**
  - Create exams with multiple choice questions
  - Set exam timing, marks, and passing criteria
  - Publish/Archive exams
  - Negative marking support
  - Question shuffling option

- **Student Features**
  - View available exams
  - Take exams with real-time timer
  - Submit answers
  - View results and performance analytics
  - Track exam history

- **Analytics**
  - **Admin**: View exam statistics, average scores, pass rates
  - **Student**: Track personal performance across exams

## Tech Stack

- **Framework**: Spring Boot 3.1.5
- **Database**: MySQL 8.0
- **ORM**: JPA/Hibernate
- **Security**: Spring Security + JWT
- **Authentication**: JWT Token-based
- **API Documentation**: RESTful API
- **Build Tool**: Maven

## Prerequisites

- Java 17 or higher
- MySQL 8.0 or higher
- Maven 3.6 or higher

## Setup Instructions

### 1. Database Setup

Create MySQL database:
```sql
CREATE DATABASE examhub_db;
```

### 2. Update Database Credentials

Edit `src/main/resources/application.properties`:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/examhub_db
spring.datasource.username=root
spring.datasource.password=your_password
```

### 3. Build and Run

```bash
# Clone the repository
git clone <repository-url>

# Navigate to project directory
cd online-examination-system-springboot

# Build the project
mvn clean install

# Run the application
mvn spring-boot:run
```

The application will start on `http://localhost:8080`

## API Endpoints

### Authentication Endpoints

#### Register User
```
POST /api/auth/register
Content-Type: application/json

{
  "email": "student@example.com",
  "password": "password123",
  "firstName": "John",
  "lastName": "Doe",
  "enrollmentNumber": "ENR123",
  "phoneNumber": "+1234567890",
  "address": "123 Street",
  "city": "New York",
  "state": "NY",
  "country": "USA"
}
```

#### Login
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "student@example.com",
  "password": "password123"
}
```

Response:
```json
{
  "token": "eyJhbGciOiJIUzUxMiJ9...",
  "type": "Bearer",
  "id": 1,
  "email": "student@example.com",
  "firstName": "John",
  "lastName": "Doe",
  "role": "USER"
}
```

### Admin Endpoints

#### Get All Students
```
GET /api/admin/students
Authorization: Bearer <token>
```

#### Get Student by ID
```
GET /api/admin/students/{id}
Authorization: Bearer <token>
```

#### Search Students
```
GET /api/admin/students/search?searchTerm=john
Authorization: Bearer <token>
```

#### Update Student
```
PUT /api/admin/students/{id}
Authorization: Bearer <token>
Content-Type: application/json

{
  "firstName": "John",
  "lastName": "Doe",
  "phoneNumber": "+1234567890",
  ...
}
```

#### Deactivate Student
```
PUT /api/admin/students/{id}/deactivate
Authorization: Bearer <token>
```

#### Activate Student
```
PUT /api/admin/students/{id}/activate
Authorization: Bearer <token>
```

#### Dashboard Statistics
```
GET /api/admin/dashboard/statistics
Authorization: Bearer <token>
```

#### Exam Results by Exam ID
```
GET /api/admin/exams/{examId}/results
Authorization: Bearer <token>
```

#### Exam Analytics
```
GET /api/admin/exams/{examId}/analytics
Authorization: Bearer <token>
```

#### Student Performance
```
GET /api/admin/students/{userId}/performance
Authorization: Bearer <token>
```

### Exam Endpoints

#### Create Exam
```
POST /api/exams
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Mathematics Exam",
  "description": "Basic Mathematics",
  "difficulty": "MEDIUM",
  "timeLimit": 60,
  "totalMarks": 100,
  "passingMarks": 40,
  "totalAttempts": 2,
  "shuffleQuestions": true,
  "showAnswers": true,
  "negativeMarking": true,
  "negativeMarkingValue": 25
}
```

#### Get All Exams
```
GET /api/exams
```

#### Get Published Exams
```
GET /api/exams/published
```

#### Get Active Exams
```
GET /api/exams/active
```

#### Get Exam by ID
```
GET /api/exams/{id}
```

#### Update Exam
```
PUT /api/exams/{id}
Authorization: Bearer <token>
Content-Type: application/json
```

#### Publish Exam
```
PUT /api/exams/{id}/publish
Authorization: Bearer <token>
```

#### Archive Exam
```
PUT /api/exams/{id}/archive
Authorization: Bearer <token>
```

#### Delete Exam
```
DELETE /api/exams/{id}
Authorization: Bearer <token>
```

### Question Endpoints

#### Add Question to Exam
```
POST /api/exams/{examId}/questions
Authorization: Bearer <token>
Content-Type: application/json

{
  "questionText": "What is 2+2?",
  "questionType": "MULTIPLE_CHOICE",
  "option1": "3",
  "option2": "4",
  "option3": "5",
  "option4": "6",
  "correctOption": 2,
  "explanation": "2+2 equals 4",
  "marks": 1,
  "questionNumber": 1
}
```

#### Get Questions by Exam ID
```
GET /api/exams/{examId}/questions
Authorization: Bearer <token>
```

#### Get Question by ID
```
GET /api/exams/questions/{questionId}
Authorization: Bearer <token>
```

#### Update Question
```
PUT /api/exams/questions/{questionId}
Authorization: Bearer <token>
Content-Type: application/json
```

#### Delete Question
```
DELETE /api/exams/questions/{questionId}
Authorization: Bearer <token>
```

### Student Endpoints

#### Get Available Exams
```
GET /api/student/exams/available
Authorization: Bearer <token>
```

#### Get Exam Details
```
GET /api/student/exams/{examId}
Authorization: Bearer <token>
```

#### Get Exam Questions (for taking exam)
```
GET /api/student/exams/{examId}/questions
Authorization: Bearer <token>
```

#### Submit Exam
```
POST /api/student/exams/{examId}/submit
Authorization: Bearer <token>
Content-Type: application/json

{
  "answers": [
    {
      "questionId": 1,
      "selectedAnswer": "2",
      "isAttempted": true
    },
    ...
  ]
}
```

#### Get My Results
```
GET /api/student/results
Authorization: Bearer <token>
```

#### Get Result Details
```
GET /api/student/results/{resultId}
Authorization: Bearer <token>
```

#### Get My Exam Result
```
GET /api/student/exams/{examId}/result
Authorization: Bearer <token>
```

#### Get My Performance
```
GET /api/student/performance
Authorization: Bearer <token>
```

## Database Schema

The application automatically creates the following tables:

- `users` - User information (students and admins)
- `exams` - Exam definitions
- `questions` - Exam questions
- `results` - Exam results
- `student_answers` - Student's answers to questions

## Configuration

Key configurations in `application.properties`:

- `spring.datasource.url` - MySQL database URL
- `spring.datasource.username` - Database username
- `spring.datasource.password` - Database password
- `server.port` - Server port (default: 8080)
- `jwt.secret` - JWT secret key
- `jwt.expiration` - JWT token expiration time in milliseconds

## Error Handling

API returns standard HTTP status codes:
- `200 OK` - Successful GET, PUT requests
- `201 Created` - Successful POST request
- `400 Bad Request` - Invalid input
- `401 Unauthorized` - Missing or invalid token
- `403 Forbidden` - Insufficient permissions
- `404 Not Found` - Resource not found
- `500 Internal Server Error` - Server error

## Future Enhancements

- Email notifications for exam reminders
- Image questions support
- Code submission questions
- Proctoring features
- Mobile app integration
- Advanced analytics and reporting
- Question bank versioning
- Exam templates

## Support and Documentation

For issues or questions, please refer to the documentation or create an issue in the repository.

## License

This project is licensed under the MIT License.
