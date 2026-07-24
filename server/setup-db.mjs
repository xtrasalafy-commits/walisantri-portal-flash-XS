import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL || 'postgresql://neondb_owner:npg_mVd2uot7yiLM@ep-rough-paper-ayl6lpp4-pooler.c-5.us-east-2.aws.neon.tech/neondb?sslmode=require&channel_binding=require',
  ssl: { rejectUnauthorized: false }
});

async function setup() {
  const client = await pool.connect();
  try {
    await client.query('DROP TABLE IF EXISTS profiles CASCADE');
    await client.query(`
      CREATE TABLE profiles (
        id TEXT PRIMARY KEY,
        user_id TEXT UNIQUE NOT NULL,
        email TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL,
        nama_lengkap TEXT NOT NULL,
        role TEXT NOT NULL,
        no_hp TEXT NOT NULL,
        pondok_id TEXT NOT NULL,
        avatar_url TEXT,
        is_active BOOLEAN DEFAULT true
      )
    `);

    await client.query(`
      CREATE TABLE IF NOT EXISTS wali (
        id TEXT PRIMARY KEY,
        user_id TEXT REFERENCES profiles(user_id),
        nama_lengkap TEXT NOT NULL,
        no_hp TEXT NOT NULL,
        alamat TEXT NOT NULL,
        hubungan TEXT NOT NULL,
        email TEXT NOT NULL,
        pekerjaan TEXT
      )
    `);

    await client.query(`
      CREATE TABLE IF NOT EXISTS santri (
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
        juz_target INTEGER DEFAULT 30
      )
    `);

    await client.query(`
      CREATE TABLE IF NOT EXISTS nilai_akademik (
        id TEXT PRIMARY KEY,
        santri_id TEXT REFERENCES santri(id) ON DELETE CASCADE,
        mata_pelajaran TEXT NOT NULL,
        nilai INTEGER NOT NULL,
        kategori TEXT NOT NULL,
        semester TEXT NOT NULL,
        tanggal DATE NOT NULL,
        ustadz_pengampu TEXT NOT NULL,
        keterangan TEXT,
        huruf_mutu TEXT
      )
    `);

    await client.query(`
      CREATE TABLE IF NOT EXISTS setoran_hafalan (
        id TEXT PRIMARY KEY,
        santri_id TEXT REFERENCES santri(id) ON DELETE CASCADE,
        ustadz_id TEXT NOT NULL,
        ustadz_nama TEXT NOT NULL,
        tanggal DATE NOT NULL,
        surah TEXT NOT NULL,
        juz INTEGER NOT NULL,
        ayat_mulai INTEGER NOT NULL,
        ayat_selesai INTEGER NOT NULL,
        nilai_kelancaran INTEGER NOT NULL,
        nilai_tajwid INTEGER NOT NULL,
        nilai_makhraj INTEGER NOT NULL,
        status TEXT NOT NULL,
        catatan TEXT
      )
    `);

    await client.query(`
      CREATE TABLE IF NOT EXISTS kesehatan (
        id TEXT PRIMARY KEY,
        santri_id TEXT REFERENCES santri(id) ON DELETE CASCADE,
        tanggal DATE NOT NULL,
        jenis_kunjungan TEXT NOT NULL,
        diagnosis TEXT NOT NULL,
        keluhan TEXT NOT NULL,
        obat TEXT NOT NULL,
        suhu_tubuh TEXT NOT NULL,
        istirahat_hari INTEGER DEFAULT 0,
        status_kesehatan TEXT NOT NULL,
        keterangan TEXT,
        petugas_nama TEXT NOT NULL
      )
    `);

    await client.query(`
      CREATE TABLE IF NOT EXISTS pembayaran (
        id TEXT PRIMARY KEY,
        santri_id TEXT REFERENCES santri(id) ON DELETE CASCADE,
        tanggal_tagihan DATE NOT NULL,
        jenis_tagihan TEXT NOT NULL,
        nominal INTEGER NOT NULL,
        status TEXT DEFAULT 'BELUM BAYAR',
        bukti_url TEXT,
        tanggal_bayar DATE,
        metode_bayar TEXT,
        no_kwitansi TEXT
      )
    `);

    await client.query(`
      CREATE TABLE IF NOT EXISTS pelanggaran_prestasi (
        id TEXT PRIMARY KEY,
        santri_id TEXT REFERENCES santri(id) ON DELETE CASCADE,
        tanggal DATE NOT NULL,
        jenis TEXT NOT NULL,
        kategori TEXT NOT NULL,
        poin INTEGER NOT NULL,
        judul TEXT NOT NULL,
        keterangan TEXT,
        dicatat_oleh TEXT NOT NULL
      )
    `);

    await client.query(`
      CREATE TABLE IF NOT EXISTS pengumuman (
        id TEXT PRIMARY KEY,
        judul TEXT NOT NULL,
        isi TEXT NOT NULL,
        tanggal DATE NOT NULL,
        kategori TEXT NOT NULL,
        ditujukan_ke TEXT NOT NULL,
        is_pinned BOOLEAN DEFAULT false,
        created_by TEXT NOT NULL
      )
    `);

    await client.query(`
      CREATE TABLE IF NOT EXISTS notifikasi (
        id TEXT PRIMARY KEY,
        user_id TEXT NOT NULL,
        santri_id TEXT REFERENCES santri(id) ON DELETE CASCADE,
        judul TEXT NOT NULL,
        pesan TEXT NOT NULL,
        tipe TEXT NOT NULL,
        dibaca BOOLEAN DEFAULT false,
        created_at TEXT NOT NULL
      )
    `);

    await client.query(`
      CREATE TABLE IF NOT EXISTS audit_log (
        id TEXT PRIMARY KEY,
        user_id TEXT NOT NULL,
        user_nama TEXT NOT NULL,
        role TEXT NOT NULL,
        aksi TEXT NOT NULL,
        tabel TEXT NOT NULL,
        record_id TEXT NOT NULL,
        deskripsi TEXT NOT NULL,
        timestamp TEXT NOT NULL
      )
    `);

    console.log('✓ All tables created with TEXT ids');
  } finally {
    client.release();
    await pool.end();
  }
}

setup().catch(err => {
  console.error('Setup failed:', err.message);
  process.exit(1);
});
