import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL || 'postgresql://neondb_owner:npg_mVd2uot7yiLM@ep-rough-paper-ayl6lpp4-pooler.c-5.us-east-2.aws.neon.tech/neondb?sslmode=require&channel_binding=require',
  ssl: { rejectUnauthorized: false }
});

async function seed() {
  const client = await pool.connect();
  try {
    await client.query("INSERT INTO profiles (id, user_id, email, password, nama_lengkap, role, no_hp, pondok_id, avatar_url, is_active) VALUES ('usr_admin', 'usr_admin', 'admin@arrhman-alfirdaus.ponpes.id', 'admin123', 'Ustadz Ridwan Hakim, M.Pd.I', 'admin', '0812-3456-7890', 'arrhman_alfirdaus_01', 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80', true) ON CONFLICT (user_id) DO NOTHING");
    await client.query("INSERT INTO profiles (id, user_id, email, password, nama_lengkap, role, no_hp, pondok_id, avatar_url, is_active) VALUES ('usr_superadmin', 'usr_superadmin', 'gudiperpustakaan@arrhman-alfirdaus.ponpes.id', 'superadmin123', 'Gugus Perpustakaan', 'superadmin', '0812-0000-0000', 'arrhman_alfirdaus_01', 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80', true) ON CONFLICT (user_id) DO NOTHING");
    await client.query("INSERT INTO profiles (id, user_id, email, password, nama_lengkap, role, no_hp, pondok_id, avatar_url, is_active) VALUES ('usr_ustadz_1', 'usr_ustadz_1', 'ustadz.fauzi@arrhman-alfirdaus.ponpes.id', 'ustadz123', 'Ustadz Ahmad Fauzi, Al-Hafidz', 'ustadz', '0813-8877-6655', 'arrhman_alfirdaus_01', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80', true) ON CONFLICT (user_id) DO NOTHING");
    await client.query("INSERT INTO profiles (id, user_id, email, password, nama_lengkap, role, no_hp, pondok_id, avatar_url, is_active) VALUES ('usr_medis', 'usr_medis', 'medis@arrhman-alfirdaus.ponpes.id', 'medis123', 'dr. Nurul Fitriah / Ns. Hendra', 'kesehatan', '0812-9900-3344', 'arrhman_alfirdaus_01', 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&auto=format&fit=crop&q=80', true) ON CONFLICT (user_id) DO NOTHING");
    await client.query("INSERT INTO profiles (id, user_id, email, password, nama_lengkap, role, no_hp, pondok_id, avatar_url, is_active) VALUES ('usr_bendahara', 'usr_bendahara', 'bendahara@arrhman-alfirdaus.ponpes.id', 'bendahara123', 'Ustadzah Maryam Zulaikha, S.E.', 'bendahara', '0812-7766-5544', 'arrhman_alfirdaus_01', 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80', true) ON CONFLICT (user_id) DO NOTHING");
    await client.query("INSERT INTO profiles (id, user_id, email, password, nama_lengkap, role, no_hp, pondok_id, avatar_url, is_active) VALUES ('usr_wali_1', 'usr_wali_1', 'wali.budi@gmail.com', 'wali123', 'Bapak Budi Pratama, S.T.', 'wali', '0811-2233-4455', 'arrhman_alfirdaus_01', 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80', true) ON CONFLICT (user_id) DO NOTHING");
    await client.query("INSERT INTO profiles (id, user_id, email, password, nama_lengkap, role, no_hp, pondok_id, avatar_url, is_active) VALUES ('usr_pimpinan', 'usr_pimpinan', 'kiai.hasan@arrhman-alfirdaus.ponpes.id', 'pimpinan123', 'K.H. Hasan Abdullah, Lc., M.A.', 'pimpinan', '0811-1122-3344', 'arrhman_alfirdaus_01', 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80', true) ON CONFLICT (user_id) DO NOTHING");

    await client.query("INSERT INTO wali (id, user_id, nama_lengkap, no_hp, alamat, hubungan, email, pekerjaan) VALUES ('wali_01', 'usr_wali_1', 'Bapak Budi Pratama, S.T.', '0811-2233-4455', 'Jalan Raya Santri KM. 12, Desa Mekarjaya, Kecamatan Ciampea, Kabupaten Bogor, Jawa Barat 16620', 'Ayah', 'wali.budi@gmail.com', 'Insinyur Sipil') ON CONFLICT (id) DO NOTHING");

    await client.query("INSERT INTO santri (id, nis, nama_lengkap, jenis_kelamin, tanggal_lahir, kelas, kamar, halaqah, wali_id, nama_wali, status, foto_url, juz_selesai, juz_target, golongan_darah, catatan_alergi) VALUES ('snt_01', '2024080101', 'Muhammad Rayhan Pratama', 'L', '2011-04-15', 'Kelas 8A - Tahfidz Putra', 'Asrama Umar bin Khattab No. 04', 'Halaqah Imam Asy-Syathibi', 'wali_01', 'Bapak Budi Pratama, S.T.', 'Aktif', 'https://images.unsplash.com/photo-1544717305-2782549b5136?w=200&auto=format&fit=crop&q=80', 14, 30, 'O+', 'Alergi dingin ringan / debu tebal') ON CONFLICT (id) DO NOTHING");

    await client.query("INSERT INTO nilai_akademik (id, santri_id, mata_pelajaran, nilai, kategori, semester, tanggal, ustadz_pengampu, keterangan, huruf_mutu) VALUES ('nil_01', 'snt_01', 'Tahfidz Al-Qur''an & Tajwid', 96, 'Ujian Akhir Semester', 'Genap 2025/2026', '2026-06-18', 'Ustadz Ahmad Fauzi, Al-Hafidz', 'Makhraj huruf fasih, tajwid sangat baik', 'A') ON CONFLICT (id) DO NOTHING");

    await client.query("INSERT INTO setoran_hafalan (id, santri_id, ustadz_id, ustadz_nama, tanggal, surah, juz, ayat_mulai, ayat_selesai, nilai_kelancaran, nilai_tajwid, nilai_makhraj, status, catatan) VALUES ('haf_01', 'snt_01', 'usr_ustadz_1', 'Ustadz Ahmad Fauzi, Al-Hafidz', '2026-07-23', 'Surah Al-Hijr (Juz 14)', 14, 1, 44, 96, 94, 95, 'Lancar (Mumtaz)', 'Alhamdulillah bacaan sangat fasih') ON CONFLICT (id) DO NOTHING");

    await client.query("INSERT INTO kesehatan (id, santri_id, tanggal, jenis_kunjungan, diagnosis, keluhan, obat, suhu_tubuh, istirahat_hari, status_kesehatan, keterangan, petugas_nama) VALUES ('kes_01', 'snt_01', '2026-07-20', 'Rawat Jalan UKS', 'Rhinitis Alergi Ringan', 'Hidung tersumbat', 'Cetirizine', '36.8°C', 1, 'Sehat', 'Kondisi membaik', 'dr. Nurul Fitriah') ON CONFLICT (id) DO NOTHING");

    await client.query("INSERT INTO pembayaran (id, santri_id, tanggal_tagihan, jenis_tagihan, nominal, status, tanggal_bayar, metode_bayar, no_kwitansi) VALUES ('pem_01', 'snt_01', '2026-07-01', 'SPP Juli 2026', 1850000, 'LUNAS', '2026-07-05', 'Virtual Account BSI', 'KW-202607-0041') ON CONFLICT (id) DO NOTHING");

    await client.query("INSERT INTO pengumuman (id, judul, isi, tanggal, kategori, ditujukan_ke, is_pinned, created_by) VALUES ('pgm_01', 'Jadwal Kunjungan Wali Santri', 'Assalamualaikum Wr.Wb.', '2026-07-22', 'Kunjungan', 'Semua Wali', true, 'Sekretariat') ON CONFLICT (id) DO NOTHING");

    console.log('✓ Initial data seeded with passwords');
  } finally {
    client.release();
    await pool.end();
  }
}

seed().catch(err => {
  console.error('Seed failed:', err.message);
  process.exit(1);
});
