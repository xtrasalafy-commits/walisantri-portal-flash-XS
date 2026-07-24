const { Pool } = require('pg');

const pool = new Pool({
  connectionString: 'postgresql://neondb_owner:npg_mVd2uot7yiLM@ep-rough-paper-ayl6lpp4-pooler.c-5.us-east-2.aws.neon.tech/neondb?sslmode=require',
  ssl: { rejectUnauthorized: false }
});

async function setup() {
  const client = await pool.connect();
  try {
    await client.query(`
      CREATE TABLE IF NOT EXISTS profiles (
        id TEXT PRIMARY KEY,
        user_id TEXT UNIQUE NOT NULL,
        email TEXT UNIQUE NOT NULL,
        nama_lengkap TEXT NOT NULL,
        role TEXT NOT NULL,
        no_hp TEXT NOT NULL,
        pondok_id TEXT NOT NULL,
        avatar_url TEXT,
        is_active BOOLEAN DEFAULT true
      )
    `);
    console.log('✓ profiles table ready');
  } finally {
    client.release();
    await pool.end();
  }
}

setup().catch(err => {
  console.error('Setup failed:', err.message);
  process.exit(1);
});
