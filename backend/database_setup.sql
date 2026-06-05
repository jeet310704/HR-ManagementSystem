-- Database setup for HR Management System

-- Users table
CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  username TEXT,
  email TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL,
  role TEXT DEFAULT 'employee',
  created_at TIMESTAMP DEFAULT NOW()
);

-- Employees table
CREATE TABLE IF NOT EXISTS employees (
  employeeid SERIAL PRIMARY KEY,
  userid INTEGER REFERENCES users(id) ON DELETE CASCADE,
  name TEXT,
  email TEXT,
  department TEXT,
  job_title TEXT,
  employment_type TEXT,
  salary NUMERIC,
  gender TEXT,
  start_date DATE DEFAULT CURRENT_DATE
);

-- Attendance
CREATE TABLE IF NOT EXISTS attendance (
  id SERIAL PRIMARY KEY,
  userid INTEGER REFERENCES users(id) ON DELETE CASCADE,
  date DATE,
  checkin TIMESTAMP,
  checkout TIMESTAMP,
  status TEXT,
  workhours INTEGER
);

-- Leave balances
CREATE TABLE IF NOT EXISTS leave_balances (
  id SERIAL PRIMARY KEY,
  employeeid INTEGER REFERENCES employees(employeeid) ON DELETE CASCADE UNIQUE,
  sick_leave_total INTEGER DEFAULT 10,
  sick_leave_used INTEGER DEFAULT 0,
  annual_leave_total INTEGER DEFAULT 14,
  annual_leave_used INTEGER DEFAULT 0,
  casual_leave_total INTEGER DEFAULT 7,
  casual_leave_used INTEGER DEFAULT 0,
  parental_leave_total INTEGER DEFAULT 0,
  parental_leave_used INTEGER DEFAULT 0,
  last_updated TIMESTAMP DEFAULT NOW()
);

-- Leave requests
CREATE TABLE IF NOT EXISTS leave_requests (
  id SERIAL PRIMARY KEY,
  employeeid INTEGER REFERENCES employees(employeeid) ON DELETE CASCADE,
  leavetype TEXT,
  startdate DATE,
  enddate DATE,
  reason TEXT,
  status TEXT DEFAULT 'pending',
  hrremarks TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Performance reviews
CREATE TABLE IF NOT EXISTS performance_reviews (
  id SERIAL PRIMARY KEY,
  employeeid INTEGER REFERENCES employees(employeeid) ON DELETE CASCADE,
  period TEXT,
  reviewer TEXT,
  rating NUMERIC,
  feedback TEXT,
  status TEXT,
  reviewed_at TIMESTAMP,
  goals_set TEXT[] DEFAULT '{}',
  goals_achieved TEXT[] DEFAULT '{}',
  areas_to_improve TEXT[] DEFAULT '{}',
  created_at TIMESTAMP DEFAULT NOW()
);

-- Payroll
CREATE TABLE IF NOT EXISTS payroll (
  id SERIAL PRIMARY KEY,
  employeeid INTEGER REFERENCES employees(employeeid) ON DELETE CASCADE,
  bonus NUMERIC DEFAULT 0,
  deductions NUMERIC DEFAULT 0,
  amount NUMERIC DEFAULT 0,
  status TEXT,
  month DATE,
  UNIQUE(employeeid, month)
);

-- Announcements
CREATE TABLE IF NOT EXISTS announcements (
  id SERIAL PRIMARY KEY,
  title TEXT,
  description TEXT,
  type TEXT,
  posted_at TIMESTAMP DEFAULT NOW()
);

-- Notifications
CREATE TABLE IF NOT EXISTS notifications (
  id SERIAL PRIMARY KEY,
  user_id TEXT,
  title TEXT,
  type TEXT,
  description TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  read_by JSONB DEFAULT '[]'::jsonb
);

-- Password resets
CREATE TABLE IF NOT EXISTS password_resets (
  id SERIAL PRIMARY KEY,
  email TEXT,
  reset_code TEXT,
  expiration_time BIGINT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Jobs and recruitment
CREATE TABLE IF NOT EXISTS jobs (
  id SERIAL PRIMARY KEY,
  title TEXT,
  description TEXT,
  location TEXT,
  skills_required TEXT,
  experience_required TEXT,
  openings INTEGER,
  job_type TEXT,
  deadline DATE,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS candidates (
  id SERIAL PRIMARY KEY,
  name TEXT,
  email TEXT UNIQUE,
  phone TEXT
);

CREATE TABLE IF NOT EXISTS job_applications (
  id SERIAL PRIMARY KEY,
  job_id INTEGER REFERENCES jobs(id) ON DELETE CASCADE,
  candidate_id INTEGER REFERENCES candidates(id) ON DELETE CASCADE,
  resume_text TEXT,
  match_score_percentage INTEGER,
  status TEXT DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT NOW()
);

-- Simple session table for connect-pg-simple (if not using builtin creation)
CREATE TABLE IF NOT EXISTS user_sessions (
  sid VARCHAR NOT NULL PRIMARY KEY,
  sess JSON NOT NULL,
  expire TIMESTAMP(6) NOT NULL
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_notifications_user_id ON notifications(user_id);
CREATE INDEX IF NOT EXISTS idx_attendance_userid_date ON attendance(userid, date);

-- End of setup
COMMIT;
