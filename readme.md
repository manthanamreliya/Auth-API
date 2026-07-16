# 🔐 Authentication Session API

A production-inspired REST API built with **Node.js**, **Express.js**, **PostgreSQL**, and **Drizzle ORM** that implements **Session-Based Authentication**.

Users can sign up, log in, maintain authenticated sessions, retrieve their profile, and update their profile securely.

---

## 🚀 Features

- User Registration (Signup)
- User Login
- Session-Based Authentication
- Password Hashing using HMAC + Salt
- PostgreSQL Database
- Drizzle ORM
- Protected Routes
- User Profile API
- Update User Profile
- Docker Support for PostgreSQL
- Environment Variable Configuration

---

## 🛠️ Tech Stack

- Node.js
- Express.js
- PostgreSQL
- Drizzle ORM
- Docker
- Crypto (Node.js)
- pnpm

---

## 📂 Project Structure

```
.
├── db
│   ├── index.js
│   └── schema.js
│
├── routes
│   └── user.routes.js
│
├── docker-compose.yml
├── drizzle.config.js
├── index.js
├── package.json
└── .env
```

---

## ⚙️ Installation

### Clone Repository

```bash
git clone https://github.com/<your-username>/authentication-session.git
```

```bash
cd authentication-session
```

### Install Dependencies

```bash
pnpm install
```

---

## 🐳 Start PostgreSQL using Docker

```bash
docker compose up -d
```

---

## 🔑 Environment Variables

Create a `.env` file.

```env
PORT=8000

DATABASE_URL=postgresql://username:password@localhost:5432/database_name
```

---

## 🗄️ Database Migration

Generate migration

```bash
pnpm drizzle-kit generate
```

Push schema

```bash
pnpm drizzle-kit push
```

---

## ▶️ Run Project

```bash
pnpm dev
```

Server

```
http://localhost:8000
```

---

# 📡 API Endpoints

## Health Check

### GET /

Returns server status.

---

## Signup

### POST /user/signup

### Request

```json
{
  "name": "John Doe",
  "email": "john@gmail.com",
  "password": "12345678"
}
```

### Response

```json
{
  "status": "success",
  "data": {
    "userId": 1
  }
}
```

---

## Login

### POST /user/login

### Request

```json
{
  "email": "john@gmail.com",
  "password": "12345678"
}
```

### Response

```json
{
  "status": "success",
  "sessionId": "YOUR_SESSION_ID"
}
```

---

## Get Current User

### GET /user

### Headers

```
session-id: YOUR_SESSION_ID
```

### Response

```json
{
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@gmail.com"
  }
}
```

---

## Update User

### PATCH /user

### Headers

```
session-id: YOUR_SESSION_ID
```

### Request

```json
{
  "name": "Updated Name"
}
```

### Response

```json
{
  "status": "success"
}
```

---

# 🔒 Authentication Flow

```
Signup
   │
   ▼
Store User + Salt + Password Hash
   │
   ▼
Login
   │
   ▼
Verify Password
   │
   ▼
Create Session
   │
   ▼
Return Session ID
   │
   ▼
Client stores Session ID
   │
   ▼
Client sends Session ID in every request
   │
   ▼
Server validates Session
   │
   ▼
Access Protected Routes
```

---

# 🔐 Password Security

Passwords are never stored in plain text.

Authentication uses:

- Random Salt Generation
- HMAC SHA-256 Password Hashing

---


# 📚 Learning Objectives

This project demonstrates:

- REST API Design
- Express Middleware
- Session-Based Authentication
- Password Hashing
- PostgreSQL Integration
- Drizzle ORM
- Protected Routes
- Dockerized Database
- Environment Configuration

