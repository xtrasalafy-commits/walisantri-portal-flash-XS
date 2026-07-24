import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { Pool } from 'pg';
import { query } from './db.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Login - get profile by email
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const result = await query('SELECT * FROM profiles WHERE email = $1 LIMIT 1', [email.toLowerCase()]);
    
    if (result.rows.length === 0) {
      return res.json({ success: false, message: 'Email tidak ditemukan' });
    }

    const user = result.rows[0];

    if (!user.password || user.password !== password) {
      return res.json({ success: false, message: 'Kata sandi tidak sesuai' });
    }

    res.json({
      success: true,
      message: `Berhasil masuk sebagai ${user.nama_lengkap}`,
      data: {
        id: user.id,
        user_id: user.user_id,
        email: user.email,
        nama_lengkap: user.nama_lengkap,
        role: user.role,
        no_hp: user.no_hp,
        pondok_id: user.pondok_id,
        avatar_url: user.avatar_url,
        is_active: user.is_active
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.json({ success: false, message: 'Terjadi kesalahan server' });
  }
});

// Get profile by role
app.get('/api/profiles/role/:role', async (req, res) => {
  try {
    const { role } = req.params;
    const result = await query('SELECT * FROM profiles WHERE role = $1 LIMIT 1', [role]);
    
    if (result.rows.length === 0) {
      return res.json(null);
    }

    const user = result.rows[0];
    res.json({
      id: user.id,
      user_id: user.user_id,
      email: user.email,
      nama_lengkap: user.nama_lengkap,
      role: user.role,
      no_hp: user.no_hp,
      pondok_id: user.pondok_id,
      avatar_url: user.avatar_url,
      is_active: user.is_active
    });
  } catch (error) {
    console.error('Role switch error:', error);
    res.status(500).json({ error: 'Terjadi kesalahan server' });
  }
});

// Get wali by user_id
app.get('/api/wali/user/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const result = await query('SELECT * FROM wali WHERE user_id = $1 LIMIT 1', [userId]);
    
    if (result.rows.length === 0) {
      return res.json(null);
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error('Get wali error:', error);
    res.status(500).json({ error: 'Terjadi kesalahan server' });
  }
});

// Get santri by wali_id
app.get('/api/santri/wali/:waliId', async (req, res) => {
  try {
    const { waliId } = req.params;
    const result = await query('SELECT * FROM santri WHERE wali_id = $1 ORDER BY nama_lengkap', [waliId]);
    res.json(result.rows);
  } catch (error) {
    console.error('Get santri by wali error:', error);
    res.status(500).json({ error: 'Terjadi kesalahan server' });
  }
});

// Get all santri
app.get('/api/santri', async (req, res) => {
  try {
    const result = await query('SELECT * FROM santri ORDER BY nama_lengkap');
    res.json(result.rows);
  } catch (error) {
    console.error('Get all santri error:', error);
    res.status(500).json({ error: 'Terjadi kesalahan server' });
  }
});

// Create santri
app.post('/api/santri', async (req, res) => {
  try {
    const { nis, nama_lengkap, jenis_kelamin, tanggal_lahir, kelas, kamar, halaqah, wali_id, nama_wali, status } = req.body;
    const id = 'snt_' + Date.now();
    const result = await query(
      `INSERT INTO santri (id, nis, nama_lengkap, jenis_kelamin, tanggal_lahir, kelas, kamar, halaqah, wali_id, nama_wali, status)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11) RETURNING *`,
      [id, nis, nama_lengkap, jenis_kelamin, tanggal_lahir, kelas, kamar, halaqah, wali_id, nama_wali, status]
    );
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Insert santri error:', error);
    res.status(500).json({ error: 'Terjadi kesalahan server' });
  }
});

