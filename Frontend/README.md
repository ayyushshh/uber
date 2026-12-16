# Uber Clone - Frontend Documentation

A modern, responsive React single-page web application (SPA) built with Vite, React Router DOM, Axios, and Tailwind CSS. Supports dual user roles: **Users (Riders)** and **Captains (Drivers)**, complete with secure authentication wrappers and state management.

---

## 🛠️ Tech Stack & Dependencies

- **Core**: React 18, JavaScript (ES6+)
- **Build Tool**: Vite
- **Routing**: `react-router-dom` (v6)
- **HTTP Client**: Axios
- **Styling**: Tailwind CSS
- **State Management**: React Context API (`UserDataContext`, `CaptainDataContext`)

---

## 📂 Project & File Structure

```text
Frontend/
├── public/
├── src/
│   ├── assets/             # Static images and brand logos
│   ├── context/            # React Context providers for global state
│   │   ├── UserContext.jsx
│   │   └── CaptainContext.jsx
│   ├── pages/              # Application views & protected wrappers
│   │   ├── Home.jsx
│   │   ├── PrivacyPolicy.jsx
│   │   ├── UserSignUp.jsx
│   │   ├── UserSignIn.jsx
│   │   ├── Dashboard.jsx
│   │   ├── UserLogout.jsx
│   │   ├── UserProtectedWrapper.jsx
│   │   ├── CaptainSignUp.jsx
│   │   ├── CaptainSignIn.jsx
│   │   ├── CaptainDashboard.jsx
│   │   ├── CaptainLogout.jsx
│   │   └── CaptainProtectedWrapper.jsx
│   ├── App.jsx             # Main Application routes setup
│   ├── main.jsx            # React root mount & Context Wrappers
│   └── index.css           # Global Tailwind CSS imports & styles
├── index.html
├── vite.config.js
└── package.json
```

---

## ⚙️ Environment Variables Setup

Create a `.env` file in the root of the `Frontend` directory:

```env
VITE_BASE_URL_USER=http://localhost:8000/api/v1/user
VITE_BASE_URL_CAPTAIN=http://localhost:8000/api/v1/captain
```

---

## 📑 Application Pages & Routes Overview

| Route | Component | Guard / Protection | Description |
|---|---|---|---|
| `/` | `Home.jsx` | Public | Landing page with choices to register or sign in as User or Captain. |
| `/privacy` | `PrivacyPolicy.jsx` | Public | Privacy & data collection guidelines for Users and Captains. |
| `/user/signup` | `UserSignUp.jsx` | Public | User registration form (First Name, Last Name, Email, Password). Shows validation feedback. |
| `/user/signin` | `UserSignIn.jsx` | Public | User authentication form. Saves JWT token to `localStorage`. |
| `/dashboard` | `Dashboard.jsx` | Protected (`UserProtectedWrapper`) | Main user home/dashboard after authentication. |
| `/user/logout` | `UserLogout.jsx` | Protected (`UserProtectedWrapper`) | Invalidates session on backend, removes token, and redirects to sign in. |
| `/captain/signup` | `CaptainSignUp.jsx` | Public | Captain registration form including vehicle color, plate number, capacity, and type (`car`, `bike`, `auto`). |
| `/captain/signin` | `CaptainSignIn.jsx` | Public | Captain authentication form. Saves JWT token to `localStorage`. |
| `/captain/home` | `CaptainDashboard.jsx` | Protected (`CaptainProtectedWrapper`) | Main driver/captain home dashboard. |
| `/captain/logout` | `CaptainLogout.jsx` | Protected (`CaptainProtectedWrapper`) | Logout flow for Captain account. |

---

## 🛡️ Protected Route Wrappers (Auth Guards)

### 1. `UserProtectedWrapper.jsx`
- Intercepts requests to protected user routes (`/dashboard`, `/user/logout`).
- Checks for JWT `token` in `localStorage`.
- Validates token against backend endpoint (`GET /api/v1/user/getMe`).
- If token is missing or invalid (401 response), redirects user to `/user/signin`.

### 2. `CaptainProtectedWrapper.jsx`
- Intercepts requests to protected captain routes (`/captain/home`, `/captain/logout`).
- Validates token against backend endpoint (`GET /api/v1/captain/getMe`).
- Populates `CaptainDataContext` upon successful validation.
- Redirects unauthenticated traffic to `/captain/signin`.

---

## 🔄 Global State Management (Context API)

- **`UserContext.jsx`**: Provides `userData` state (`{ email, name: { firstName, lastName } }`) and `setUserData` across user pages.
- **`CaptainContext.jsx`**: Provides `captainData` state (`{ email, name, vehicle: { color, plate, capacity, vehicleType } }`) across captain pages.

---

## 🚀 Running Locally

1. Navigate to the frontend directory:
   ```bash
   cd Frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run Vite development server:
   ```bash
   npm run dev
   ```
4. Open your browser at `http://localhost:5173`.
