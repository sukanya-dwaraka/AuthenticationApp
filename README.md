# 🚀 MERN Task Manager (Authentication & Role-Based Access)

## 📌 Overview

This project is a full-stack MERN application that implements secure user authentication and role-based authorization.
Users can register, log in, and manage their own tasks through a protected dashboard.

---

## 🛠️ Tech Stack

* **Backend:** Node.js, Express.js, MongoDB, Mongoose
* **Frontend:** React (Vite), Tailwind CSS
* **Authentication:** JWT (JSON Web Token), bcrypt

---

## 🔐 Features

* User Registration & Login
* Password hashing using bcrypt
* JWT-based authentication
* Role-Based Access Control (User / Admin)
* Protected API routes using middleware
* Task Management (Create, Read, Update, Delete)
* Secure API design with validation and error handling

---

## 📂 Project Structure

```
backend/
frontend/
```

---

## ⚙️ Setup Instructions

### 1. Clone Repository

```
git clone https://github.com/sukanya-dwaraka/AuthenticationApp
cd AuthPro
```

---

### 2. Backend Setup

```
cd backend
npm install
```

Create a `.env` file:

```
PORT=3200
MONGO_URI=mongodb_connection_string
JWT_SECRET=secret_key
```

Run backend:

```
npm run dev
```

---

### 3. Frontend Setup

```
cd frontend
npm install
npm run dev
```

---

## 🔗 API Endpoints

### Authentication

* POST `/api/v1/users/register`
* POST `/api/v1/users/login`

### Tasks

* GET `/api/v1/tasks`
* POST `/api/v1/tasks`
* PUT `/api/v1/tasks/:id`
* DELETE `/api/v1/tasks/:id`

---

## 🔑 Authentication Flow

1. User logs in and receives a JWT token
2. Token is stored in the frontend
3. Token is sent in request headers:

   ```
   Authorization: Bearer <token>
   ```
4. Backend verifies the token and allows access to protected routes

---

## ⚠️ Note

Due to time constraints, the project is not deployed.
You can run it locally using the setup instructions above.

---

## 👨‍💻 Author

Sukanya Dwaraka – MERN Stack Developer

This project was developed as part of a Backend Developer Internship Assignment.
