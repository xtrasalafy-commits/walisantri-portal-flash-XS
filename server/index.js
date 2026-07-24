import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { query } from './db.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Helper to build where clause for wali access
function buildWaliWhereClause(userId) {
  return `
    WHERE s.wali_id IN (
      SELECT w.id FROM wali w WHERE w.user_id = '${userId}'
    )
  `;
}

// Login - get profile by email
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email } = req.body;
    const result = await query('SELECT * FROM profiles WHERE email = $1 LIMIT 1', [email.toLowerCase()]);
    
    if (result.rows.length === 0) {
      return res.json({ success: false, message: 'Email tidak ditemukan' });
    }

    const user = result.rows[0];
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
    
    const setClauses = ['status = $1'];
    const values = [status];
    let paramIndex = 2;

    if (tanggal_bayar) {
      setClauses.push(`tanggal_bayar = $${paramIndex}`);
      values.push(tanggal_bayar);
      paramIndex++;
    }

    if (no_kwitansi) {
      setClauses.push(`no_kwitansi = $${paramIndex}`);
      values.push(no_kwitansi);
      paramIndex++;
    }

    const sql = `UPDATE pembayaran SET ${setClauses.join(', ')} WHERE id = $${paramIndex} RETURNING *`;
    values.push(id);

    const result = await query(sql, values);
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

// Seed initial data
app.post('/api/seed', async (req, res) => {
  try {
    await query(`
      INSERT INTO profiles (id, user_id, email, nama_lengkap, role, no_hp, pondok_id, avatar_url, is_active) VALUES
        ('usr_admin', 'usr_admin', 'admin@arrhman-alfirdaus.ponpes.id', 'Ustadz Ridwan Hakim, M.Pd.I', 'admin', '0812-3456-7890', 'arrhman_alfirdaus_01', 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80', true)
        ON CONFLICT (user_id) DO NOTHING
    `);
    
    await query(`
      INSERT INTO wali (id, user_id, nama_lengkap, no_hp, alamat, hubungan, email, pekerjaan) VALUES
        ('wali_01', 'usr_wali_1', 'Bapak Budi Pratama, S.T.', '0811-2233-4455', 'Jalan Raya Santri KM. 12, Desa Mekarjaya, Kecamatan Ciampea, Kabupaten Bogor, Jawa Barat 16620', 'Ayah', 'wali.budi@gmail.com', 'Insinyur Sipil')
        ON CONFLICT (id) DO NOTHING
    `);

    await query(`
      INSERT INTO santri (id, nis, nama_lengkap, jenis_kelamin, tanggal_lahir, kelas, kamar, halaqah, wali_id, nama_wali, status, foto_url, juz_selesai, juz_target, golongan_darah, catatan_alergi) VALUES
        ('snt_01', '2024080101', 'Muhammad Rayhan Pratama', 'L', '2011-04-15', 'Kelas 8A - Tahfidz Putra', 'Asrama Umar bin Khattab No. 04', 'Halaqah Imam Asy-Syathibi', 'wali_01', 'Bapak Budi Pratama, S.T.', 'Aktif', 'https://images.unsplash.com/photo-1544717305-2782549b5136?w=200&auto=format&fit=crop&q=80', 14, 30, 'O+', 'Alergi dingin ringan / debu tebal')
        ON CONFLICT (id) DO NOTHING
    `);

    res.json({ success: true, message: 'Data awal berhasil ditambahkan' });
  } catch (error) {
    console.error('Seed error:', error);
    res.status(500).json({ error: 'Terjadi kesalahan server' });
  }
});

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});
