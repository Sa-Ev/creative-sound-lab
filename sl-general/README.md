# SL-General Server

This is a Node.js Express server for the **Creative Sound Lab** application.

---

## 📖 Table of Contents

1. [Getting Started](#getting-started)
2. [Available Scripts](#available-scripts)
3. [Admin Authentication System (EN)](#admin-authentication-system-en)

---

## 🚀 Getting Started

1. **Install dependencies:**
   ```bash
   pnpm install
   ```

2. **Create a `.env` file** in the root of this directory and add the following environment variable:
   ```
   DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE"
   ```
   Replace the values with your database connection details.

3. **Run the database migrations:**
   ```bash
   pnpm prisma:migrate
   ```

  This will create the necessary tables in your database. The `prisma:migrate` script runs `prisma migrate dev`. This command should be used during development to create and apply migrations.

4. **Generate the Prisma client:**
   ```bash
   pnpm prisma:generate
   ```

5. **Start the development server:**
   ```bash
   pnpm dev
   ```

The server will start on the port specified in your `.env` file, or on port **3000** by default.

---

## 🧰 Available Scripts

| `pnpm dev`            | Starts the server in development mode with hot reloading |
| `pnpm build`          | Compiles TypeScript code to JavaScript                   |
| `pnpm start`          | Starts the server in production mode                     |
| `pnpm prisma:migrate` | Runs database migrations                                 |
| `pnpm prisma:generate`| Generates the Prisma client                              |

---

# 🧩 Admin Authentication System (EN)

A complete admin authentication system for **Creative Sound Lab**.

## 🔐 Features

- ✅ Admin registration (only one admin per system)
- ✅ Login (via email or username)
- ✅ Password recovery (secure temporary password method)
- ✅ Password change
- ✅ Admin deletion
- ✅ JWT tokens with expiration (30 days)
- ✅ Route protection (middleware)
- ✅ Full audit logging
- ✅ Email notifications

---

## 🚀 Quick Start

### 1. Install dependencies
```bash
cd sl-general
pnpm install
```
---

## 🧪 API Testing

### 1. Register admin
```bash
curl -X POST http://localhost:8000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@soundlab.com",
    "fullName": "Admin User",
    "username": "admin",
    "password": "SecurePass123"
  }'
```

**Expected result:**
- Status: `201 Created`
- Returns: `id`, `email`, `fullName`, `username`, `token`

---

### 2. Login
```bash
curl -X POST http://localhost:8000/api/auth/app-data \
  -H "Content-Type: application/json" \
  -d '{
    "login": "admin",
    "password": "SecurePass123"
  }'
```

**Expected result:**
- Status: `200 OK`
- Returns: admin data + JWT token

---

### 3. Password reset
```bash
curl -X POST http://localhost:8000/api/auth/reset-password \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@soundlab.com"
  }'
```

**DEV mode response:**
```json
{
  "message": "A temporary password has been sent to your email.",
  "debug": {
    "tempPassword": "abc123def456",
    "expiresAt": "2025-01-20T12:00:00.000Z"
  }
}
```

---

### 4. Login with temporary password
```bash
curl -X POST http://localhost:8000/api/auth/app-data \
  -H "Content-Type: application/json" \
  -d '{
    "login": "admin",
    "password": "abc123def456"
  }'
```

**Expected result:**
```json
{
  "id": 1,
  "email": "admin@soundlab.com",
  "requirePasswordChange": true,
  "token": "eyJ..."
}
```

---

### 5. Change password
```bash
curl -X PUT http://localhost:8000/api/auth/change-password \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "currentPassword": "SecurePass123",
    "newPassword": "NewSecurePass456",
    "confirmPassword": "NewSecurePass456"
  }'
```

---

## 🔐 Password Recovery Flow

- Temporary password generated upon request
- Email sent first, DB updated only if successful
- One-time use, expires in 1 hour
- DEV mode shows temporary password in JSON response

---

## 🛡️ Artist Route Protection

### Public routes
```bash
curl http://localhost:8000/artists
curl http://localhost:8000/artists/1
```

### Protected routes (require token)
```bash
curl -X POST http://localhost:8000/artists \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"name": "Artist Name"}'
```

---

## 📊 API Endpoints

### Auth (`/api/auth`)

| Method |    Endpoint       | Auth |       Description        |
|--------|-------------------|------|--------------------------|
| GET    | `/admin-exists`   | ❌  | Check if admin exists    |
| POST   | `/register`       | ❌  | Register admin           |
| POST   | `/app-data`       | ❌  | Login                    |
| POST   | `/reset-password` | ❌  | Request password reset   |
| PUT    | `/change-password`| ✅  | Change password          |
| DELETE | `/delete-admin`   | ✅  | Delete admin             |
| GET    | `/test-email`     | ❌  | Test email configuration |

### Artists (`/artists`)

| Method | Endpoint  | Auth |    Description    |
|--------|-----------|------|-------------------|
| GET    | `/`       | ❌   | Get all artists  |
| GET    | `/:id`    | ❌   | Get artist by ID |
| POST   | `/`       | ✅   | Create artist    |
| PUT    | `/:id`    | ✅   | Update artist    |
| DELETE | `/:id`    | ✅   | Delete artist    |

---

## 📝 Audit Logging

All actions logged with timestamp, IP, user agent, and event type.

---

## ⚙️ Production Setup

1. Set `ENV_TYPE=prod`
2. Disable debug output
3. Generate secure JWT secret
4. Configure SMTP email

---

## 🔒 Security

- Passwords hashed (bcrypt)
- JWT with expiration
- One-time temporary passwords
- DoS-protected password recovery
- Authorization middleware
- Input validation
- Audit logging

