import express from "express";
import pool from "./../db.js";

import { authMiddleware } from "./../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", authMiddleware, async (req, res) => {
  // Only allow hr or admin roles
  const role = req.session.data?.role;
  if (role !== "hr" && role !== "admin") {
    return res.status(403).json({ message: "Forbidden" });
  }

  try {
    const client = await pool.connect();
    try {
      // Total employees
      const totalEmployeesRes = await client.query(`SELECT COUNT(*) FROM employees`);
      const totalEmployees = parseInt(totalEmployeesRes.rows[0].count, 10);

      // Attendance today
      const attendanceTodayRes = await client.query(
        `SELECT COUNT(DISTINCT userid)::int AS checked_in FROM attendance WHERE date = CURRENT_DATE AND checkin IS NOT NULL`
      );
      const attendanceToday = parseInt(attendanceTodayRes.rows[0].checked_in || 0, 10);

      // Leave summary
      const leaveSummaryRes = await client.query(
        `SELECT status, COUNT(*) FROM leave_requests GROUP BY status`
      );
      const leaveSummary = Object.fromEntries(leaveSummaryRes.rows.map((r) => [r.status || "unknown", parseInt(r.count, 10)]));

      // Payroll summary: total paid last month and pending count
      const payrollTotalLastMonthRes = await client.query(
        `SELECT COALESCE(SUM(amount),0)::numeric AS total_paid FROM payroll WHERE status = 'paid' AND TO_CHAR(month,'YYYY-MM') = TO_CHAR(NOW() - INTERVAL '1 month','YYYY-MM')`
      );
      const payrollTotalLastMonth = parseFloat(payrollTotalLastMonthRes.rows[0].total_paid || 0);

      const payrollPendingRes = await client.query(`SELECT COUNT(*) FROM payroll WHERE status = 'pending'`);
      const payrollPending = parseInt(payrollPendingRes.rows[0].count || 0, 10);

      // Performance summary
      const perfAvgRes = await client.query(`SELECT AVG(rating)::numeric(5,2) AS avg_rating FROM performance_reviews WHERE rating IS NOT NULL`);
      const avgRating = parseFloat(perfAvgRes.rows[0].avg_rating) || 0;

      const perfPendingRes = await client.query(`SELECT COUNT(*) FROM performance_reviews WHERE status ILIKE 'pending'`);
      const perfPending = parseInt(perfPendingRes.rows[0].count || 0, 10);

      // Recruitment summary
      const jobsRes = await client.query(`SELECT COUNT(*) FROM jobs`);
      const candidatesRes = await client.query(`SELECT COUNT(*) FROM candidates`);
      const applicationsRes = await client.query(`SELECT COUNT(*) FROM job_applications`);

      const recruitment = {
        jobs: parseInt(jobsRes.rows[0].count || 0, 10),
        candidates: parseInt(candidatesRes.rows[0].count || 0, 10),
        applications: parseInt(applicationsRes.rows[0].count || 0, 10),
      };

      // Payroll trend (last 6 months)
      const payrollTrendRes = await client.query(
        `SELECT TO_CHAR(month, 'YYYY-MM') AS month, COALESCE(SUM(amount),0)::numeric AS total
         FROM payroll
         WHERE month >= (DATE_TRUNC('month', NOW()) - INTERVAL '5 months')
         GROUP BY TO_CHAR(month,'YYYY-MM')
         ORDER BY TO_CHAR(month,'YYYY-MM') ASC`
      );
      const payrollTrend = payrollTrendRes.rows.map((r) => ({ month: r.month, total: parseFloat(r.total) }));

      // Employees with low attendance in last 30 days (rule-based)
      const lowAttendanceRes = await client.query(
        `SELECT e.employeeid, e.name, 
         SUM(CASE WHEN a.status = 'Present' THEN 1 ELSE 0 END) AS present_count,
         COUNT(a.*) AS total_days
         FROM employees e
         LEFT JOIN attendance a ON e.userid = a.userid AND a.date >= CURRENT_DATE - INTERVAL '30 days'
         GROUP BY e.employeeid, e.name
         HAVING COUNT(a.*) > 0 AND (SUM(CASE WHEN a.status = 'Present' THEN 1 ELSE 0 END)::float / COUNT(a.*)) < 0.5
         ORDER BY (SUM(CASE WHEN a.status = 'Present' THEN 1 ELSE 0 END)::float / COUNT(a.*)) ASC
         LIMIT 10;
        `
      );
      const lowAttendance = lowAttendanceRes.rows.map((r) => ({ employeeid: r.employeeid, name: r.name, present: parseInt(r.present_count, 10), days: parseInt(r.total_days, 10) }));

      // Pending leave overload (employees with >3 pending requests)
      const leaveOverloadRes = await client.query(
        `SELECT e.employeeid, e.name, COUNT(*) as pending FROM leave_requests lr JOIN employees e ON lr.employeeid = e.employeeid WHERE lr.status = 'pending' GROUP BY e.employeeid, e.name HAVING COUNT(*) > 3 ORDER BY pending DESC LIMIT 10`
      );
      const leaveOverload = leaveOverloadRes.rows.map((r) => ({ employeeid: r.employeeid, name: r.name, pending: parseInt(r.pending, 10) }));

      // Build insights (rule-based)
      const insights = [];
      if (totalEmployees === 0) {
        insights.push({ type: 'info', text: 'No employees found in the system.' });
      } else {
        const attendancePct = totalEmployees > 0 ? Math.round((attendanceToday / totalEmployees) * 100) : 0;
        if (attendancePct < 50) {
          insights.push({ type: 'warning', text: `Low attendance today: only ${attendancePct}% of employees checked in.` });
        } else {
          insights.push({ type: 'info', text: `Attendance today: ${attendancePct}% of employees checked in.` });
        }

        if ((leaveSummary.pending || 0) > Math.max(5, Math.round(totalEmployees * 0.05))) {
          insights.push({ type: 'warning', text: `High number of pending leave requests: ${leaveSummary.pending || 0}.` });
        }

        if (payrollPending > 0) {
          insights.push({ type: 'info', text: `${payrollPending} payroll records are pending.` });
        }

        if (avgRating && avgRating < 3) {
          insights.push({ type: 'warning', text: `Average performance rating is low (${avgRating.toFixed(2)}). Consider coaching programs.` });
        } else {
          insights.push({ type: 'info', text: `Average performance rating: ${avgRating.toFixed(2)}.` });
        }

        if (lowAttendance.length > 0) {
          insights.push({ type: 'action', text: `Employees with low attendance detected (${lowAttendance.length}).` });
        }

        if (leaveOverload.length > 0) {
          insights.push({ type: 'action', text: `Employees with many pending leaves (${leaveOverload.length}).` });
        }
      }

      res.json({
        totalEmployees,
        attendanceToday,
        leaveSummary,
        payroll: { totalLastMonth: payrollTotalLastMonth, pending: payrollPending, trend: payrollTrend },
        performance: { avgRating, pending: perfPending },
        recruitment,
        lowAttendance,
        leaveOverload,
        insights,
      });
    } finally {
      client.release();
    }
  } catch (e) {
    console.error('Analytics error', e);
    res.status(500).json({ message: 'Error fetching analytics' });
  }
});

export default router;