// Update santri
app.put('/api/santri/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { nis, nama_lengkap, jenis_kelamin, tanggal_lahir, kelas, kamar, halaqah, wali_id, nama_wali, status } = req.body;
    const setClauses = [];
    const values = [];
    let paramIndex = 1;

    if (nis) { setClauses.push(`nis = $${paramIndex}`); values.push(nis); paramIndex++; }
    if (nama_lengkap) { setClauses.push(`nama_lengkap = $${paramIndex}`); values.push(nama_lengkap); paramIndex++; }
    if (jenis_kelamin) { setClauses.push(`jenis_kelamin = $${paramIndex}`); values.push(jenis_kelamin); paramIndex++; }
    if (tanggal_lahir) { setClauses.push(`tanggal_lahir = $${paramIndex}`); values.push(tanggal_lahir); paramIndex++; }
    if (kelas) { setClauses.push(`kelas = $${paramIndex}`); values.push(kelas); paramIndex++; }
    if (kamar) { setClauses.push(`kamar = $${paramIndex}`); values.push(kamar); paramIndex++; }
    if (halaqah) { setClauses.push(`halaqah = $${paramIndex}`); values.push(halaqah); paramIndex++; }
    if (wali_id) { setClauses.push(`wali_id = $${paramIndex}`); values.push(wali_id); paramIndex++; }
    if (nama_wali) { setClauses.push(`nama_wali = $${paramIndex}`); values.push(nama_wali); paramIndex++; }
    if (status) { setClauses.push(`status = $${paramIndex}`); values.push(status); paramIndex++; }

    if (setClauses.length === 0) {
      return res.status(400).json({ error: 'Tidak ada data yang diubah' });
    }

    values.push(id);
    const sql = `UPDATE santri SET ${setClauses.join(', ')} WHERE id = $${paramIndex} RETURNING *`;
    const result = await query(sql, values);
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Update santri error:', error);
    res.status(500).json({ error: 'Terjadi kesalahan server' });
  }
});

// Delete santri
app.delete('/api/santri/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await query('DELETE FROM santri WHERE id = $1', [id]);
    res.json({ success: true });
  } catch (error) {
    console.error('Delete santri error:', error);
    res.status(500).json({ error: 'Terjadi kesalahan server' });
  }
});

// Get nilai by santri_id
app.get('/api/nilai/santri/:santriId', async (req, res) => {
  try {
    const { santriId } = req.params;
    const result = await query('SELECT * FROM nilai_akademik WHERE santri_id = $1 ORDER BY tanggal DESC', [santriId]);
    res.json(result.rows);
  } catch (error) {
    console.error('Get nilai error:', error);
    res.status(500).json({ error: 'Terjadi kesalahan server' });
  }
});

// Get hafalan by santri_id
app.get('/api/hafalan/santri/:santriId', async (req, res) => {
  try {
    const { santriId } = req.params;
    const result = await query('SELECT * FROM setoran_hafalan WHERE santri_id = $1 ORDER BY tanggal DESC', [santriId]);
    res.json(result.rows);
  } catch (error) {
    console.error('Get hafalan error:', error);
    res.status(500).json({ error: 'Terjadi kesalahan server' });
  }
});

// Get kesehatan by santri_id
app.get('/api/kesehatan/santri/:santriId', async (req, res) => {
  try {
    const { santriId } = req.params;
    const result = await query('SELECT * FROM kesehatan WHERE santri_id = $1 ORDER BY tanggal DESC', [santriId]);
    res.json(result.rows);
  } catch (error) {
    console.error('Get kesehatan error:', error);
    res.status(500).json({ error: 'Terjadi kesalahan server' });
  }
});

// Get pembayaran by santri_id
app.get('/api/pembayaran/santri/:santriId', async (req, res) => {
  try {
    const { santriId } = req.params;
    const result = await query('SELECT * FROM pembayaran WHERE santri_id = $1 ORDER BY tanggal_tagihan DESC', [santriId]);
    res.json(result.rows);
  } catch (error) {
    console.error('Get pembayaran error:', error);
    res.status(500).json({ error: 'Terjadi kesalahan server' });
  }
});

// Get pelanggaran/prestasi by santri_id
app.get('/api/pelanggaran/santri/:santriId', async (req, res) => {
  try {
    const { santriId } = req.params;
    const result = await query('SELECT * FROM pelanggaran_prestasi WHERE santri_id = $1 ORDER BY tanggal DESC', [santriId]);
    res.json(result.rows);
  } catch (error) {
    console.error('Get pelanggaran error:', error);
    res.status(500).json({ error: 'Terjadi kesalahan server' });
  }
});

// Get all pengumuman
app.get('/api/pengumuman', async (req, res) => {
  try {
    const result = await query('SELECT * FROM pengumuman ORDER BY is_pinned DESC, tanggal DESC');
    res.json(result.rows);
  } catch (error) {
    console.error('Get pengumuman error:', error);
    res.status(500).json({ error: 'Terjadi kesalahan server' });
  }
});

// Get notifikasi by user_id
app.get('/api/notifikasi/user/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const result = await query('SELECT * FROM notifikasi WHERE user_id = $1 ORDER BY created_at DESC', [userId]);
    res.json(result.rows);
  } catch (error) {
    console.error('Get notifikasi error:', error);
    res.status(500).json({ error: 'Terjadi kesalahan server' });
  }
});

