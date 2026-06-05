import express from "express";
import pool from "../db.js";
import bcrypt from "bcrypt";
import { authMiddleware } from "./../middleware/authMiddleware.js";
import { server } from "../server.js";
import { initializeSocket } from "../util/notificationSocket.js";

const router = express.Router();

router.post("/login", async (req, res) => {
  const { password, email } = req.body;

  const results = await pool.query(
    `SELECT u.id, u.role, u.email, u.username, u.password, e.employeeid
    FROM users u
    LEFT JOIN employees e ON u.id = e.userid
    WHERE u.email = $1`,
    [email]
  );
  if (results.rows.length == 0) {
    return res.status(400).json({ message: "Invalid Credentials" });
  }

  const userData = results.rows[0];
  const matched = await bcrypt.compare(password, userData.password);
  if (!matched) {
    return res.status(400).json({ message: "Invalid Credentials" });
  }

  req.session.data = {
    id: userData.id,
    role: userData.role,
    username: userData.username,
    email: userData.email,
    employeeid: userData.employeeid,
  };
  req.session.save((err) => {
    if (err) {
      console.error("Session save error:", err);
      return res.status(500).json({ message: "Session save failed" });
    }
    res.status(200).json({
      message: "Login Successful",
      id: userData.id,
      role: userData.role,
    });
  });
});

router.post("/register", async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: "Name, email, and password are required" });
  }

  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const hashedPassword = await bcrypt.hash(password, 10);
    const userResult = await client.query(
      "INSERT INTO users (username, email, password, role) VALUES ($1, $2, $3, 'employee') RETURNING id",
      [name, email, hashedPassword]
    );

    const userId = userResult.rows[0].id;
    const employeeResult = await client.query(
      "INSERT INTO employees (userid, name, email) VALUES ($1, $2, $3) RETURNING employeeid",
      [userId, name, email]
    );

    await client.query(
      "INSERT INTO leave_balances (employeeid) VALUES ($1)",
      [employeeResult.rows[0].employeeid]
    );

    await client.query("COMMIT");
    res.status(201).json({ message: "Registration successful" });
  } catch (error) {
    await client.query("ROLLBACK");
    console.error("Registration error:", error);
    if (error.code === "23505") {
      return res.status(409).json({ message: "Email already exists" });
    }
    return res.status(500).json({
      message: error?.message || "Registration failed",
    });
  } finally {
    client.release();
  }
});

router.post("/logout", (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({ message: "Logout failed" });
    }

    res.clearCookie("connect.sid");
    res.json({ message: "Logged out successfully" });
  });
});

router.get("/me", authMiddleware, (req, res) => {
  res.json({ message: req.session.data });
});

export default router;
