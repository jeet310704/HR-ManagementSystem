import express from "express";
import { createServer } from "http";
import cors from "cors";
import dotenv from "dotenv";
import session from "express-session";
import pgSession from "connect-pg-simple";

import insertUser from "./util/insertUser.js";
import userRoutes from "./routes/userRoutes.js";
import auth from "./routes/auth.js";
import pool from "./db.js";
import passwordResetRoutes from "./routes/passwordResetRoutes.js";
import notifications from "./routes/notifications.js";
import attendance from "./routes/attendance.js";
import { initializeSocket } from "./util/notificationSocket.js";
import employees from "./routes/employees.js";
import leaves from "./routes/leaves.js";
import announcements from "./routes/announcements.js";
import profile from "./routes/profile.js";
import performance from "./routes/performance.js";
import recruitment from "./routes/recruitment.js";
import payroll from "./routes/payroll.js";
import hrDashboard from "./routes/hrDashboard.js";
import analytics from "./routes/analytics.js";
import { authMiddleware } from "./middleware/authMiddleware.js";

dotenv.config();

const app = express();
app.set('trust proxy', 1);
const PgStore = pgSession(session);
export const server = createServer(app);
const FRONTEND_URL = process.env.FRONTEND_URL || "http://localhost:5173";

app.use(
  cors({
    origin: FRONTEND_URL,
    credentials: true,
  })
);
app.use(express.json());

app.use(
  session({
    store: new PgStore({
      pool: pool,
      tableName: "user_sessions",
      createTableIfMissing: true,
    }),
    secret: process.env.SESSION_KEY,
    resave: false,
    saveUninitialized: false,
    cookie: {
      secure: false,
      httpOnly: true,
      sameSite: 'lax',
      maxAge: 1000 * 60 * 60 * 24,
    },
  })
);

// Public routes — no auth required
app.use("/api/auth", auth);
app.use("/api/password-reset", passwordResetRoutes);
app.use("/api/util", insertUser);

// Recruitment public endpoints (job listings + applications for external candidates)
app.use("/api/recruitment", recruitment);

// Protected routes — session required
app.use("/api/users", authMiddleware, userRoutes);
app.use("/api/notifications", authMiddleware, notifications);
app.use("/api/attendance", authMiddleware, attendance);
app.use("/api/employees", authMiddleware, employees);
app.use("/api/leaves", authMiddleware, leaves);
app.use("/api/announcements", authMiddleware, announcements);
app.use("/api/profile", authMiddleware, profile);
app.use("/api/performance", authMiddleware, performance);
app.use("/api/payroll", authMiddleware, payroll);
app.use("/api/hrDashboard", authMiddleware, hrDashboard);
app.use("/api/analytics", authMiddleware, analytics);

const PORT = process.env.SERVER_PORT || 3000;
server.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});

initializeSocket(server);
