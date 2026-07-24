-- Database schema for WaliSantri Portal
-- Run this in your Neon database

-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- User profiles (linked to auth.users)
CREATE TABLE IF NOT EXISTS profiles (
  id UUID REFERENCES auth.users(id) PRIMARY KEY,
  user_id TEXT UNIQUE NOT NULL,
  email TEXT UNIQUE NOT NULL,
  nama_lengkap TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('admin', 'ustadz', 'kesehatan', 'bendahara', 'wali', 'pimpinan')),
  no_hp TEXT NOT NULL,
  pondok_id TEXT NOT NULL,
  avatar_url TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Wali (guardians)
CREATE TABLE IF NOT EXISTS wali (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id TEXT REFERENCES profiles(user_id),
  nama_lengkap TEXT NOT NULL,
  no_hp TEXT NOT NULL,
  alamat TEXT NOT NULL,
  hubungan TEXT NOT NULL CHECK (hubungan IN ('Ayah', 'Ibu', 'Wali')),
  email TEXT NOT NULL,
  pekerjaan TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Santri (students)
CREATE TABLE IF NOT EXISTS santri (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  nis TEXT UNIQUE NOT NULL,
  nama_lengkap TEXT NOT NULL,
  jenis_kelamin TEXT NOT NULL CHECK (jenis_kelamin IN ('L', 'P')),
  tanggal_lahir DATE NOT NULL,
  kelas TEXT NOT NULL,
  kamar TEXT NOT NULL,
  halaqah TEXT NOT NULL,
  wali_id UUID REFERENCES wali(id),
  nama_wali TEXT,
  status TEXT NOT NULL DEFAULT 'Aktif' CHECK (status IN ('Aktif', 'Izin Pulang', 'Sakit', 'Alumni')),
  foto_url TEXT,
  juz_selesai INTEGER DEFAULT 0,
  juz_target INTEGER DEFAULT 30,
  golongan_darah TEXT,
  catatan_alergi TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Nilai Akademik (academic scores)
CREATE TABLE IF NOT EXISTS nilai_akademik (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  santri_id UUID REFERENCES santri(id) ON DELETE CASCADE NOT NULL,
  mata_pelajaran TEXT NOT NULL,
  nilai INTEGER NOT NULL CHECK (nilai >= 0 AND nilai <= 100),
  kategori TEXT NOT NULL,
  semester TEXT NOT NULL,
  tanggal DATE NOT NULL,
  ustadz_pengampu TEXT NOT NULL,
  keterangan TEXT,
  huruf_mutu TEXT CHECK (huruf_mutu IN ('A', 'B', 'C', 'D')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Setoran Hafalan (Quran memorization records)
CREATE TABLE IF NOT EXISTS setoran_hafalan (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  santri_id UUID REFERENCES santri(id) ON DELETE CASCADE NOT NULL,
  ustadz_id TEXT NOT NULL,
  ustadz_nama TEXT NOT NULL,
  tanggal DATE NOT NULL,
  surah TEXT NOT NULL,
  juz INTEGER NOT NULL CHECK (juz >= 1 AND juz <= 30),
  ayat_mulai INTEGER NOT NULL,
  ayat_selesai INTEGER NOT NULL,
  nilai_kelancaran INTEGER NOT NULL CHECK (nilai_kelancaran >= 0 AND nilai_kelancaran <= 100),
  nilai_tajwid INTEGER NOT NULL CHECK (nilai_tajwid >= 0 AND nilai_tajwid <= 100),
  nilai_makhraj INTEGER NOT NULL CHECK (nilai_makhraj >= 0 AND nilai_makhraj <= 100),
  status TEXT NOT NULL,
  catatan TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Kesehatan (health records)
CREATE TABLE IF NOT EXISTS kesehatan (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  santri_id UUID REFERENCES santri(id) ON DELETE CASCADE NOT NULL,
  tanggal DATE NOT NULL,
  jenis_kunjungan TEXT NOT NULL,
  diagnosis TEXT NOT NULL,
  keluhan TEXT NOT NULL,
  obat TEXT NOT NULL,
  suhu_tubuh TEXT NOT NULL,
  istirahat_hari INTEGER DEFAULT 0,
  status_kesehatan TEXT NOT NULL,
  keterangan TEXT,
  petugas_nama TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Pembayaran (payments)
CREATE TABLE IF NOT EXISTS pembayaran (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  santri_id UUID REFERENCES santri(id) ON DELETE CASCADE NOT NULL,
  tanggal_tagihan DATE NOT NULL,
  jenis_tagihan TEXT NOT NULL,
  nominal INTEGER NOT NULL,
  status TEXT NOT NULL DEFAULT 'BELUM BAYAR' CHECK (status IN ('LUNAS', 'BELUM BAYAR', 'MENUNGGU VERIFIKASI')),
  bukti_url TEXT,
  tanggal_bayar DATE,
  metode_bayar TEXT,
  no_kwitansi TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- PelanggaranPrestasi (discipline and achievements)
CREATE TABLE IF NOT EXISTS pelanggaran_prestasi (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  santri_id UUID REFERENCES santri(id) ON DELETE CASCADE NOT NULL,
  tanggal DATE NOT NULL,
  jenis TEXT NOT NULL CHECK (jenis IN ('pelanggaran', 'prestasi')),
  kategori TEXT NOT NULL,
  poin INTEGER NOT NULL,
  judul TEXT NOT NULL,
  keterangan TEXT,
  dicatat_oleh TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Pengumuman (announcements)
CREATE TABLE IF NOT EXISTS pengumuman (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  judul TEXT NOT NULL,
  isi TEXT NOT NULL,
  tanggal DATE NOT NULL,
  kategori TEXT NOT NULL CHECK (kategori IN ('Akademik', 'Keuangan', 'Kunjungan', 'Kesehatan', 'Tahfidz', 'Umum')),
  ditujukan_ke TEXT NOT NULL,
  is_pinned BOOLEAN DEFAULT false,
  created_by TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Notifikasi (notifications)
CREATE TABLE IF NOT EXISTS notifikasi (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id TEXT NOT NULL,
  santri_id UUID REFERENCES santri(id) ON DELETE CASCADE,
  judul TEXT NOT NULL,
  pesan TEXT NOT NULL,
  tipe TEXT NOT NULL CHECK (tipe IN ('kesehatan', 'keuangan', 'hafalan', 'akademik', 'pengumuman')),
  dibaca BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Audit Log
CREATE TABLE IF NOT EXISTS audit_log (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id TEXT NOT NULL,
  user_nama TEXT NOT NULL,
  role TEXT NOT NULL,
  aksi TEXT NOT NULL CHECK (aksi IN ('LOGIN', 'CREATE', 'UPDATE', 'DELETE', 'EXPORT_PDF', 'VERIFIKASI_BAYAR', 'SECURITY_CHECK')),
  tabel TEXT NOT NULL,
  record_id TEXT NOT NULL,
  deskripsi TEXT NOT NULL,
  timestamp TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable Row Level Security
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE wali ENABLE ROW LEVEL SECURITY;
ALTER TABLE santri ENABLE ROW LEVEL SECURITY;
ALTER TABLE nilai_akademik ENABLE ROW LEVEL SECURITY;
ALTER TABLE setoran_hafalan ENABLE ROW LEVEL SECURITY;
ALTER TABLE kesehatan ENABLE ROW LEVEL SECURITY;
ALTER TABLE pembayaran ENABLE ROW LEVEL SECURITY;
ALTER TABLE pelanggaran_prestasi ENABLE ROW LEVEL SECURITY;
ALTER TABLE pengumuman ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifikasi ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_log ENABLE ROW LEVEL SECURITY;

-- RLS Policies for profiles
CREATE POLICY "Users can view own profile" ON profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Admin can manage all profiles" ON profiles FOR ALL USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
);

-- RLS Policies for wali
CREATE POLICY "Wali can view own data" ON wali FOR SELECT USING (
  user_id = (SELECT user_id FROM profiles WHERE id = auth.uid())
);
CREATE POLICY "Admin can manage wali" ON wali FOR ALL USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role IN ('admin', 'pimpinan'))
);

-- RLS Policies for santri
CREATE POLICY "Wali can view own children" ON santri FOR SELECT USING (
  wali_id IN (SELECT id FROM wali WHERE user_id = (SELECT user_id FROM profiles WHERE id = auth.uid()))
);
CREATE POLICY "Staff can view all santri" ON santri FOR SELECT USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role IN ('admin', 'ustadz', 'kesehatan', 'bendahara', 'pimpinan'))
);
CREATE POLICY "Admin can manage santri" ON santri FOR ALL USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role IN ('admin', 'pimpinan'))
);

-- RLS Policies for nilai_akademik
CREATE POLICY "Wali can view own child's nilai" ON nilai_akademik FOR SELECT USING (
  santri_id IN (
    SELECT s.id FROM santri s
    JOIN wali w ON s.wali_id = w.id
    WHERE w.user_id = (SELECT user_id FROM profiles WHERE id = auth.uid())
  )
);
CREATE POLICY "Ustadz can manage nilai" ON nilai_akademik FOR ALL USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role IN ('admin', 'ustadz'))
);

-- RLS Policies for setoran_hafalan
CREATE POLICY "Wali can view own child's hafalan" ON setoran_hafalan FOR SELECT USING (
  santri_id IN (
    SELECT s.id FROM santri s
    JOIN wali w ON s.wali_id = w.id
    WHERE w.user_id = (SELECT user_id FROM profiles WHERE id = auth.uid())
  )
);
CREATE POLICY "Ustadz can manage hafalan" ON setoran_hafalan FOR ALL USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role IN ('admin', 'ustadz'))
);