// Get all audit logs
app.get('/api/audit-logs', async (req, res) => {
  try {
    const result = await query('SELECT * FROM audit_log ORDER BY timestamp DESC');
    res.json(result.rows);
  } catch (error) {
    console.error('Get audit logs error:', error);
    res.status(500).json({ error: 'Terjadi kesalahan server' });
  }
});

// Insert nilai
app.post('/api/nilai', async (req, res) => {
  try {
    const { santri_id, mata_pelajaran, nilai, kategori, semester, tanggal, ustadz_pengampu, keterangan, huruf_mutu } = req.body;
    const result = await query(
      `INSERT INTO nilai_akademik (santri_id, mata_pelajaran, nilai, kategori, semester, tanggal, ustadz_pengampu, keterangan, huruf_mutu)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING *`,
      [santri_id, mata_pelajaran, nilai, kategori, semester, tanggal, ustadz_pengampu, keterangan, huruf_mutu]
    );
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Insert nilai error:', error);
    res.status(500).json({ error: 'Terjadi kesalahan server' });
  }
});

// Insert hafalan
app.post('/api/hafalan', async (req, res) => {
  try {
    const { santri_id, ustadz_id, ustadz_nama, tanggal, surah, juz, ayat_mulai, ayat_selesai, nilai_kelancaran, nilai_tajwid, nilai_makhraj, status, catatan } = req.body;
    const result = await query(
      `INSERT INTO setoran_hafalan (santri_id, ustadz_id, ustadz_nama, tanggal, surah, juz, ayat_mulai, ayat_selesai, nilai_kelancaran, nilai_tajwid, nilai_makhraj, status, catatan)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13) RETURNING *`,
      [santri_id, ustadz_id, ustadz_nama, tanggal, surah, juz, ayat_mulai, ayat_selesai, nilai_kelancaran, nilai_tajwid, nilai_makhraj, status, catatan]
    );
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Insert hafalan error:', error);
    res.status(500).json({ error: 'Terjadi kesalahan server' });
  }
});

// Insert kesehatan
app.post('/api/kesehatan', async (req, res) => {
  try {
    const { santri_id, tanggal, jenis_kunjungan, diagnosis, keluhan, obat, suhu_tubuh, istirahat_hari, status_kesehatan, keterangan, petugas_nama } = req.body;
    const result = await query(
      `INSERT INTO kesehatan (santri_id, tanggal, jenis_kunjungan, diagnosis, keluhan, obat, suhu_tubuh, istirahat_hari, status_kesehatan, keterangan, petugas_nama)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11) RETURNING *`,
      [santri_id, tanggal, jenis_kunjungan, diagnosis, keluhan, obat, suhu_tubuh, istirahat_hari, status_kesehatan, keterangan, petugas_nama]
    );
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Insert kesehatan error:', error);
    res.status(500).json({ error: 'Terjadi kesalahan server' });
  }
});

// Insert pembayaran
app.post('/api/pembayaran', async (req, res) => {
  try {
    const { santri_id, tanggal_tagihan, jenis_tagihan, nominal, status, bukti_url, metode_bayar } = req.body;
    const result = await query(
      `INSERT INTO pembayaran (santri_id, tanggal_tagihan, jenis_tagihan, nominal, status, bukti_url, metode_bayar)
       VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *`,
      [santri_id, tanggal_tagihan, jenis_tagihan, nominal, status || 'BELUM BAYAR', bukti_url || null, metode_bayar || null]
    );
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Insert pembayaran error:', error);
    res.status(500).json({ error: 'Terjadi kesalahan server' });
  }
});

// Update pembayaran status
app.put('/api/pembayaran/:id/status', async (req, res) => {
  try {
    const { id } = req.params;
    const { status, tanggal_bayar, no_kwitansi } = req.body;
    
    let sqlText, values;
    if (tanggal_bayar && no_kwitansi) {
      sqlText = 'UPDATE pembayaran SET status = $1, tanggal_bayar = $2, no_kwitansi = $3 WHERE id = $4 RETURNING *';
      values = [status, tanggal_bayar, no_kwitansi, id];
    } else if (tanggal_bayar) {
      sqlText = 'UPDATE pembayaran SET status = $1, tanggal_bayar = $2 WHERE id = $3 RETURNING *';
      values = [status, tanggal_bayar, id];
    } else if (no_kwitansi) {
      sqlText = 'UPDATE pembayaran SET status = $1, no_kwitansi = $2 WHERE id = $3 RETURNING *';
      values = [status, no_kwitansi, id];
    } else {
      sqlText = 'UPDATE pembayaran SET status = $1 WHERE id = $2 RETURNING *';
      values = [status, id];
    }

    const result = await query(sqlText, values);
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Update pembayaran error:', error);
    res.status(500).json({ error: 'Terjadi kesalahan server' });
  }
});

