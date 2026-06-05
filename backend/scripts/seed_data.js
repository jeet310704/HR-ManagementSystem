import bcrypt from "bcrypt";
import pool from "../src/db.js";

const users = [
  { username: "Admin", email: "admin@example.com", password: "Admin@123", role: "admin" },
  { username: "HR Manager", email: "hr@example.com", password: "HrUser@123", role: "hr" },
  { username: "Employee", email: "employee@example.com", password: "EmpUser@123", role: "employee" },
];

const employees = [
  {
    email: "hr@example.com",
    name: "Harper Reed",
    department: "Human Resources",
    job_title: "HR Manager",
    employment_type: "Full-time",
    salary: 85000,
    gender: "Female",
    start_date: "2024-01-10",
  },
  {
    email: "employee@example.com",
    name: "Jordan Lee",
    department: "Engineering",
    job_title: "Software Engineer",
    employment_type: "Full-time",
    salary: 72000,
    gender: "Male",
    start_date: "2024-03-04",
  },
];

const attendanceRecords = [
  { email: "employee@example.com", date: "2026-05-28", checkin: "2026-05-28 08:55:00", checkout: "2026-05-28 17:00:00", status: "Present", workhours: 8 },
  { email: "employee@example.com", date: "2026-05-27", checkin: "2026-05-27 09:05:00", checkout: "2026-05-27 17:00:00", status: "Present", workhours: 8 },
];

const leaveRequests = [
  { email: "employee@example.com", leavetype: "Annual Leave", startdate: "2026-06-10", enddate: "2026-06-12", reason: "Family event" },
];

const payrolls = [
  { email: "employee@example.com", bonus: 2500, deductions: 120, amount: 72900, status: "pending", month: "2026-05-01" },
];

const performanceReviews = [
  { email: "employee@example.com", period: "Q1 2026", reviewer: "Harper Reed", rating: 4.3, feedback: "Strong delivery and collaboration.", status: "completed", reviewed_at: "2026-05-20", goals_set: ["Improve automation coverage", "Mentor junior teammates"], goals_achieved: ["Improved automation coverage"], areas_to_improve: ["Meeting preparation"] },
];

const jobs = [
  {
    title: "Senior Software Engineer",
    description: "Build stable HR platform features and help improve the portal.",
    location: "Remote",
    skills_required: "React, Node.js, SQL",
    experience_required: "3+ years",
    openings: 2,
    job_type: "Full-time",
    deadline: "2026-06-30",
  },
  {
    title: "HR Coordinator",
    description: "Support recruitment, employee engagement, and onboarding workflows.",
    location: "New York, NY",
    skills_required: "HR systems, communication, teamwork",
    experience_required: "2+ years",
    openings: 1,
    job_type: "Full-time",
    deadline: "2026-06-05",
  },
];

const candidates = [
  { name: "Avery Martinez", email: "avery@example.com", phone: "555-0147" },
  { name: "Taylor Brooks", email: "taylor@example.com", phone: "555-0194" },
];

