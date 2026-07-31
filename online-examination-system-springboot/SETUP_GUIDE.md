# Online Examination System - Quick Setup Guide

## Step-by-Step Installation Guide

### Prerequisites
- Java 17+
- MySQL 8.0+
- Maven 3.6+
- Git

### Installation Steps

#### 1. **Clone/Extract the Project**
```bash
cd online-examination-system-springboot
```

#### 2. **Setup MySQL Database**

Open MySQL command line or MySQL Workbench and run:

```sql
CREATE DATABASE examhub_db;
USE examhub_db;
```

Then import the sample data from `database_setup.sql`:
```bash
mysql -u root -p examhub_db < database_setup.sql
```

#### 3. **Configure Database Connection**

Edit `src/main/resources/application.properties`:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/examhub_db
spring.datasource.username=root
spring.datasource.password=YOUR_MYSQL_PASSWORD
```

#### 4. **Build the Project**

```bash
mvn clean install
```

#### 5. **Run the Application**

```bash
mvn spring-boot:run
```

Or run the JAR file:
```bash
java -jar target/online-examination-system-1.0.0.jar
```

The server will start on `http://localhost:8080`

### Test Credentials (From Sample Data)

**Admin Account:**
- Email: `admin@examhub.com`
- Password: `password123`
- Role: ADMIN

**Student Accounts:**
- `john@example.com` / `password123` (STU001)
- `jane@example.com` / `password123` (STU002)
- `bob@example.com` / `password123` (STU003)

### Testing Authentication

**Login Request:**
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@examhub.com",
    "password": "password123"
  }'
```

**Expected Response:**
```json
{
  "token": "eyJhbGciOiJIUzUxMiJ9...",
  "type": "Bearer",
  "id": 1,
  "email": "admin@examhub.com",
  "firstName": "Admin",
  "lastName": "User",
  "role": "ADMIN"
}
```

### Admin Features to Test

1. **View All Students**
   ```bash
   curl -X GET http://localhost:8080/api/admin/students \
     -H "Authorization: Bearer YOUR_TOKEN"
   ```

2. **View Dashboard Statistics**
   ```bash
   curl -X GET http://localhost:8080/api/admin/dashboard/statistics \
     -H "Authorization: Bearer YOUR_TOKEN"
   ```

3. **View Student Performance**
   ```bash
   curl -X GET http://localhost:8080/api/admin/students/2/performance \
     -H "Authorization: Bearer YOUR_TOKEN"
   ```

### Student Features to Test

1. **Get Available Exams**
   ```bash
   curl -X GET http://localhost:8080/api/student/exams/available \
     -H "Authorization: Bearer YOUR_TOKEN"
   ```

2. **Get Exam Details**
   ```bash
   curl -X GET http://localhost:8080/api/student/exams/1 \
     -H "Authorization: Bearer YOUR_TOKEN"
   ```

3. **Submit Exam**
   ```bash
   curl -X POST http://localhost:8080/api/student/exams/1/submit \
     -H "Content-Type: application/json" \
     -H "Authorization: Bearer YOUR_TOKEN" \
     -d '{
       "answers": [
         {
           "questionId": 1,
           "selectedAnswer": "2",
           "isAttempted": true
         }
       ]
     }'
   ```

### Common Issues & Solutions

**Issue: "Database connection failed"**
- Check MySQL is running: `mysql -u root -p`
- Verify credentials in `application.properties`
- Check database exists: `SHOW DATABASES;`

**Issue: "Port 8080 already in use"**
- Change port in `application.properties`: `server.port=8081`
- Or kill the process: `lsof -ti:8080 | xargs kill -9`

**Issue: "Access denied for user 'root'@'localhost'"**
- Verify MySQL password is correct
- Try connecting directly: `mysql -u root -p`

### Project Structure

```
online-examination-system-springboot/
├── src/main/java/com/examhub/
│   ├── controller/          # REST API endpoints
│   ├── service/             # Business logic
│   ├── repository/          # Database access
│   ├── entity/              # JPA entities
│   ├── dto/                 # Data transfer objects
│   ├── config/              # Configuration classes
│   ├── security/            # Security utilities
│   └── ExamHubApplication.java
├── src/main/resources/
│   └── application.properties
├── pom.xml                  # Maven dependencies
├── README.md                # Full documentation
├── database_setup.sql       # Sample data
└── SETUP_GUIDE.md
```

### Frontend Integration

The backend is configured to work with the React frontend at `http://localhost:5173`.

**In application.properties, CORS is enabled for:**
```
http://localhost:5173
http://localhost:3000
```

To connect frontend to backend:
- Set API base URL to `http://localhost:8080/api`
- Add Authorization header with token in all protected requests

### Database Tables Created

The application automatically creates:
- `users` - Student and admin accounts
- `exams` - Exam definitions
- `questions` - Exam questions
- `results` - Results and scores
- `student_answers` - Student's submitted answers

### Next Steps

1. ✅ Database setup complete
2. ✅ Backend running on port 8080
3. Run the React frontend
4. Login with test credentials
5. Admin: Create exams and manage students
6. Student: Take tests and view results

### Useful Commands

**Check if MySQL is running:**
```bash
# Windows
netstat -an | findstr :3306

# Linux/Mac
lsof -i :3306
```

**View application logs:**
```bash
tail -f logs/application.log
```

**Rebuild without tests:**
```bash
mvn clean install -DskipTests
```

**Check Maven dependencies:**
```bash
mvn dependency:tree
```

### Support

For issues or questions:
1. Check the README.md for detailed API documentation
2. Review API endpoints in the controllers
3. Check application.properties for configuration
4. Review sample data in database_setup.sql

---

**Congratulations! Your Online Examination System backend is ready to use!** 🎉