-- RLS Policies for kesehatan
CREATE POLICY "Wali can view own child's health" ON kesehatan FOR SELECT USING (
  santri_id IN (
    SELECT s.id FROM santri s
    JOIN wali w ON s.wali_id = w.id
    WHERE w.user_id = (SELECT user_id FROM profiles WHERE id = auth.uid())
  )
);
CREATE POLICY "Medis can manage kesehatan" ON kesehatan FOR ALL USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role IN ('admin', 'kesehatan'))
);

-- RLS Policies for pembayaran
CREATE POLICY "Wali can view own child's payments" ON pembayaran FOR SELECT USING (
  santri_id IN (
    SELECT s.id FROM santri s
    JOIN wali w ON s.wali_id = w.id
    WHERE w.user_id = (SELECT user_id FROM profiles WHERE id = auth.uid())
  )
);
CREATE POLICY "Bendahara can manage payments" ON pembayaran FOR ALL USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role IN ('admin', 'bendahara'))
);

-- RLS Policies for pelanggaran_prestasi
CREATE POLICY "Wali can view own child's records" ON pelanggaran_prestasi FOR SELECT USING (
  santri_id IN (
    SELECT s.id FROM santri s
    JOIN wali w ON s.wali_id = w.id
    WHERE w.user_id = (SELECT user_id FROM profiles WHERE id = auth.uid())
  )
);
CREATE POLICY "Staff can manage pelanggaran_prestasi" ON pelanggaran_prestasi FOR ALL USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role IN ('admin', 'ustadz'))
);

-- RLS Policies for pengumuman
CREATE POLICY "Everyone can view pengumuman" ON pengumuman FOR SELECT USING (true);
CREATE POLICY "Admin can manage pengumuman" ON pengumuman FOR ALL USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role IN ('admin', 'pimpinan'))
);

-- RLS Policies for notifikasi
CREATE POLICY "Users can view own notifications" ON notifikasi FOR SELECT USING (
  user_id = (SELECT user_id FROM profiles WHERE id = auth.uid())
);
CREATE POLICY "System can create notifications" ON notifikasi FOR INSERT WITH CHECK (true);
CREATE POLICY "Users can update own notifications" ON notifikasi FOR UPDATE USING (
  user_id = (SELECT user_id FROM profiles WHERE id = auth.uid())
);

-- RLS Policies for audit_log
CREATE POLICY "Admin can view audit logs" ON audit_log FOR SELECT USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role IN ('admin', 'pimpinan'))
);
CREATE POLICY "System can create audit logs" ON audit_log FOR INSERT WITH CHECK (true);