// Insert pelanggaran/prestasi
app.post('/api/pelanggaran', async (req, res) => {
  try {
    const { santri_id, tanggal, jenis, kategori, poin, judul, keterangan, dicatat_oleh } = req.body;
    const result = await query(
      `INSERT INTO pelanggaran_prestasi (santri_id, tanggal, jenis, kategori, poin, judul, keterangan, dicatat_oleh)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *`,
      [santri_id, tanggal, jenis, kategori, poin, judul, keterangan, dicatat_oleh]
    );
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Insert pelanggaran error:', error);
    res.status(500).json({ error: 'Terjadi kesalahan server' });
  }
});

// Insert pengumuman
app.post('/api/pengumuman', async (req, res) => {
  try {
    const { judul, isi, tanggal, kategori, ditujukan_ke, is_pinned, created_by } = req.body;
    const result = await query(
      `INSERT INTO pengumuman (judul, isi, tanggal, kategori, ditujukan_ke, is_pinned, created_by)
       VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *`,
      [judul, isi, tanggal, kategori, ditujukan_ke, is_pinned || false, created_by]
    );
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Insert pengumuman error:', error);
    res.status(500).json({ error: 'Terjadi kesalahan server' });
  }
});

// Mark notifikasi as read
app.put('/api/notifikasi/:id/read', async (req, res) => {
  try {
    const { id } = req.params;
    await query('UPDATE notifikasi SET dibaca = true WHERE id = $1', [id]);
    res.json({ success: true });
  } catch (error) {
    console.error('Mark notifikasi error:', error);
    res.status(500).json({ error: 'Terjadi kesalahan server' });
  }
});

// Insert audit log
app.post('/api/audit-logs', async (req, res) => {
  try {
    const { user_id, user_nama, role, aksi, tabel, record_id, deskripsi, timestamp } = req.body;
    const result = await query(
      `INSERT INTO audit_log (user_id, user_nama, role, aksi, tabel, record_id, deskripsi, timestamp)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *`,
      [user_id, user_nama, role, aksi, tabel, record_id, deskripsi, timestamp]
    );
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Insert audit log error:', error);
    res.status(500).json({ error: 'Terjadi kesalahan server' });
  }
});

// Get statistics for super admin dashboard
app.get('/api/stats', async (req, res) => {
  try {
    const totalSantri = await query('SELECT COUNT(*) as count FROM santri');
    const totalWali = await query('SELECT COUNT(*) as count FROM wali');
    const totalUstadz = await query("SELECT COUNT(*) as count FROM profiles WHERE role = 'ustadz'");
    const totalPembayaranLunas = await query("SELECT COUNT(*) as count FROM pembayaran WHERE status = 'LUNAS'");
    const totalPembayaranBelumBayar = await query("SELECT COUNT(*) as count FROM pembayaran WHERE status != 'LUNAS'");
    const totalPengumuman = await query('SELECT COUNT(*) as count FROM pengumuman');
    const totalNilai = await query('SELECT COUNT(*) as count FROM nilai_akademik');
    const totalHafalan = await query('SELECT COUNT(*) as count FROM setoran_hafalan');
    const totalBendahara = await query("SELECT COUNT(*) as count FROM profiles WHERE role = 'bendahara'");
    const totalPimpinan = await query("SELECT COUNT(*) as count FROM profiles WHERE role = 'pimpinan'");
    const totalAdmin = await query("SELECT COUNT(*) as count FROM profiles WHERE role = 'admin'");
    const totalSuperAdmin = await query("SELECT COUNT(*) as count FROM profiles WHERE role = 'superadmin'");
    const totalKesehatan = await query("SELECT COUNT(*) as count FROM profiles WHERE role = 'kesehatan'");

    res.json({
      totalSantri: parseInt(totalSantri.rows[0].count),
      totalWali: parseInt(totalWali.rows[0].count),
      totalUstadz: parseInt(totalUstadz.rows[0].count),
      totalPembayaranLunas: parseInt(totalPembayaranLunas.rows[0].count),
      totalPembayaranBelumBayar: parseInt(totalPembayaranBelumBayar.rows[0].count),
      totalPengumuman: parseInt(totalPengumuman.rows[0].count),
      totalNilai: parseInt(totalNilai.rows[0].count),
      totalHafalan: parseInt(totalHafalan.rows[0].count),
      totalBendahara: parseInt(totalBendahara.rows[0].count),
      totalPimpinan: parseInt(totalPimpinan.rows[0].count),
      totalAdmin: parseInt(totalAdmin.rows[0].count),
      totalSuperAdmin: parseInt(totalSuperAdmin.rows[0].count),
      totalKesehatan: parseInt(totalKesehatan.rows[0].count),
    });
  } catch (error) {
    console.error('Get stats error:', error);
    res.status(500).json({ error: 'Terjadi kesalahan server' });
  }
});

