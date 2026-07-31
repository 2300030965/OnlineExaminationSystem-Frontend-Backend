-- Create Database
CREATE DATABASE IF NOT EXISTS examhub_db;
USE examhub_db;

-- Drop existing tables if they exist
DROP TABLE IF EXISTS student_answers;
DROP TABLE IF EXISTS results;
DROP TABLE IF EXISTS questions;
DROP TABLE IF EXISTS exams;
DROP TABLE IF EXISTS users;

-- Users Table
CREATE TABLE IF NOT EXISTS users (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    enrollment_number VARCHAR(100) UNIQUE NOT NULL,
    role ENUM('ADMIN', 'USER') NOT NULL DEFAULT 'USER',
    is_active BOOLEAN DEFAULT TRUE,
    phone_number VARCHAR(20),
    address VARCHAR(255),
    city VARCHAR(100),
    state VARCHAR(100),
    country VARCHAR(100),
    profile_image VARCHAR(255),
    total_exams_taken INT DEFAULT 0,
    average_score DOUBLE DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    last_login_at TIMESTAMP NULL,
    INDEX idx_email (email),
    INDEX idx_enrollment (enrollment_number),
    INDEX idx_role (role)
);

-- Exams Table
CREATE TABLE IF NOT EXISTS exams (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(255) NOT NULL,
    description LONGTEXT,
    difficulty ENUM('EASY', 'MEDIUM', 'HARD'),
    total_questions INT DEFAULT 0,
    time_limit INT NOT NULL,
    total_marks DOUBLE NOT NULL,
    passing_marks DOUBLE NOT NULL,
    total_attempts INT DEFAULT 1,
    status ENUM('DRAFT', 'PUBLISHED', 'ARCHIVED') DEFAULT 'DRAFT',
    start_date_time TIMESTAMP NULL,
    end_date_time TIMESTAMP NULL,
    shuffle_questions BOOLEAN DEFAULT FALSE,
    show_answers BOOLEAN DEFAULT TRUE,
    negative_marking BOOLEAN DEFAULT FALSE,
    negative_marking_value DOUBLE DEFAULT 0,
    created_by BIGINT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (created_by) REFERENCES users(id),
    INDEX idx_status (status),
    INDEX idx_created_by (created_by),
    CONSTRAINT fk_exam_creator FOREIGN KEY (created_by) REFERENCES users(id)
);

-- Questions Table
CREATE TABLE IF NOT EXISTS questions (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    exam_id BIGINT NOT NULL,
    question_text LONGTEXT NOT NULL,
    question_type ENUM('MULTIPLE_CHOICE', 'TRUE_FALSE', 'SHORT_ANSWER', 'ESSAY'),
    option1 LONGTEXT,
    option2 LONGTEXT,
    option3 LONGTEXT,
    option4 LONGTEXT,
    correct_option INT NOT NULL,
    explanation TEXT,
    marks DOUBLE NOT NULL,
    question_number INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (exam_id) REFERENCES exams(id) ON DELETE CASCADE,
    INDEX idx_exam_id (exam_id),
    CONSTRAINT fk_question_exam FOREIGN KEY (exam_id) REFERENCES exams(id) ON DELETE CASCADE
);

-- Results Table
CREATE TABLE IF NOT EXISTS results (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    user_id BIGINT NOT NULL,
    exam_id BIGINT NOT NULL,
    obtained_marks DOUBLE DEFAULT 0,
    total_marks DOUBLE NOT NULL,
    percentage DOUBLE NOT NULL,
    total_questions INT NOT NULL,
    correct_answers INT DEFAULT 0,
    wrong_answers INT DEFAULT 0,
    attempted_questions INT DEFAULT 0,
    time_spent INT NOT NULL,
    result_status ENUM('SUBMITTED', 'EVALUATED', 'PENDING') DEFAULT 'SUBMITTED',
    is_passed BOOLEAN DEFAULT FALSE,
    started_at TIMESTAMP,
    submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (exam_id) REFERENCES exams(id),
    INDEX idx_user_id (user_id),
    INDEX idx_exam_id (exam_id),
    INDEX idx_is_passed (is_passed),
    CONSTRAINT fk_result_user FOREIGN KEY (user_id) REFERENCES users(id),
    CONSTRAINT fk_result_exam FOREIGN KEY (exam_id) REFERENCES exams(id)
);

-- Student Answers Table
CREATE TABLE IF NOT EXISTS student_answers (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    result_id BIGINT NOT NULL,
    question_id BIGINT NOT NULL,
    selected_answer LONGTEXT,
    is_correct BOOLEAN DEFAULT FALSE,
    obtained_marks DOUBLE DEFAULT 0,
    is_attempted BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (result_id) REFERENCES results(id),
    FOREIGN KEY (question_id) REFERENCES questions(id),
    INDEX idx_result_id (result_id),
    INDEX idx_question_id (question_id),
    CONSTRAINT fk_answer_result FOREIGN KEY (result_id) REFERENCES results(id) ON DELETE CASCADE,
    CONSTRAINT fk_answer_question FOREIGN KEY (question_id) REFERENCES questions(id)
);

-- Insert Admin User (password: password123 - bcrypt hashed)
INSERT INTO users (email, password, first_name, last_name, enrollment_number, role, is_active, created_at)
VALUES ('admin@examhub.com', '$2a$10$slYQmyNdGzin7olVN3p5Be7DlH.PKZbv5H8KnzzVgXXbVxzy2QJOG', 'Admin', 'User', 'ADM001', 'ADMIN', TRUE, NOW());
