import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL || 'postgresql://neondb_owner:npg_mVd2uot7yiLM@ep-rough-paper-ayl6lpp4-pooler.c-5.us-east-2.aws.neon.tech/neondb?sslmode=require&channel_binding=require',
  ssl: { rejectUnauthorized: false }
});

async function check() {
  const client = await pool.connect();
  try {
    const profilesCols = await client.query("SELECT column_name, data_type FROM information_schema.columns WHERE table_name = 'profiles' ORDER BY ordinal_position");
    console.log('profiles columns:', profilesCols.rows);

    const santriCols = await client.query("SELECT column_name, data_type FROM information_schema.columns WHERE table_name = 'santri' ORDER BY ordinal_position");
    console.log('santri columns:', santriCols.rows);
  } finally {
    client.release();
    await pool.end();
  }
}

check();
