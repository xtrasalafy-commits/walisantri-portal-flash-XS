import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL || 'postgresql://neondb_owner:npg_mVd2uot7yiLM@ep-rough-paper-ayl6lpp4-pooler.c-5.us-east-2.aws.neon.tech/neondb?sslmode=require&channel_binding=require',
  ssl: { rejectUnauthorized: false }
});

async function check() {
  const client = await pool.connect();
  try {
    const result = await client.query('SELECT email, password, nama_lengkap FROM profiles');
    console.log('Profiles in DB:', result.rows);
  } finally {
    client.release();
    await pool.end();
  }
}

check();
