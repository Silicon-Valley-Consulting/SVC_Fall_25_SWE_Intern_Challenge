// test-pg.cjs
const { Pool } = require('pg');

const pool = new Pool({
  connectionString: 'postgres://postgres:postgres@localhost:5433/fairdatause_test',
  // small pool for test
  max: 1,
  idleTimeoutMillis: 10000,
  connectionTimeoutMillis: 5000
});

(async () => {
  try {
    const r = await pool.query('SELECT 1 as ok, current_user');
    console.log('PG OK:', r.rows);
    await pool.end();
    process.exit(0);
  } catch (e) {
    console.error('PG ERROR:', e.message, 'code=', e.code, 'detail=', e.detail || '');
    await pool.end().catch(()=>{});
    process.exit(1);
  }
})();