// Get all profiles (for super admin user management)
app.get('/api/profiles/all', async (req, res) => {
  try {
    const result = await query('SELECT id, user_id, email, nama_lengkap, role, no_hp, pondok_id, avatar_url, is_active FROM profiles ORDER BY id');
    res.json(result.rows);
  } catch (error) {
    console.error('Get all profiles error:', error);
    res.status(500).json({ error: 'Terjadi kesalahan server' });
  }
});

// Create profile
app.post('/api/profiles', async (req, res) => {
  try {
    const { email, nama_lengkap, role, no_hp, password } = req.body;
    if (!email || !nama_lengkap || !role) {
      return res.status(400).json({ error: 'Email, nama_lengkap, dan role wajib diisi' });
    }
    const id = 'usr_' + Date.now();
    const user_id = id;
    const result = await query(
      `INSERT INTO profiles (id, user_id, email, password, nama_lengkap, role, no_hp, pondok_id, is_active)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING id, user_id, email, nama_lengkap, role, no_hp, pondok_id, is_active`,
      [id, user_id, email.toLowerCase(), password || null, nama_lengkap, role, no_hp || null, 'arrhman_alfirdaus_01', true]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Create profile error:', error);
    res.status(500).json({ error: 'Terjadi kesalahan server' });
  }
});

// Update profile
app.put('/api/profiles/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { email, nama_lengkap, role, no_hp, password } = req.body;
    const setClauses = [];
    const values = [];
    let paramIndex = 1;

    if (email) { setClauses.push(`email = $${paramIndex}`); values.push(email); paramIndex++; }
    if (nama_lengkap) { setClauses.push(`nama_lengkap = $${paramIndex}`); values.push(nama_lengkap); paramIndex++; }
    if (role) { setClauses.push(`role = $${paramIndex}`); values.push(role); paramIndex++; }
    if (no_hp) { setClauses.push(`no_hp = $${paramIndex}`); values.push(no_hp); paramIndex++; }
    if (password) { setClauses.push(`password = $${paramIndex}`); values.push(password); paramIndex++; }

    if (setClauses.length === 0) {
      return res.status(400).json({ error: 'Tidak ada data yang diubah' });
    }

    values.push(id);
    const sql = `UPDATE profiles SET ${setClauses.join(', ')} WHERE id = $${paramIndex} RETURNING *`;
    const result = await query(sql, values);
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({ error: 'Terjadi kesalahan server' });
  }
});

// Delete profile
app.delete('/api/profiles/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await query('DELETE FROM profiles WHERE id = $1', [id]);
    res.json({ success: true });
  } catch (error) {
    console.error('Delete profile error:', error);
    res.status(500).json({ error: 'Terjadi kesalahan server' });
  }
});

