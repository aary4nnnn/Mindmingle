# Mindmingle Frontend

Mindmingle is a mental wellness web application built with **React 18**, **Vite**, **Material UI v5**, **React Router v6**, and **Axios**. It provides evidence-based mindfulness exercises, daily emotional mood tracking with interactive charts, anonymous peer support connection, and custom wellness reminder scheduling.

## Tech Stack
- **Framework:** React 18 + Vite
- **Routing:** React Router v6 (`react-router-dom`)
- **UI Library:** Material UI v5 (`@mui/material`, `@mui/icons-material`, `@emotion/react`, `@emotion/styled`)
- **Data Visualization:** Recharts
- **HTTP Client:** Axios (configured with auth token interceptors)
- **Testing:** Vitest + React Testing Library + `@testing-library/jest-dom`

---

## Getting Started

### 1. Prerequisites
- Node.js (v18 or higher recommended)
- npm or yarn

### 2. Installation
From the `frontend` directory:
```bash
npm install
```

### 3. Environment Variables
Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

Configuration in `.env`:
```env
VITE_API_BASE_URL=http://localhost:3000/api/v1
```

### 4. Running the Development Server
```bash
npm run dev
```
The application will start on `http://localhost:5173`.

### 5. Running Tests
```bash
npm test
```

### 6. Production Build
```bash
npm run build
```

---

## Application Structure

```
frontend/
├── index.html                 # HTML entry point with Roboto font
├── vite.config.js             # Vite + Vitest configuration
├── package.json               # Dependencies and scripts
├── .env                       # Environment configuration
├── .env.example
├── src/
│   ├── api/
│   │   ├── axiosClient.js     # Axios instance with auth request/response interceptors
│   │   ├── auth.js            # POST /auth/signup, POST /auth/login
│   │   ├── exercises.js       # GET /mindfulness-exercises
│   │   ├── mood.js            # POST /mood-tracking, GET /mood-history
│   │   ├── peerSupport.js     # POST /peer-support/connect
│   │   └── reminders.js       # POST /reminders, GET /reminders
│   ├── context/
│   │   └── AuthContext.jsx    # Authentication state, login/logout, JWT persistence
│   ├── components/
│   │   ├── Navbar.jsx         # Responsive navigation bar with mobile drawer
│   │   ├── ProtectedRoute.jsx # Route guard redirecting to /login
│   │   ├── LoadingSpinner.jsx # Accessible status loader
│   │   ├── AlertMessage.jsx   # Inline notification banner supporting error lists
│   │   ├── ExerciseCard.jsx   # Collapsible mindfulness practice card
│   │   ├── MoodSelector.jsx   # 8-mood interactive emoji selector + notes
│   │   ├── ReminderForm.jsx   # Exercise, frequency, and time scheduler
│   │   └── PeerSupportForm.jsx# Anonymized peer connection form & safety alert
│   ├── pages/
│   │   ├── LandingPage.jsx    # Hero, value propositions, and feature highlights
│   │   ├── SignUpPage.jsx     # Registration with client & server validation
│   │   ├── LoginPage.jsx      # Login authentication
│   │   ├── DashboardPage.jsx  # Welcome stats, quick actions, quotes, recent moods
│   │   ├── ExercisesPage.jsx  # Responsive 3-col grid of mindfulness routines
│   │   ├── MoodPage.jsx       # Mood check-in & Recharts chronological graph
│   │   ├── PeerSupportPage.jsx# Anonymous matching and crisis helpline directory
│   │   └── RemindersPage.jsx  # Schedule management and saved reminders
│   ├── styles/
│   │   └── styles.css         # CSS variables, accessibility focus, responsive styling
│   ├── tests/
│   │   ├── setup.js           # Vitest setup & mocks
│   │   ├── SignUpPage.test.jsx
│   │   ├── LoginPage.test.jsx
│   │   └── ProtectedRoute.test.jsx
│   ├── theme.js               # Material UI custom theme (Teal & Lavender palette)
│   ├── App.jsx                # Route declarations & global layout
│   └── main.jsx               # Entry point with ThemeProvider & AuthProvider
```

---

## Design System & Wellness Palette
- **Primary:** Teal `#4DB6AC` (calm, wellness-focused)
- **Secondary:** Lavender `#CE93D8`
- **Background:** `#F0F4F8` (very light blue-grey)
- **Card Background:** `#FFFFFF`
- **Text Primary:** `#212121`
- **Text Secondary:** `#757575`
- **Error:** `#EF5350`
- **Success:** `#66BB6A`
- **Border Radius:** 12px for cards, 8px for buttons and inputs
- **Touch Targets:** Minimum 44px for accessible mobile interaction
- **Zero Horizontal Overflow:** Enforced across all viewports
