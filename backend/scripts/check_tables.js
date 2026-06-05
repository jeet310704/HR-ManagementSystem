import pool from '../src/db.js';

(async () => {
  try {
    console.log('DB_PASS typeof:', typeof process.env.DB_PASS);
    console.log('DB_PASS repr:', JSON.stringify(process.env.DB_PASS));
    const res = await pool.query(`
      SELECT table_name
      FROM information_schema.tables
      WHERE table_schema = 'public' AND table_name IN ('users','user')
    `);
    if (res.rows.length === 0) {
      console.log('No users or user table found in public schema.');
    } else {
      console.log('Found tables:');
      res.rows.forEach(r => console.log('-', r.table_name));
    }
  } catch (e) {
    console.error('Error querying tables:', e.message || e);
  } finally {
    // end process
    process.exit(0);
  }
})();