// Seed initial data
app.post('/api/seed', async (req, res) => {
  try {
    await query(
      "INSERT INTO profiles (id, user_id, email, password, nama_lengkap, role, no_hp, pondok_id, avatar_url, is_active) VALUES ('usr_admin', 'usr_admin', 'admin@arrhman-alfirdaus.ponpes.id', 'admin123', 'Ustadz Ridwan Hakim, M.Pd.I', 'admin', '0812-3456-7890', 'arrhman_alfirdaus_01', 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80', true) ON CONFLICT (user_id) DO NOTHING"
    );
    await query(
      "INSERT INTO profiles (id, user_id, email, password, nama_lengkap, role, no_hp, pondok_id, avatar_url, is_active) VALUES ('usr_superadmin', 'usr_superadmin', 'gudiperpustakaan@arrhman-alfirdaus.ponpes.id', 'superadmin123', 'Gugus Perpustakaan', 'superadmin', '0812-0000-0000', 'arrhman_alfirdaus_01', 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80', true) ON CONFLICT (user_id) DO NOTHING"
    );
    await query(
      "INSERT INTO profiles (id, user_id, email, password, nama_lengkap, role, no_hp, pondok_id, avatar_url, is_active) VALUES ('usr_ustadz_1', 'usr_ustadz_1', 'ustadz.fauzi@arrhman-alfirdaus.ponpes.id', 'ustadz123', 'Ustadz Ahmad Fauzi, Al-Hafidz', 'ustadz', '0813-8877-6655', 'arrhman_alfirdaus_01', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80', true) ON CONFLICT (user_id) DO NOTHING"
    );
    await query(
      "INSERT INTO profiles (id, user_id, email, password, nama_lengkap, role, no_hp, pondok_id, avatar_url, is_active) VALUES ('usr_medis', 'usr_medis', 'medis@arrhman-alfirdaus.ponpes.id', 'medis123', 'dr. Nurul Fitriah / Ns. Hendra', 'kesehatan', '0812-9900-3344', 'arrhman_alfirdaus_01', 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&auto=format&fit=crop&q=80', true) ON CONFLICT (user_id) DO NOTHING"
    );
    await query(
      "INSERT INTO profiles (id, user_id, email, password, nama_lengkap, role, no_hp, pondok_id, avatar_url, is_active) VALUES ('usr_bendahara', 'usr_bendahara', 'bendahara@arrhman-alfirdaus.ponpes.id', 'bendahara123', 'Ustadzah Maryam Zulaikha, S.E.', 'bendahara', '0812-7766-5544', 'arrhman_alfirdaus_01', 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80', true) ON CONFLICT (user_id) DO NOTHING"
    );
    await query(
      "INSERT INTO profiles (id, user_id, email, password, nama_lengkap, role, no_hp, pondok_id, avatar_url, is_active) VALUES ('usr_wali_1', 'usr_wali_1', 'wali.budi@gmail.com', 'wali123', 'Bapak Budi Pratama, S.T.', 'wali', '0811-2233-4455', 'arrhman_alfirdaus_01', 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80', true) ON CONFLICT (user_id) DO NOTHING"
    );
    await query(
      "INSERT INTO profiles (id, user_id, email, password, nama_lengkap, role, no_hp, pondok_id, avatar_url, is_active) VALUES ('usr_pimpinan', 'usr_pimpinan', 'kiai.hasan@arrhman-alfirdaus.ponpes.id', 'pimpinan123', 'K.H. Hasan Abdullah, Lc., M.A.', 'pimpinan', '0811-1122-3344', 'arrhman_alfirdaus_01', 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80', true) ON CONFLICT (user_id) DO NOTHING"
    );
    
    await query(
      "INSERT INTO wali (id, user_id, nama_lengkap, no_hp, alamat, hubungan, email, pekerjaan) VALUES ('wali_01', 'usr_wali_1', 'Bapak Budi Pratama, S.T.', '0811-2233-4455', 'Jalan Raya Santri KM. 12, Desa Mekarjaya, Kecamatan Ciampea, Kabupaten Bogor, Jawa Barat 16620', 'Ayah', 'wali.budi@gmail.com', 'Insinyur Sipil') ON CONFLICT (id) DO NOTHING"
    );

    await query(
      "INSERT INTO santri (id, nis, nama_lengkap, jenis_kelamin, tanggal_lahir, kelas, kamar, halaqah, wali_id, nama_wali, status, foto_url, juz_selesai, juz_target, golongan_darah, catatan_alergi) VALUES ('snt_01', '2024080101', 'Muhammad Rayhan Pratama', 'L', '2011-04-15', 'Kelas 8A - Tahfidz Putra', 'Asrama Umar bin Khattab No. 04', 'Halaqah Imam Asy-Syathibi', 'wali_01', 'Bapak Budi Pratama, S.T.', 'Aktif', 'https://images.unsplash.com/photo-1544717305-2782549b5136?w=200&auto=format&fit=crop&q=80', 14, 30, 'O+', 'Alergi dingin ringan / debu tebal') ON CONFLICT (id) DO NOTHING"
    );

    res.json({ success: true, message: 'Data awal berhasil ditambahkan' });
  } catch (error) {
    console.error('Seed error:', error);
    res.status(500).json({ error: 'Terjadi kesalahan server' });
  }
});

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});
