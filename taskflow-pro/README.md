# TaskFlow Pro – Smart Task Management System

A complete MERN stack task management application with a dashboard, calendar view, Kanban board, email reminders, reports, and dark mode.

## Tech Stack

**Frontend:** React (Vite), Tailwind CSS, React Router, Axios, Chart.js, React Beautiful DnD, React Calendar, React Toastify

**Backend:** Node.js, Express.js

**Database:** MongoDB with Mongoose

**Auth:** JWT + bcrypt

**Other:** Nodemailer (email reminders), node-cron (scheduled jobs), Multer (profile image uploads)

---

## Project Structure

```
taskflow-pro/
├── backend/
│   ├── config/          # Database connection
│   ├── controllers/     # Route handlers (auth, tasks, categories, users, reports)
│   ├── middleware/       # Auth guard, error handling
│   ├── models/           # Mongoose schemas (User, Task, Category)
│   ├── routes/            # Express routers
│   ├── services/          # Email sending + reminder cron job
│   ├── utils/             # JWT helper, demo data seeder
│   ├── uploads/            # Uploaded profile images (created automatically)
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── components/    # layout, tasks, dashboard, kanban, calendar, common
│   │   ├── pages/          # Landing, Auth, Dashboard, TaskList, Calendar, Kanban, Reports, Profile, Settings
│   │   ├── context/         # AuthContext, ThemeContext
│   │   ├── hooks/            # useAuth, useTheme, useNotifications
│   │   ├── services/          # Axios API calls
│   │   ├── utils/              # Constants, date helpers
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.js
│
└── README.md
```

---

## Prerequisites

- Node.js 18+
- npm 9+
- MongoDB running locally (`mongodb://127.0.0.1:27017`) or a MongoDB Atlas connection string
- (Optional) A Gmail account with an [App Password](https://support.google.com/accounts/answer/185833) if you want email reminders and password reset emails to actually send

---

## Installation & Setup

### 1. Clone / extract the project

Extract the ZIP and open the `taskflow-pro` folder in VS Code.

### 2. Backend setup

```bash
cd backend
npm install
cp .env.example .env
```

Edit `backend/.env` and fill in your values:

```
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173
MONGO_URI=mongodb://127.0.0.1:27017/taskflowpro
JWT_SECRET=replace_this_with_a_long_random_secret
JWT_EXPIRES_IN=7d
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
EMAIL_FROM="TaskFlow Pro <no-reply@taskflowpro.com>"
```

> The app still runs fine without email credentials — email sending is skipped gracefully and logged as a warning instead of crashing the server.

Start the backend:

```bash
npm run dev
```

The API will run at `http://localhost:5000`. Visit `http://localhost:5000/api/health` to confirm it's running.

**Optional:** seed a demo account with sample tasks:

```bash
npm run seed
```

This creates `demo@taskflowpro.com` / `demo1234` with a few sample tasks.

### 3. Frontend setup

Open a second terminal:

```bash
cd frontend
npm install
cp .env.example .env
```

`frontend/.env`:

```
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Visit `http://localhost:5173`.

---

## Features

- **Authentication:** Register, login, logout, forgot/reset password, JWT auth, protected routes
- **Dashboard:** Total/pending/completed/overdue/today's tasks, weekly progress, productivity score, completion %, charts
- **Task Management:** Create, edit, delete, search, filter, sort, and view task details
- **Categories:** Six default categories seeded per user, plus custom categories
- **Status & Priority:** To Do / In Progress / Completed with progress tracking; High / Medium / Low priority with color coding
- **Search & Filters:** By title/description/category, filter by priority/status/category/due date, sort by due date/priority/recently added
- **Calendar View:** Monthly calendar; click a date to see that day's tasks
- **Kanban Board:** Drag-and-drop between To Do / In Progress / Completed columns (updates status automatically)
- **Email Reminders:** Daily cron job emails users about tasks due the next day
- **Browser Notifications:** Alerts for overdue tasks on dashboard load (with permission)
- **Dark Mode:** Toggle with persisted preference
- **Profile:** Name, email, profile picture upload, joined date, task totals, productivity score
- **Reports:** Weekly/monthly completion %, category-wise and priority-wise statistics with charts

---

## REST API Overview

**Auth** (`/api/auth`)
- `POST /register`, `POST /login`, `GET /me`, `POST /forgot-password`, `POST /reset-password/:token`

**Tasks** (`/api/tasks`, all protected)
- `GET /`, `POST /`, `GET /:id`, `PUT /:id`, `DELETE /:id`, `GET /stats/dashboard`
- `GET /` supports query params: `search`, `status`, `priority`, `category`, `dueDate`, `sortBy`, `page`, `limit`

**Categories** (`/api/categories`, protected)
- `GET /`, `POST /`, `DELETE /:id`

**Users** (`/api/users`, protected)
- `GET /profile`, `PUT /profile` (name, theme, profile image), `PUT /password`

**Reports** (`/api/reports`, protected)
- `GET /?period=weekly|monthly`

---

## Notes

- The frontend dev server proxies `/api` and `/uploads` requests to `http://localhost:5000`, so no CORS configuration is needed in development beyond what's already set up.
- JWTs are stored in `localStorage` on the client for simplicity; for production use, consider httpOnly cookies.
- The reminder cron job runs daily at 08:00 server time and only fires once per task (`reminderSent` flag).
