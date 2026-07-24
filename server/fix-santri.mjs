import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL || 'postgresql://neondb_owner:npg_mVd2uot7yiLM@ep-rough-paper-ayl6lpp4-pooler.c-5.us-east-2.aws.neon.tech/neondb?sslmode=require&channel_binding=require',
  ssl: { rejectUnauthorized: false }
});

async function setup() {
  const client = await pool.connect();
  try {
    await client.query('DROP TABLE IF EXISTS santri CASCADE');
    await client.query(`
      CREATE TABLE santri (
        id TEXT PRIMARY KEY,
        nis TEXT UNIQUE NOT NULL,
        nama_lengkap TEXT NOT NULL,
        jenis_kelamin TEXT NOT NULL,
        tanggal_lahir DATE NOT NULL,
        kelas TEXT NOT NULL,
        kamar TEXT NOT NULL,
        halaqah TEXT NOT NULL,
        wali_id TEXT REFERENCES wali(id),
        nama_wali TEXT,
        status TEXT DEFAULT 'Aktif',
        foto_url TEXT,
        juz_selesai INTEGER DEFAULT 0,
        juz_target INTEGER DEFAULT 30,
        golongan_darah TEXT,
        catatan_alergi TEXT
      )
    `);
    console.log('✓ santri table recreated');
  } finally {
    client.release();
    await pool.end();
  }
}

setup().catch(err => {
  console.error('Setup failed:', err.message);
  process.exit(1);
});
