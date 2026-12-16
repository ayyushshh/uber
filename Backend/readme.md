# Uber Clone - Backend API Documentation

A robust Node.js, Express, and MongoDB backend for the Uber Clone application. Handles authentication, profile management, and role-based access for both **Users (Riders)** and **Captains (Drivers)** with strict schema validation using Zod and secure JWT-based authentication.

---

## 🛠️ Tech Stack & Dependencies

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ORM
- **Authentication**: JSON Web Tokens (JWT) & `cookie-parser`
- **Security & Hashing**: `bcryptjs`
- **Validation**: Zod schema validation
- **Middleware**: `express-async-handler`, `cors`

---

## ⚙️ Environment Variables

Create a `.env` file in the root of the `Backend` directory with the following variables:

```env
PORT=8000
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/uber
JWT_SECRET=your_super_secret_jwt_key
NODE_ENV=development
```

---

## 🗄️ Database Schemas & Models

### 1. User Model (`User`)
- **`name.firstName`**: `String` (Required, 2-50 chars)
- **`name.lastName`**: `String` (Optional, max 50 chars)
- **`email`**: `String` (Required, Unique, Lowercase)
- **`password`**: `String` (Required, Hashed with bcrypt, hidden by default (`select: false`))
- **`socketId`**: `String` (Optional, default `null`)
- **`timestamps`**: Automatically adds `createdAt` and `updatedAt`

### 2. Captain Model (`Captain`)
- **`name.firstName`**: `String` (Required, 2-50 chars)
- **`name.lastName`**: `String` (Optional, max 50 chars)
- **`email`**: `String` (Required, Unique)
- **`password`**: `String` (Required, Hashed with bcrypt, hidden by default (`select: false`))
- **`socketId`**: `String` (Optional, default `null`)
- **`status`**: `String` (Enum: `['active', 'inactive']`, default `'inactive'`)
- **`vehicle`**:
  - `color`: `String` (Min 3 chars)
  - `plate`: `String` (Min 3 chars)
  - `capacity`: `Number` (Min 1)
  - `vehicleType`: `String` (Enum: `['car', 'bike', 'auto']`)
- **`location`**: `{ ltd: Number, lng: Number }` (Default: `0, 0`)
- **`timestamps`**: Automatically adds `createdAt` and `updatedAt`

---

## 🔐 Authentication Middleware

- **`protectUser`**: Verifies JWT from HTTP-only Cookie (`token`) or `Authorization: Bearer <token>` header. Fetches matching user from database (excluding password). Returns `401 Unauthorized` if invalid or missing.
- **`protectCaptain`**: Verifies JWT from Cookie or `Authorization` header and attaches captain document (`req.captain`) to request object. Returns `401 Unauthorized` if invalid or missing.

---

## 📡 API Endpoints & Routes

Base URL: `/api/v1`

### 👤 User Routes (`/api/v1/user`)

#### 1. User Signup
- **Endpoint**: `POST /api/v1/user/signup`
- **Auth Required**: No
- **Request Body**:
  ```json
  {
    "name": {
      "firstName": "John",
      "lastName": "Doe"
    },
    "email": "john@example.com",
    "password": "Password123!"
  }
  ```
- **Validation Rules**:
  - `firstName`: Min 2 letters, max 50.
  - `password`: Min 8 chars, 1 uppercase, 1 lowercase, 1 number, 1 special character (`@$!%*?&`).
- **Success Response (201 Created)**:
  Sets HTTP-only cookie `token` and returns:
  ```json
  {
    "message": "User created successfully",
    "user": { ... },
    "token": "<JWT_TOKEN>"
  }
  ```

#### 2. User Signin
- **Endpoint**: `POST /api/v1/user/signin`
- **Auth Required**: No
- **Request Body**:
  ```json
  {
    "email": "john@example.com",
    "password": "Password123!"
  }
  ```
- **Success Response (200 OK)**:
  ```json
  {
    "message": "User signed in successfully",
    "user": { ... },
    "token": "<JWT_TOKEN>"
  }
  ```

#### 3. Get User Profile
- **Endpoint**: `GET /api/v1/user/getMe`
- **Auth Required**: Yes (`protectUser`)
- **Headers**: `Authorization: Bearer <token>` or Cookie `token`
- **Success Response (200 OK)**:
  Returns logged-in User document without password field.

#### 4. User Logout
- **Endpoint**: `POST /api/v1/user/logout`
- **Auth Required**: Yes (`protectUser`)
- **Success Response (200 OK)**:
  Clears `token` cookie.

---

### 🚘 Captain Routes (`/api/v1/captain`)

#### 1. Captain Signup
- **Endpoint**: `POST /api/v1/captain/signup`
- **Auth Required**: No
- **Request Body**:
  ```json
  {
    "name": {
      "firstName": "Jane",
      "lastName": "Smith"
    },
    "email": "captain@example.com",
    "password": "Password123!",
    "vehicle": {
      "color": "Black",
      "plate": "NY-1234",
      "capacity": 4,
      "vehicleType": "car"
    }
  }
  ```
- **Success Response (201 Created)**:
  ```json
  {
    "message": "Captain created successfully",
    "captain": { ... },
    "token": "<JWT_TOKEN>"
  }
  ```

#### 2. Captain Signin
- **Endpoint**: `POST /api/v1/captain/signin`
- **Auth Required**: No
- **Request Body**:
  ```json
  {
    "email": "captain@example.com",
    "password": "Password123!"
  }
  ```
- **Success Response (200 OK)**:
  ```json
  {
    "message": "Captain signed in successfully",
    "captain": { ... },
    "token": "<JWT_TOKEN>"
  }
  ```

#### 3. Get Captain Profile
- **Endpoint**: `GET /api/v1/captain/getMe`
- **Auth Required**: Yes (`protectCaptain`)
- **Success Response (200 OK)**:
  Returns logged-in Captain profile.

#### 4. Captain Logout
- **Endpoint**: `POST /api/v1/captain/logout`
- **Auth Required**: Yes (`protectCaptain`)
- **Success Response (200 OK)**:
  Clears `token` cookie.

---

## 🏃 Getting Started

1. Navigate to the backend directory:
   ```bash
   cd Backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start development server:
   ```bash
   npm run dev
   ```