# Feature Flag Management System

A full-stack MERN (MongoDB, Express.js, React.js, Node.js) application that enables organizations to manage feature flags using role-based access control.

The system consists of three separate React applications:

- Super Admin Application
- Organization Admin Application
- User Application

---

# Features

## Authentication

- JWT Authentication
- Secure Login
- Password Hashing using bcrypt
- Protected Routes

## Role Based Access Control

### Super Admin

- Login
- Create Organizations
- View Organizations
- Create Features
- Delete Features
- Manage Feature Flags

### Organization Admin

- Login
- View Organization Features
- Enable Feature
- Disable Feature

### User

- Login
- View Enabled Features Only
- Dynamic UI based on Feature Flags

---

# Tech Stack

## Frontend

- React.js
- Vite
- Bootstrap 5
- Axios

## Backend

- Node.js
- Express.js

## Database

- MongoDB
- Mongoose

## Authentication

- JWT
- bcryptjs

---

# Project Structure

```
feature-flag-management-system
│
├── backend
│
├── super-admin-app
│
├── admin-app
│
├── user-app
│
└── README.md
```

---

# Installation

## Clone Project

```bash
git clone <repository-url>

cd feature-flag-management-system
```

---

# Backend Setup

```bash
cd backend

npm install

npm run dev
```

Create a `.env` file inside the backend folder.

Example:

```env
PORT=5000

MONGODB_URI=mongodb://127.0.0.1:27017/feature_flag_db

JWT_SECRET=your_secret_key

SUPER_ADMIN_EMAIL=admin@byepo.com

SUPER_ADMIN_PASSWORD=admin123
```

---

# Super Admin App

```bash
cd super-admin-app

npm install

npm run dev
```

Runs on

```
http://localhost:5173
```

---

# Organization Admin App

```bash
cd admin-app

npm install

npm run dev
```

Runs on

```
http://localhost:5174
```

---

# User App

```bash
cd user-app

npm install

npm run dev
```

Runs on

```
http://localhost:5175
```

---

# API Endpoints

## Authentication

```
POST /api/auth/signup

POST /api/auth/login

POST /api/auth/super-admin/login
```

## Organizations

```
POST /api/organizations

GET /api/organizations
```

## Features

```
POST /api/features

GET /api/features

PUT /api/features/:id

DELETE /api/features/:id
```

---

# Login Credentials

## Super Admin

Email

```
admin@byepo.com
```

Password

```
admin123
```

---

## Organization Admin

Example

```
manoj@example.com
```

Password

```
123456
```

---

# Application Workflow

```
Super Admin
        │
        ▼
Create Organization
        │
        ▼
Create Features
        │
        ▼
Organization Admin
        │
        ▼
Enable / Disable Features
        │
        ▼
User Application
        │
        ▼
Only Enabled Features are Visible
```

---

# Key Functionalities

- JWT Authentication
- Role-Based Authorization
- Organization Management
- Feature Management
- Feature Flag Toggle
- Dynamic Feature Visibility
- RESTful API
- MongoDB Integration

---

# Future Enhancements

- Search Features
- Pagination
- Audit Logs
- Feature Scheduling
- Email Notifications
- Dashboard Analytics

---

# Author

**Manoj Kumar R**

MERN Stack Developer