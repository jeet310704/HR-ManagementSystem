import pg from "pg";
import dotenv from "dotenv";

dotenv.config();

const { Pool } = pg;

const ssl = process.env.DB_SSL === "true" ? { rejectUnauthorized: false } : false;

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASS ? String(process.env.DB_PASS) : undefined,
  port: process.env.DB_PORT ? Number(process.env.DB_PORT) : 5432,
  ssl,
});

const testDBConnection = async () => {
  try {
    const result = await pool.query("SELECT NOW()");
    console.log("Database connected successfully at:", result.rows[0].now);
  } catch (error) {
    console.error("Database connection failed. Please verify backend/.env environment variables for DB_USER, DB_PASS, DB_HOST, DB_NAME, and DB_PORT.");
    console.error(error);
    console.error("Continuing without a live DB connection — the server will start but DB-dependent routes will fail until the database is reachable.");
  }
};

testDBConnection();

export default pool;
