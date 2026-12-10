# 📋 Faculty Attendance API

A secure Faculty Attendance REST API built using Node.js, Express.js, MongoDB, JWT Authentication, and bcryptjs.

## 🎯 Project Objective

The main objective of this project is to create a secure Attendance Management API where Faculty can register, login, mark their attendance, and view today's attendance.

## 🛠️ Technologies Used

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JWT (JSON Web Token)
- bcryptjs
- dotenv
- Postman

## ✨ Features

- Faculty Registration
- Faculty Login
- Password Hashing using bcryptjs
- JWT Token Generation
- JWT Authentication Middleware
- Protected Routes
- Mark Attendance (Present / Absent)
- Prevent Duplicate Attendance
- Get Today's Attendance
- Date-based Attendance Filtering

## 📁 Project Structure

```
attendance-api/
│
├── models/
│   ├── Faculty.js
│   └── Attendance.js
│
├── middleware/
│   └── auth.js
│
├── screenshots/
│   ├── Screenshot1.png
│   ├── Screenshot2.png
│   ├── Screenshot3.png
│   ├── Screenshot4.png
│   ├── Screenshot5.png
│   ├── Screenshot6.png
│   ├── Screenshot7.png
│   ├── Screenshot8.png
│   ├── Screenshot9.png
│   ├── Screenshot10.png
│   └── Screenshot11.png
│
├── .env
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
└── README.md

```

## 📋 Attendance Rules

- Faculty must login before accessing protected APIs.
- Faculty can mark Present or Absent.
- One Faculty can mark attendance only once per day.
- Faculty can view their own today's attendance.
- Duplicate attendance is not allowed.

## 🧪 API Testing

All APIs are tested using Postman.

Testing includes:

- Faculty Registration
- Faculty Login
- JWT Token Generation
- Protected Route Access
- Mark Attendance
- Duplicate Attendance Validation
- Get Today's Attendance
- Invalid and Expired Token Testing



## 📸 Screenshots

### 1. Faculty Registration
![Register API](./Screenshots/Screenshot1.png)
![Register API](./Screenshots/Screenshot2.png)

---

### 2. Faculty Login
![Login API](./Screenshots/Screenshot3.png)
![Login API](./Screenshots/Screenshot4.png)

---

### 3. Faculty Profile
![Profile API](./Screenshots/Screenshot5.png)

---

### 4. Mark Attendance
![Attendance API](./Screenshots/Screenshot6.png)
![Attendance API](./Screenshots/Screenshot7.png)

---

### 5. Get Today's Attendance
![Today's Attendance](./Screenshots/Screenshot8.png)
![Today's Attendance](./Screenshots/Screenshot9.png)

---

### 6.Faculty Collection
![Faculty Collection](./Screenshots/Screenshot10.png)

---

### 7. Attendance Collection
![Attendance Collection](./Screenshots/Screenshot11.png)



