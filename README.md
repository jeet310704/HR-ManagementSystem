# HR Management System

A polished full-stack HR management demo built to showcase recruiter-ready HR operations, analytics, and AI insights.

## Project Overview

This system includes role-based dashboards for Admin, HR, and Employee users. It demonstrates a complete HR workflow with attendance tracking, leave management, payroll, recruitment, performance reviews, real-time notifications, and intelligent insight panels.

## Tech Stack

- Frontend: React 19, Vite, Tailwind CSS, Radix UI primitives
- Backend: Node.js, Express, PostgreSQL
- Real-time: Socket.IO
- Charts: Recharts
- Authentication: session-based login and role protection

## Features

- Role-based Admin / HR / Employee dashboards
- Login, registration, password reset, and session-based auth
- Employee attendance check-in/check-out
- Leave request submission and HR approval workflow
- Payroll generation and employee payroll history
- Job posting, candidate tracking, and application scoring
- Performance review creation and review summaries
- Analytics dashboards and AI-style employee insights
- Real-time notifications with unread counts
- Polished landing page and demo-ready UI components

## AI Features

- Rule-based employee insights for attendance risk, leave pressure, performance alerts, payroll signals, and hiring bottlenecks
- Smart dashboard summary cards for HR decision-making
- Designed for demo and resume presentations with AI story-driven insights

## Screenshots

### Landing & Auth
![Landing](screenshots/landing.png)
![Login](screenshots/login.png)
![Register](screenshots/register.png)

### HR Dashboard
![HR Home](screenshots/hr_home.png)
![Manage Employees](screenshots/hr_employees.png)
![Attendance](screenshots/hr_attendance.png)
![Leave Management](screenshots/hr_leave.png)
![Payroll](screenshots/hr_payroll.png)
![Performance](screenshots/hr_performance.png)
![Recruitment](screenshots/hr_recruitment.png)
![Analytics](screenshots/hr_analytics.png)
![AI Insights](screenshots/hr_ai_insights.png)
![Announcements](screenshots/hr_announcements.png)

### Employee Portal
![Employee Home](screenshots/emp_home.png)
![My Attendance](screenshots/emp_attendance.png)
![Leave Requests](screenshots/emp_leave.png)
![Payroll](screenshots/emp_payroll.png)
![Performance Review](screenshots/emp_performance.png)
![Profile](screenshots/emp_profile.png)
![Announcements](screenshots/emp_announcements.png)

### Job Portal
![Jobs](screenshots/jobs.png)

## Setup Instructions

1. Clone the repository.
2. Install backend dependencies:
   ```bash
   cd backend
   npm install
   ```
3. Install frontend dependencies:
   ```bash
   cd ../frontend
   npm install
   ```
4. Create your database and run schema setup using `backend/database_setup.sql`.
5. Create a `.env` file in `backend` with the following values:
   ```env
   DB_USER=postgres
   DB_PASS=your_password
   DB_NAME=hr_management
   DB_HOST=localhost
   DB_PORT=5432
   SESSION_KEY=your_session_secret
   SERVER_PORT=3000
   FRONTEND_URL=http://localhost:5173
   ```
6. Seed demo data:
   ```bash
   cd backend
   npm run seed
   ```
7. Start the backend and frontend:
   ```bash
   npm run dev
   ```
   ```bash
   cd ../frontend
   npm run dev
   ```
8. Open the app at `http://localhost:5173`.

## Demo Credentials

- Admin Demo: `admin@example.com` / `Admin@123`
- HR Demo: `hr@example.com` / `HrUser@123`
- Employee Demo: `employee@example.com` / `EmpUser@123`

## Future Improvements

- Add a notification center page with timeline filters
- Add resume uploads and interview scheduling
- Add mobile-first responsiveness and theming
- Add richer AI insights with NLP and predictive scoring
- Add automated testing and deployment scripts
