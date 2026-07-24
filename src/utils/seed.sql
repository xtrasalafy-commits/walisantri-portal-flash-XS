-- Seed function for initial data
CREATE OR REPLACE FUNCTION seed_initial_data()
RETURNS void AS $$
BEGIN
  -- Insert profiles
  INSERT INTO profiles (id, user_id, email, nama_lengkap, role, no_hp, pondok_id, avatar_url, is_active) VALUES
    ('usr_admin', 'usr_admin', 'admin@guediperpustakaan.ponpes.id', 'Ustadz Ridwan Hakim, M.Pd.I', 'admin', '0812-3456-7890', 'arrhman_alfirdaus_01', 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80', true),
    ('usr_ustadz_1', 'usr_ustadz_1', 'ustadz.fauzi@arrhman-alfirdaus.ponpes.id', 'Ustadz Ahmad Fauzi, Al-Hafidz', 'ustadz', '0813-8877-6655', 'arrhman_alfirdaus_01', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80', true),
    ('usr_ustadz_2', 'usr_ustadz_2', 'ustadz.zainuddin@arrhman-alfirdaus.ponpes.id', 'Ustadz Zainuddin Mansur, Lc.', 'ustadz', '0813-9988-1122', 'arrhman_alfirdaus_01', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80', true),
    ('usr_medis', 'usr_medis', 'medis@arrhman-alfirdaus.ponpes.id', 'dr. Nurul Fitriah / Ns. Hendra', 'kesehatan', '0812-9900-3344', 'arrhman_alfirdaus_01', 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&auto=format&fit=crop&q=80', true),
    ('usr_bendahara', 'usr_bendahara', 'bendahara@arrhman-alfirdaus.ponpes.id', 'Ustadzah Maryam Zulaikha, S.E.', 'bendahara', '0812-7766-5544', 'arrhman_alfirdaus_01', 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80', true),
    ('usr_wali_1', 'usr_wali_1', 'wali.budi@gmail.com', 'Bapak Budi Pratama, S.T.', 'wali', '0811-2233-4455', 'arrhman_alfirdaus_01', 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80', true),
    ('usr_pimpinan', 'usr_pimpinan', 'kiai.hasan@arrhman-alfirdaus.ponpes.id', 'K.H. Hasan Abdullah, Lc., M.A.', 'pimpinan', '0811-1122-3344', 'arrhman_alfirdaus_01', 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80', true)
  ON CONFLICT (user_id) DO NOTHING;

  -- Insert wali
  INSERT INTO wali (id, user_id, nama_lengkap, no_hp, alamat, hubungan, email, pekerjaan) VALUES
    ('wali_01', 'usr_wali_1', 'Bapak Budi Pratama, S.T.', '0811-2233-4455', 'Jl.data Kemang Pratama Raya No. 42, Bekasi Selatan', 'Ayah', 'wali.budi@gmail.com', 'Insinyur Sipil'),
    ('wali_02', 'usr_wali_2', 'Ibu Siti Rahmawati, M.Pd.', '0812-3344-5566', 'Jl.data Margonda Raya No. 118, Depok', 'Ibu', 'siti.rahmawati@gmail.com', 'Dosen Universitas'),
    ('wali_03', 'usr_wali_3', 'Bapak Ahmad Fauzan Wijaya', '0813-5566-7788', 'Komplek Santri Indah Hijau Blok C-5, Jakarta Selatan', 'Ayah', 'ahmad.fauzan@gmail.com', 'Wiraswasta')
  ON CONFLICT (id) DO NOTHING;

  -- Insert santri
  INSERT INTO santri (id, nis, nama_lengkap, jenis_kelamin, tanggal_lahir, kelas, kamar, halaqah, wali_id, nama_wali, status, foto_url, juz_selesai, juz_target, golongan_darah, catatan_alergi) VALUES
    ('snt_01', '2024080101', 'Muhammad Rayhan Pratama', 'L', '2011-04-15', 'Kelas 8A - Tahfidz Putra', 'Asrama Umar bin Khattab No. 04', 'Halaqah Imam Asy-Syathibi', 'wali_01', 'Bapak Budi Pratama, S.T.', 'Aktif', 'https://images.unsplash.com/photo-1544717305-2782549b5136?w=200&auto=format&fit=crop&q=80', 14, 30, 'O+', 'Alergi dingin ringan / debu tebal'),
    ('snt_02', '2024080102', 'Ahmad Zaki Mubarak', 'L', '2013-09-22', 'Kelas 7B - Tahfidz Junior', 'Asrama Abu Bakar Ash-Shiddiq No. 02', 'Halaqah Imam Nafi`', 'wali_01', 'Bapak Budi Pratama, S.T.', 'Aktif', 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=200&auto=format&fit=crop&q=80', 7, 30, 'A+', 'Tidak ada alergi'),
    ('snt_03', '2024080103', 'Aisyah Nur Ramadhani', 'P', '2011-08-10', 'Kelas 8 Putri - Tahfidz Intensif', 'Asrama Khadijah Al-Kubra No. 12', 'Halaqah Hafshah binti Umar', 'wali_02', 'Ibu Siti Rahmawati, M.Pd.', 'Aktif', 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80', 18, 30, 'B+', 'Alergi kacang tanah'),
    ('snt_04', '2024080104', 'Faris Al-Ghifari', 'L', '2010-02-18', 'Kelas 9A - Mutatawwir', 'Asrama Ali bin Abi Thalib No. 08', 'Halaqah Imam Asy-Syathibi', 'wali_03', 'Bapak Ahmad Fauzan Wijaya', 'Aktif', 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&auto=format&fit=crop&q=80', 26, 30, 'AB+', null),
    ('snt_05', '2024080105', 'Zahra Humaira Azzahra', 'P', '2012-11-05', 'Kelas 7 Putri - Reguler', 'Asrama Aisyah binti Abu Bakar No. 03', 'Halaqah Ummul Mukminin', 'wali_02', 'Ibu Siti Rahmawati, M.Pd.', 'Aktif', 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=200&auto=format&fit=crop&q=80', 5, 30, 'O+', null),
    ('snt_06', '2024080106', 'Bilal Khalid Al-Farabi', 'L', '2011-06-30', 'Kelas 8B - Dirasah Islamiyah', 'Asrama Khalid bin Walid No. 01', 'Halaqah Imam Ibnu Katsir', 'wali_03', 'Bapak Ahmad Fauzan Wijaya', 'Aktif', 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=200&auto=format&fit=crop&q=80', 11, 30, 'A+', null),
    ('snt_07', '2024080107', 'Nabila Putri Salsabila', 'P', '2010-12-14', 'Kelas 9 Putri - Mutatawwir', 'Asrama Maryam binti Imran No. 07', 'Halaqah Fatimah Az-Zahra', 'wali_02', 'Ibu Siti Rahmawati, M.Pd.', 'Aktif', 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&auto=format&fit=crop&q=80', 29, 30, 'B+', null),
    ('snt_08', '2024080108', 'Hasan Al-Banna Pratama', 'L', '2012-03-25', 'Kelas 7A - Tahfidz Junior', 'Asrama Utsman bin Affan No. 05', 'Halaqah Imam Nafi`', 'wali_01', 'Bapak Budi Pratama, S.T.', 'Aktif', 'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?w=200&auto=format&fit=crop&q=80', 6, 30, 'O+', null),
    ('snt_09', '2024080109', 'Fathimah Azzahra Wijaya', 'P', '2011-01-19', 'Kelas 8 Putri - Tahfidz', 'Asrama Ruqayyah No. 02', 'Halaqah Hafshah binti Umar', 'wali_03', 'Bapak Ahmad Fauzan Wijaya', 'Aktif', 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=200&auto=format&fit=crop&q=80', 16, 30, 'A+', null),
    ('snt_10', '2024080110', 'Rizky Fauzan Al-Anshari', 'L', '2010-07-08', 'Kelas 9B - Tahfidz Putra', 'Asrama Umar bin Khattab No. 06', 'Halaqah Imam Asy-Syathibi', 'wali_03', 'Bapak Ahmad Fauzan Wijaya', 'Aktif', 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=200&auto=format&fit=crop&q=80', 22, 30, 'O+', null)
  ON CONFLICT (id) DO NOTHING;
END;
$$ LANGUAGE plpgsql;
