# 🔐 Authentication API

A collection of production-style authentication implementations built with **Node.js**, **Express.js**, **PostgreSQL**, and **Drizzle ORM**.

This repository demonstrates different authentication strategies used in modern backend applications and serves as a learning resource for understanding how authentication works internally.

---

## 📂 Repository Structure

```text
Authentication-API/
│
├── session-auth/
│   ├── db/
│   ├── routes/
│   ├── index.js
│   ├── package.json
│   └── ...
│
├── jwt-auth/
│   ├── db/
│   ├── middleware/
│   ├── routes/
│   ├── index.js
│   ├── package.json
│   └── ...
│
└── README.md
```

---

# 🚀 Projects

## 1️⃣ Session-Based Authentication

**Location**

```text
session-auth/
```

### Features

- User Registration (Sign Up)
- User Login
- Password Hashing using bcrypt
- Session-Based Authentication
- Protected Routes
- User Profile
- PostgreSQL Database
- Drizzle ORM

### Authentication Flow

```text
Sign Up
   ↓
Store User
   ↓
Login
   ↓
Create Session
   ↓
Store Session
   ↓
Client sends Session ID
   ↓
Authenticate User
```

---

## 2️⃣ JWT Authentication

**Location**

```text
jwt-auth/
```

### Features

- User Registration
- User Login
- Password Hashing
- JWT Authentication
- Authentication Middleware
- Protected Routes
- Admin Routes
- PostgreSQL Database
- Drizzle ORM

### Authentication Flow

```text
Login
   ↓
Generate JWT
   ↓
Return Token
   ↓
Client stores Token
   ↓
Authorization Header
   ↓
Verify JWT
   ↓
Access Protected Routes
```

---

# 🛠️ Tech Stack

- Node.js
- Express.js
- PostgreSQL
- Drizzle ORM
- Docker
- bcrypt
- JSON Web Token (JWT)
- pnpm

---

# ⚙️ Getting Started

Clone the repository

```bash
git clone https://github.com/manthanamreliya/Auth-API.git
```

---

## Run Session Authentication

```bash
cd session-auth
pnpm install
pnpm dev
```

---

## Run JWT Authentication

```bash
cd jwt-auth
pnpm install
pnpm dev
```

---

# 📖 Authentication Concepts Covered

- Authentication vs Authorization
- Session-Based Authentication
- JWT Authentication
- Password Hashing
- Protected Routes
- Middleware
- HTTP Headers
- Request Lifecycle
- PostgreSQL Integration
- REST APIs

---