const notifications = [
  { user_id: "hr", title: "Welcome to HR Management System", type: "system", description: "Use demo credentials to explore the employee, HR, and admin workflows." },
  { user_id: "employee", title: "Attendance reminder", type: "attendance", description: "Remember to check in on time and view your attendance summary." },
];

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const seed = async () => {
  try {
    await pool.query("BEGIN");

    const hashedUsers = await Promise.all(
      users.map(async (user) => ({
        ...user,
        password: await bcrypt.hash(user.password, 10),
      }))
    );

    for (const user of hashedUsers) {
      await pool.query(
        `INSERT INTO users (username, email, password, role)
         VALUES ($1, $2, $3, $4)
         ON CONFLICT (email)
         DO UPDATE SET username = EXCLUDED.username, password = EXCLUDED.password, role = EXCLUDED.role`,
        [user.username, user.email, user.password, user.role]
      );
    }

    for (const employee of employees) {
      const userResult = await pool.query("SELECT id FROM users WHERE email = $1", [employee.email]);
      if (userResult.rowCount === 0) continue;
      const userId = userResult.rows[0].id;

      await pool.query(
        `INSERT INTO employees (userid, name, email, department, job_title, employment_type, salary, gender, start_date)
         SELECT $1, $2, $3, $4, $5, $6, $7, $8, $9
         WHERE NOT EXISTS (SELECT 1 FROM employees WHERE userid = $1)`,
        [userId, employee.name, employee.email, employee.department, employee.job_title, employee.employment_type, employee.salary, employee.gender, employee.start_date]
      );
    }

    for (const record of attendanceRecords) {
      const userResult = await pool.query("SELECT id FROM users WHERE email = $1", [record.email]);
      if (userResult.rowCount === 0) continue;
      const userId = userResult.rows[0].id;
      await pool.query(
        `INSERT INTO attendance (userid, date, checkin, checkout, status, workhours)
         SELECT $1, $2, $3, $4, $5, $6
         WHERE NOT EXISTS (SELECT 1 FROM attendance WHERE userid = $1 AND date = $2)`,
        [userId, record.date, record.checkin, record.checkout, record.status, record.workhours]
      );
    }

    for (const leave of leaveRequests) {
      const employeeResult = await pool.query(
        `SELECT e.employeeid FROM employees e JOIN users u ON e.userid = u.id WHERE u.email = $1 LIMIT 1`,
        [leave.email]
      );
      if (employeeResult.rowCount === 0) continue;
      const employeeId = employeeResult.rows[0].employeeid;
      await pool.query(
        `INSERT INTO leave_requests (employeeid, leavetype, startdate, enddate, reason, status)
         SELECT $1, $2, $3, $4, $5, $6
         WHERE NOT EXISTS (SELECT 1 FROM leave_requests WHERE employeeid = $1 AND startdate = $3 AND leavetype = $2)`,
        [employeeId, leave.leavetype, leave.startdate, leave.enddate, leave.reason, "pending"]
      );
    }

    for (const payroll of payrolls) {
      const employeeResult = await pool.query(
        `SELECT e.employeeid FROM employees e JOIN users u ON e.userid = u.id WHERE u.email = $1 LIMIT 1`,
        [payroll.email]
      );
      if (employeeResult.rowCount === 0) continue;
      const employeeId = employeeResult.rows[0].employeeid;
      await pool.query(
        `INSERT INTO payroll (employeeid, bonus, deductions, amount, status, month)
         SELECT $1, $2, $3, $4, $5, $6
         WHERE NOT EXISTS (SELECT 1 FROM payroll WHERE employeeid = $1 AND month = $6)`,
        [employeeId, payroll.bonus, payroll.deductions, payroll.amount, payroll.status, payroll.month]
      );
    }

    for (const review of performanceReviews) {
      const employeeResult = await pool.query(
        `SELECT e.employeeid FROM employees e JOIN users u ON e.userid = u.id WHERE u.email = $1 LIMIT 1`,
        [review.email]
      );
      if (employeeResult.rowCount === 0) continue;
      const employeeId = employeeResult.rows[0].employeeid;
      await pool.query(
        `INSERT INTO performance_reviews (employeeid, period, reviewer, rating, feedback, status, reviewed_at, goals_set, goals_achieved, areas_to_improve)
         SELECT $1, $2, $3, $4, $5, $6, $7, $8, $9, $10
         WHERE NOT EXISTS (SELECT 1 FROM performance_reviews WHERE employeeid = $1 AND period = $2 AND reviewer = $3)`,
        [employeeId, review.period, review.reviewer, review.rating, review.feedback, review.status, review.reviewed_at, review.goals_set, review.goals_achieved, review.areas_to_improve]
      );
    }

    const candidateIds = {};
    for (const candidate of candidates) {
      await pool.query(
        `INSERT INTO candidates (name, email, phone)
         VALUES ($1, $2, $3)
         ON CONFLICT (email) DO UPDATE SET name = EXCLUDED.name, phone = EXCLUDED.phone`,
        [candidate.name, candidate.email, candidate.phone]
      );
      const candidateRes = await pool.query("SELECT id FROM candidates WHERE email = $1", [candidate.email]);
      candidateIds[candidate.email] = candidateRes.rows[0].id;
    }

    for (const job of jobs) {
      const jobRes = await pool.query(
        `INSERT INTO jobs (title, description, location, skills_required, experience_required, openings, job_type, deadline)
         SELECT $1, $2, $3, $4, $5, $6, $7, $8
         WHERE NOT EXISTS (SELECT 1 FROM jobs WHERE title = $1 AND deadline = $8)
         RETURNING id`,
        [job.title, job.description, job.location, job.skills_required, job.experience_required, job.openings, job.job_type, job.deadline]
      );
      if (jobRes.rowCount === 0) {
        const existingJob = await pool.query("SELECT id FROM jobs WHERE title = $1 AND deadline = $2", [job.title, job.deadline]);
        job.id = existingJob.rows[0].id;
      } else {
        job.id = jobRes.rows[0].id;
      }
    }

    const candidateEmail = "avery@example.com";
    if (jobs.length > 0 && candidateIds[candidateEmail]) {
      const candidateId = candidateIds[candidateEmail];
      const jobId = jobs[0].id;
      await pool.query(
        `INSERT INTO job_applications (job_id, candidate_id, resume_text, match_score_percentage)
         SELECT $1, $2, $3, $4
         WHERE NOT EXISTS (SELECT 1 FROM job_applications WHERE job_id = $1 AND candidate_id = $2)`,
        [jobId, candidateId, "Experienced candidate with strong HR and engineering support background.", 88]
      );
    }

    for (const notification of notifications) {
      await pool.query(
        `INSERT INTO notifications (user_id, title, type, description)
         SELECT $1, $2, $3, $4
         WHERE NOT EXISTS (SELECT 1 FROM notifications WHERE user_id = $1 AND title = $2)`,
        [notification.user_id, notification.title, notification.type, notification.description]
      );
    }

    await pool.query("COMMIT");
    console.log("Seed data inserted successfully.");
    await sleep(300);
    process.exit(0);
  } catch (error) {
    console.error("Error seeding demo data:", error);
    await pool.query("ROLLBACK");
    process.exit(1);
  }
};

seed();
