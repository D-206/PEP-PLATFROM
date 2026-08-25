-- PostgreSQL Database Schema for PEP Platform

CREATE TABLE IF NOT EXISTS users (
    id VARCHAR(36) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS students (
    id VARCHAR(36) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    roll_number VARCHAR(50),
    class_name VARCHAR(100),
    parent_id VARCHAR(36),
    parent_email VARCHAR(255),
    average_score DOUBLE PRECISION DEFAULT 0.0,
    attendance DOUBLE PRECISION DEFAULT 100.0,
    risk_level VARCHAR(20) DEFAULT 'GOOD'
);

CREATE TABLE IF NOT EXISTS marks (
    id VARCHAR(36) PRIMARY KEY,
    student_id VARCHAR(36) REFERENCES students(id),
    subject_name VARCHAR(100) NOT NULL,
    score DOUBLE PRECISION NOT NULL,
    max_score DOUBLE PRECISION DEFAULT 100.0,
    exam_name VARCHAR(100) NOT NULL,
    date VARCHAR(20) NOT NULL
);

CREATE TABLE IF NOT EXISTS attendance (
    id VARCHAR(36) PRIMARY KEY,
    student_id VARCHAR(36) REFERENCES students(id),
    date VARCHAR(20) NOT NULL,
    status VARCHAR(50) NOT NULL
);

CREATE TABLE IF NOT EXISTS assignments (
    id VARCHAR(36) PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    subject VARCHAR(100) NOT NULL,
    class_name VARCHAR(100) NOT NULL,
    due_date VARCHAR(20) NOT NULL,
    total_points INTEGER DEFAULT 100
);

CREATE TABLE IF NOT EXISTS activity_logs (
    id VARCHAR(36) PRIMARY KEY,
    user_name VARCHAR(255) NOT NULL,
    action VARCHAR(255) NOT NULL,
    role VARCHAR(50),
    ip_address VARCHAR(45),
    timestamp VARCHAR(50)
);
