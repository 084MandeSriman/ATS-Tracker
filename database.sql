CREATE DATABASE ultimate_ats;
USE ultimate_ats;

-- USERS
CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100),
    email VARCHAR(150) UNIQUE,
    password VARCHAR(255),
    role ENUM('Admin','Recruiter','HiringManager'),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- REQUISITIONS
CREATE TABLE requisitions (
    id INT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(200),
    department VARCHAR(100),
    hiring_manager_id INT,
    budget DECIMAL(10,2),
    priority ENUM('Low','Medium','High'),
    status ENUM('Draft','Pending','Approved','Closed'),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- JOBS
CREATE TABLE jobs (
    id INT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(200),
    requisition_id INT,
    recruiter_id INT,
    status ENUM('Open','Closed','Archived'),
    open_positions INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- CANDIDATES
CREATE TABLE candidates (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100),
    email VARCHAR(150),
    phone VARCHAR(20),
    experience INT,
    skills TEXT,
    source VARCHAR(100),
    stage VARCHAR(50),
    job_id INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- CLIENTS
CREATE TABLE clients (
    id INT PRIMARY KEY AUTO_INCREMENT,
    company_name VARCHAR(150),
    contact_person VARCHAR(100),
    email VARCHAR(150),
    revenue DECIMAL(10,2),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- INTERVIEWS
CREATE TABLE interviews (
    id INT PRIMARY KEY AUTO_INCREMENT,
    candidate_id INT,
    job_id INT,
    interviewer VARCHAR(100),
    interview_date DATETIME,
    status ENUM('Scheduled','Completed','Cancelled')
);

-- OFFERS
CREATE TABLE offers (
    id INT PRIMARY KEY AUTO_INCREMENT,
    candidate_id INT,
    salary DECIMAL(10,2),
    status ENUM('Released','Accepted','Declined','Negotiation')
);