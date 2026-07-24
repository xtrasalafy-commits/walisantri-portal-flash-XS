import {
  UserProfile,
  Santri,
  Wali,
  NilaiAkademik,
  SetoranHafalan,
  Kesehatan,
  Pembayaran,
  PelanggaranPrestasi,
  Pengumuman,
  Notifikasi,
  AuditLog
} from '../types/database';

export const INITIAL_PROFILES: UserProfile[] = [
  {
    id: 'usr_admin',
    user_id: 'usr_admin',
    email: 'admin@arrhman-alfirdaus.ponpes.id',
    nama_lengkap: 'Ustadz Ridwan Hakim, M.Pd.I',
    role: 'admin',
    no_hp: '0812-3456-7890',
    pondok_id: 'ponpes_alhikmah_01',
    avatar_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    is_active: true
  },
  {
    id: 'usr_ustadz_1',
    user_id: 'usr_ustadz_1',
    email: 'ustadz.fauzi@arrhman-alfirdaus.ponpes.id',
    nama_lengkap: 'Ustadz Ahmad Fauzi, Al-Hafidz',
    role: 'ustadz',
    no_hp: '0813-8877-6655',
    pondok_id: 'ponpes_alhikmah_01',
    avatar_url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    is_active: true
  },
  {
    id: 'usr_ustadz_2',
    user_id: 'usr_ustadz_2',
    email: 'ustadz.zainuddin@arrhman-alfirdaus.ponpes.id',
    nama_lengkap: 'Ustadz Zainuddin Mansur, Lc.',
    role: 'ustadz',
    no_hp: '0813-9988-1122',
    pondok_id: 'ponpes_alhikmah_01',
    avatar_url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    is_active: true
  },
  {
    id: 'usr_medis',
    user_id: 'usr_medis',
    email: 'medis@arrhman-alfirdaus.ponpes.id',
    nama_lengkap: 'dr. Nurul Fitriah / Ns. Hendra',
    role: 'kesehatan',
    no_hp: '0812-9900-3344',
    pondok_id: 'ponpes_alhikmah_01',
    avatar_url: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&auto=format&fit=crop&q=80',
    is_active: true
  },
  {
    id: 'usr_bendahara',
    user_id: 'usr_bendahara',
    email: 'bendahara@arrhman-alfirdaus.ponpes.id',
    nama_lengkap: 'Ustadzah Maryam Zulaikha, S.E.',
    role: 'bendahara',
    no_hp: '0812-7766-5544',
    pondok_id: 'ponpes_alhikmah_01',
    avatar_url: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    is_active: true
  },
  {
    id: 'usr_wali_1',
    user_id: 'usr_wali_1',
    email: 'wali.budi@gmail.com',
    nama_lengkap: 'Bapak Budi Pratama, S.T.',
    role: 'wali',
    no_hp: '0811-2233-4455',
    pondok_id: 'ponpes_alhikmah_01',
    avatar_url: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80',
    is_active: true,
    wali_id: 'wali_01'
  },
  {
    id: 'usr_pimpinan',
    user_id: 'usr_pimpinan',
    email: 'kiai.hasan@arrhman-alfirdaus.ponpes.id',
    nama_lengkap: 'K.H. Hasan Abdullah, Lc., M.A.',
    role: 'pimpinan',
    no_hp: '0811-1122-3344',
    pondok_id: 'ponpes_alhikmah_01',
    avatar_url: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80',
    is_active: true
  }
];

export const INITIAL_WALIS: Wali[] = [
  {
    id: 'wali_01',
    user_id: 'usr_wali_1',
    nama_lengkap: 'Bapak Budi Pratama, S.T.',
    no_hp: '0811-2233-4455',
    alamat: 'Jl. Kemang Pratama Raya No. 42, Bekasi Selatan',
    hubungan: 'Ayah',
    email: 'wali.budi@gmail.com',
    pekerjaan: 'Insinyur Sipil'
  },
  {
    id: 'wali_02',
    user_id: 'usr_wali_2',
    nama_lengkap: 'Ibu Siti Rahmawati, M.Pd.',
    no_hp: '0812-3344-5566',
    alamat: 'Jl. Margonda Raya No. 118, Depok',
    hubungan: 'Ibu',
    email: 'siti.rahmawati@gmail.com',
    pekerjaan: 'Dosen Universitas'
  },
  {
    id: 'wali_03',
    user_id: 'usr_wali_3',
    nama_lengkap: 'Bapak Ahmad Fauzan Wijaya',
    no_hp: '0813-5566-7788',
    alamat: 'Komplek Pondok Indah Hijau Blok C-5, Jakarta Selatan',
    hubungan: 'Ayah',
    email: 'ahmad.fauzan@gmail.com',
    pekerjaan: 'Wiraswasta'
  }
];

export const INITIAL_SANTRIS: Santri[] = [
  {
    id: 'snt_01',
    nis: '2024080101',
    nama_lengkap: 'Muhammad Rayhan Pratama',
    jenis_kelamin: 'L',
    tanggal_lahir: '2011-04-15',
    kelas: 'Kelas 8A - Tahfidz Putra',
    kamar: 'Asrama Umar bin Khattab No. 04',
    halaqah: 'Halaqah Imam Asy-Syathibi',
    wali_id: 'wali_01',
    nama_wali: 'Bapak Budi Pratama, S.T.',
    status: 'Aktif',
    foto_url: 'https://images.unsplash.com/photo-1544717305-2782549b5136?w=200&auto=format&fit=crop&q=80',
    juz_selesai: 14,
    juz_target: 30,
    golongan_darah: 'O+',
    catatan_alergi: 'Alergi dingin ringan / debu tebal'
  },
  {
    id: 'snt_02',
    nis: '2024080102',
    nama_lengkap: 'Ahmad Zaki Mubarak',
    jenis_kelamin: 'L',
    tanggal_lahir: '2013-09-22',
    kelas: 'Kelas 7B - Tahfidz Junior',
    kamar: 'Asrama Abu Bakar Ash-Shiddiq No. 02',
    halaqah: 'Halaqah Imam Nafi`',
    wali_id: 'wali_01',
    nama_wali: 'Bapak Budi Pratama, S.T.',
    status: 'Aktif',
    foto_url: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=200&auto=format&fit=crop&q=80',
    juz_selesai: 7,
    juz_target: 30,
    golongan_darah: 'A+',
    catatan_alergi: 'Tidak ada alergi'
  },
  {
    id: 'snt_03',
    nis: '2024080103',
    nama_lengkap: 'Aisyah Nur Ramadhani',
    jenis_kelamin: 'P',
    tanggal_lahir: '2011-08-10',
    kelas: 'Kelas 8 Putri - Tahfidz Intensif',
    kamar: 'Asrama Khadijah Al-Kubra No. 12',
    halaqah: 'Halaqah Hafshah binti Umar',
    wali_id: 'wali_02',
    nama_wali: 'Ibu Siti Rahmawati, M.Pd.',
    status: 'Aktif',
    foto_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
    juz_selesai: 18,
    juz_target: 30,
    golongan_darah: 'B+',
    catatan_alergi: 'Alergi kacang tanah'
  },
  {
    id: 'snt_04',
    nis: '2024080104',
    nama_lengkap: 'Faris Al-Ghifari',
    jenis_kelamin: 'L',
    tanggal_lahir: '2010-02-18',
    kelas: 'Kelas 9A - Mutatawwir',
    kamar: 'Asrama Ali bin Abi Thalib No. 08',
    halaqah: 'Halaqah Imam Asy-Syathibi',
    wali_id: 'wali_03',
    nama_wali: 'Bapak Ahmad Fauzan Wijaya',
    status: 'Aktif',
    foto_url: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&auto=format&fit=crop&q=80',
    juz_selesai: 26,
    juz_target: 30,
    golongan_darah: 'AB+'
  },
  {
    id: 'snt_05',
    nis: '2024080105',
    nama_lengkap: 'Zahra Humaira Azzahra',
    jenis_kelamin: 'P',
    tanggal_lahir: '2012-11-05',
    kelas: 'Kelas 7 Putri - Reguler',
    kamar: 'Asrama Aisyah binti Abu Bakar No. 03',
    halaqah: 'Halaqah Ummul Mukminin',
    wali_id: 'wali_02',
    nama_wali: 'Ibu Siti Rahmawati, M.Pd.',
    status: 'Aktif',
    foto_url: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=200&auto=format&fit=crop&q=80',
    juz_selesai: 5,
    juz_target: 30,
    golongan_darah: 'O+'
  },
  {
    id: 'snt_06',
    nis: '2024080106',
    nama_lengkap: 'Bilal Khalid Al-Farabi',
    jenis_kelamin: 'L',
    tanggal_lahir: '2011-06-30',
    kelas: 'Kelas 8B - Dirasah Islamiyah',
    kamar: 'Asrama Khalid bin Walid No. 01',
    halaqah: 'Halaqah Imam Ibnu Katsir',
    wali_id: 'wali_03',
    nama_wali: 'Bapak Ahmad Fauzan Wijaya',
    status: 'Aktif',
    foto_url: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=200&auto=format&fit=crop&q=80',
    juz_selesai: 11,
    juz_target: 30,
    golongan_darah: 'A+'
  },
  {
    id: 'snt_07',
    nis: '2024080107',
    nama_lengkap: 'Nabila Putri Salsabila',
    jenis_kelamin: 'P',
    tanggal_lahir: '2010-12-14',
    kelas: 'Kelas 9 Putri - Mutatawwir',
    kamar: 'Asrama Maryam binti Imran No. 07',
    halaqah: 'Halaqah Fatimah Az-Zahra',
    wali_id: 'wali_02',
    nama_wali: 'Ibu Siti Rahmawati, M.Pd.',
    status: 'Aktif',
    foto_url: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&auto=format&fit=crop&q=80',
    juz_selesai: 29,
    juz_target: 30,
    golongan_darah: 'B+'
  },
  {
    id: 'snt_08',
    nis: '2024080108',
    nama_lengkap: 'Hasan Al-Banna Pratama',
    jenis_kelamin: 'L',
    tanggal_lahir: '2012-03-25',
    kelas: 'Kelas 7A - Tahfidz Junior',
    kamar: 'Asrama Utsman bin Affan No. 05',
    halaqah: 'Halaqah Imam Nafi`',
    wali_id: 'wali_01',
    nama_wali: 'Bapak Budi Pratama, S.T.',
    status: 'Aktif',
    foto_url: 'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?w=200&auto=format&fit=crop&q=80',
    juz_selesai: 6,
    juz_target: 30,
    golongan_darah: 'O+'
  },
  {
    id: 'snt_09',
    nis: '2024080109',
    nama_lengkap: 'Fathimah Azzahra Wijaya',
    jenis_kelamin: 'P',
    tanggal_lahir: '2011-01-19',
    kelas: 'Kelas 8 Putri - Tahfidz',
    kamar: 'Asrama Ruqayyah No. 02',
    halaqah: 'Halaqah Hafshah binti Umar',
    wali_id: 'wali_03',
    nama_wali: 'Bapak Ahmad Fauzan Wijaya',
    status: 'Aktif',
    foto_url: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=200&auto=format&fit=crop&q=80',
    juz_selesai: 16,
    juz_target: 30,
    golongan_darah: 'A+'
  },
  {
    id: 'snt_10',
    nis: '2024080110',
    nama_lengkap: 'Rizky Fauzan Al-Anshari',
    jenis_kelamin: 'L',
    tanggal_lahir: '2010-07-08',
    kelas: 'Kelas 9B - Tahfidz Putra',
    kamar: 'Asrama Umar bin Khattab No. 06',
    halaqah: 'Halaqah Imam Asy-Syathibi',
    wali_id: 'wali_03',
    nama_wali: 'Bapak Ahmad Fauzan Wijaya',
    status: 'Aktif',
    foto_url: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=200&auto=format&fit=crop&q=80',
    juz_selesai: 22,
    juz_target: 30,
    golongan_darah: 'O+'
  }
];

export const INITIAL_NILAI: NilaiAkademik[] = [
  {
    id: 'nil_01',
    santri_id: 'snt_01',
    mata_pelajaran: 'Tahfidz Al-Qur\'an & Tajwid',
    nilai: 96,
    kategori: 'Ujian Akhir Semester',
    semester: 'Genap 2025/2026',
    tanggal: '2026-06-18',
    ustadz_pengampu: 'Ustadz Ahmad Fauzi, Al-Hafidz',
    keterangan: 'Makhraj huruf fasih, tajwid sangat baik, muraja\'ah sangat disiplin.',
    huruf_mutu: 'A'
  },
  {
    id: 'nil_02',
    santri_id: 'snt_01',
    mata_pelajaran: 'Aqidah & Akhlakul Karimah',
    nilai: 92,
    kategori: 'Ujian Akhir Semester',
    semester: 'Genap 2025/2026',
    tanggal: '2026-06-19',
    ustadz_pengampu: 'Ustadz Zainuddin Mansur, Lc.',
    keterangan: 'Memahami kitab Aqidatul Awam & beradab mulia di asrama.',
    huruf_mutu: 'A'
  },
  {
    id: 'nil_03',
    santri_id: 'snt_01',
    mata_pelajaran: 'Bahasa Arab (Nahwu & Shorof)',
    nilai: 88,
    kategori: 'Ujian Akhir Semester',
    semester: 'Genap 2025/2026',
    tanggal: '2026-06-20',
    ustadz_pengampu: 'Ustadz Zainuddin Mansur, Lc.',
    keterangan: 'Penguasaan kaidah Jurumiyyah sangat baik, kosa kata percakapan aktif.',
    huruf_mutu: 'A'
  },
  {
    id: 'nil_04',
    santri_id: 'snt_01',
    mata_pelajaran: 'Fiqih Ibadah & Muamalah',
    nilai: 90,
    kategori: 'Ujian Akhir Semester',
    semester: 'Genap 2025/2026',
    tanggal: '2026-06-21',
    ustadz_pengampu: 'Ustadz Ridwan Hakim, M.Pd.I',
    keterangan: 'Praktik shalat jenazah dan manasik haji sangat lancar.',
    huruf_mutu: 'A'
  },
  {
    id: 'nil_05',
    santri_id: 'snt_01',
    mata_pelajaran: 'Hadits Arba\'in An-Nawawiyyah',
    nilai: 94,
    kategori: 'Ujian Akhir Semester',
    semester: 'Genap 2025/2026',
    tanggal: '2026-06-22',
    ustadz_pengampu: 'Ustadz Ahmad Fauzi, Al-Hafidz',
    keterangan: 'Hafal 35 matan hadits beserta terjemah dan faedahnya.',
    huruf_mutu: 'A'
  },
  {
    id: 'nil_06',
    santri_id: 'snt_01',
    mata_pelajaran: 'Matematika Terpadu',
    nilai: 85,
    kategori: 'Ujian Akhir Semester',
    semester: 'Genap 2025/2026',
    tanggal: '2026-06-23',
    ustadz_pengampu: 'Ustadzah Nur Khotimah, S.Pd.',
    keterangan: 'Analisis logika aljabar dan geometri di atas rata-rata kelas.',
    huruf_mutu: 'B'
  },
  {
    id: 'nil_07',
    santri_id: 'snt_01',
    mata_pelajaran: 'Bahasa Inggris Islamiyah',
    nilai: 89,
    kategori: 'Ujian Akhir Semester',
    semester: 'Genap 2025/2026',
    tanggal: '2026-06-24',
    ustadz_pengampu: 'Mr. David Maulana, M.Ed.',
    keterangan: 'Aktif public speaking berbahasa Inggris di muhadharah mingguan.',
    huruf_mutu: 'A'
  },
  // Santri 2
  {
    id: 'nil_08',
    santri_id: 'snt_02',
    mata_pelajaran: 'Tahfidz Al-Qur\'an & Tajwid',
    nilai: 91,
    kategori: 'Ujian Akhir Semester',
    semester: 'Genap 2025/2026',
    tanggal: '2026-06-18',
    ustadz_pengampu: 'Ustadz Ahmad Fauzi, Al-Hafidz',
    keterangan: 'Setoran Juz 7 lancar, terus tingkatkan ketukan mad thabi\'i.',
    huruf_mutu: 'A'
  },
  {
    id: 'nil_09',
    santri_id: 'snt_02',
    mata_pelajaran: 'Bahasa Arab Dasar',
    nilai: 87,
    kategori: 'Ujian Akhir Semester',
    semester: 'Genap 2025/2026',
    tanggal: '2026-06-20',
    ustadz_pengampu: 'Ustadz Zainuddin Mansur, Lc.',
    keterangan: 'Hafalan mufrodat sangat cepat bertambah.',
    huruf_mutu: 'B'
  }
];

export const INITIAL_HAFALAN: SetoranHafalan[] = [
  {
    id: 'haf_01',
    santri_id: 'snt_01',
    ustadz_id: 'usr_ustadz_1',
    ustadz_nama: 'Ustadz Ahmad Fauzi, Al-Hafidz',
    tanggal: '2026-07-23',
    surah: 'Surah Al-Hijr (Juz 14)',
    juz: 14,
    ayat_mulai: 1,
    ayat_selesai: 44,
    nilai_kelancaran: 96,
    nilai_tajwid: 94,
    nilai_makhraj: 95,
    status: 'Lancar (Mumtaz)',
    catatan: 'Alhamdulillah bacaan sangat fasih dan tartil. Tidak ada kesalahan waqaf dan ibtida\'.'
  },
  {
    id: 'haf_02',
    santri_id: 'snt_01',
    ustadz_id: 'usr_ustadz_1',
    ustadz_nama: 'Ustadz Ahmad Fauzi, Al-Hafidz',
    tanggal: '2026-07-21',
    surah: 'Surah Ibrahim (Juz 13)',
    juz: 13,
    ayat_mulai: 28,
    ayat_selesai: 52,
    nilai_kelancaran: 92,
    nilai_tajwid: 90,
    nilai_makhraj: 92,
    status: 'Lancar (Mumtaz)',
    catatan: 'Selesai menuntaskan Surah Ibrahim. Lanjut muraja\'ah sebelum tasmi\'.'
  },
  {
    id: 'haf_03',
    santri_id: 'snt_01',
    ustadz_id: 'usr_ustadz_1',
    ustadz_nama: 'Ustadz Ahmad Fauzi, Al-Hafidz',
    tanggal: '2026-07-18',
    surah: 'Surah Ar-Ra\'d (Juz 13)',
    juz: 13,
    ayat_mulai: 1,
    ayat_selesai: 25,
    nilai_kelancaran: 88,
    nilai_tajwid: 89,
    nilai_makhraj: 90,
    status: 'Cukup Lancar (Jayyid)',
    catatan: 'Perhatikan dengung ikhfa\' aqrab pada ayat 14.'
  },
  {
    id: 'haf_04',
    santri_id: 'snt_02',
    ustadz_id: 'usr_ustadz_1',
    ustadz_nama: 'Ustadz Ahmad Fauzi, Al-Hafidz',
    tanggal: '2026-07-22',
    surah: 'Surah Al-An\'am (Juz 7)',
    juz: 7,
    ayat_mulai: 50,
    ayat_selesai: 80,
    nilai_kelancaran: 94,
    nilai_tajwid: 92,
    nilai_makhraj: 93,
    status: 'Lancar (Mumtaz)',
    catatan: 'MasyaAllah Ananda Zaki sangat fokus dan bersemangat dalam setoran.'
  }
];

export const INITIAL_KESEHATAN: Kesehatan[] = [
  {
    id: 'kes_01',
    santri_id: 'snt_01',
    tanggal: '2026-07-20',
    jenis_kunjungan: 'Rawat Jalan UKS',
    diagnosis: 'Rhinitis Alergi Ringan & Kelelahan Fisik',
    keluhan: 'Hidung tersumbat saat udara malam dingin dan badan agak lemas setelah olahraga sore.',
    obat: 'Cetirizine 1x1 tablet malam, Vitamin C 500mg, Madu Habbatus Sauda Ponpes',
    suhu_tubuh: '36.8°C',
    istirahat_hari: 1,
    status_kesehatan: 'Sehat',
    keterangan: 'Kondisi sudah membaik total, ananda sudah kembali mengikuti halaqah tahfidz seperti biasa.',
    petugas_nama: 'dr. Nurul Fitriah'
  },
  {
    id: 'kes_02',
    santri_id: 'snt_01',
    tanggal: '2026-05-14',
    jenis_kunjungan: 'Pemeriksaan Rutin',
    diagnosis: 'Pemeriksaan Kesehatan Berkala & Pengukuran BMI',
    keluhan: 'Pemeriksaan rutin semester genap. Tidak ada keluhan sakit.',
    obat: 'Multivitamin Sangobion & Minyak Ikan',
    suhu_tubuh: '36.5°C',
    istirahat_hari: 0,
    status_kesehatan: 'Sehat',
    keterangan: 'Tinggi Badan: 158 cm, Berat Badan: 47 kg. Status gizi sangat baik.',
    petugas_nama: 'Ns. Hendra'
  }
];

export const INITIAL_PEMBAYARAN: Pembayaran[] = [
  {
    id: 'pem_01',
    santri_id: 'snt_01',
    tanggal_tagihan: '2026-07-01',
    jenis_tagihan: 'Syahriyah (SPP) & Katering Bulan Juli 2026',
    nominal: 1850000,
    status: 'LUNAS',
    tanggal_bayar: '2026-07-05',
    metode_bayar: 'Virtual Account Bank Syariah Indonesia (BSI)',
    no_kwitansi: 'KW-202607-0041'
  },
  {
    id: 'pem_02',
    santri_id: 'snt_01',
    tanggal_tagihan: '2026-06-01',
    jenis_tagihan: 'Syahriyah (SPP) & Katering Bulan Juni 2026',
    nominal: 1850000,
    status: 'LUNAS',
    tanggal_bayar: '2026-06-03',
    metode_bayar: 'Virtual Account Bank Syariah Indonesia (BSI)',
    no_kwitansi: 'KW-202606-0038'
  },
  {
    id: 'pem_03',
    santri_id: 'snt_01',
    tanggal_tagihan: '2026-08-01',
    jenis_tagihan: 'Syahriyah (SPP) & Katering Bulan Agustus 2026',
    nominal: 1850000,
    status: 'BELUM BAYAR',
    metode_bayar: 'Virtual Account BSI / Mandiri Syariah'
  },
  {
    id: 'pem_04',
    santri_id: 'snt_02',
    tanggal_tagihan: '2026-07-01',
    jenis_tagihan: 'Syahriyah (SPP) & Katering Bulan Juli 2026',
    nominal: 1850000,
    status: 'LUNAS',
    tanggal_bayar: '2026-07-05',
    metode_bayar: 'Virtual Account BSI',
    no_kwitansi: 'KW-202607-0042'
  }
];

export const INITIAL_PELANGGARAN_PRESTASI: PelanggaranPrestasi[] = [
  {
    id: 'plg_01',
    santri_id: 'snt_01',
    tanggal: '2026-07-10',
    jenis: 'prestasi',
    kategori: 'Prestasi Tahfidz & Musabaqah',
    poin: 25,
    judul: 'Juara 1 Musabaqah Hifdzil Qur\'an (MHQ) 10 Juz Antar Pondok Pesantren se-Jawa Barat',
    keterangan: 'Mendapat apresiasi piala dan piagam penghargaan dari Kemenag Wilayah Jawa Barat.',
    dicatat_oleh: 'Ustadz Ahmad Fauzi, Al-Hafidz'
  },
  {
    id: 'plg_02',
    santri_id: 'snt_01',
    tanggal: '2026-06-25',
    jenis: 'prestasi',
    kategori: 'Keteladanan & Akhlak',
    poin: 15,
    judul: 'Santri Teladan Halaqah Bulan Juni 2026',
    keterangan: 'Konsisten hadir paling awal shalat Subuh berjamaah dan memimpin muraja\'ah santri junior.',
    dicatat_oleh: 'Ustadz Ridwan Hakim, M.Pd.I'
  },
  {
    id: 'plg_03',
    santri_id: 'snt_01',
    tanggal: '2026-05-18',
    jenis: 'pelanggaran',
    kategori: 'Kedisiplinan Asrama',
    poin: -5,
    judul: 'Keterlambatan Hadir Halaqah Sore 10 Menit',
    keterangan: 'Terlambat karena membantu piket kebersihan masjid. Telah diberikan nasihat bijak dan ta\'zir membaca 1 juz Al-Qur\'an.',
    dicatat_oleh: 'Ustadz Zainuddin Mansur, Lc.'
  }
];

export const INITIAL_PENGUMUMAN: Pengumuman[] = [
  {
    id: 'pgm_01',
    judul: 'Jadwal Kunjungan Wali Santri & Silaturahmi Bulanan Agustus 2026',
    isi: 'Assalamu\'alaikum Wr. Wb. Diberitahukan kepada seluruh Bapak/Ibu Wali Santri bahwa kunjungan tatap muka (Ziyarah) dibuka pada Ahad, 9 Agustus 2026 pukul 08.30 - 16.00 WIB di Gazebo Utama Pondok Pesantren.',
    tanggal: '2026-07-22',
    kategori: 'Kunjungan',
    ditujukan_ke: 'Semua Wali',
    is_pinned: true,
    created_by: 'Sekretariat Pondok Pesantren Ar-Rahman Al-Firdaus'
  },
  {
    id: 'pgm_02',
    judul: 'Pelaksanaan Tasmi\' Akbar 30 Juz & Wisuda Tahfidz Semester Genap',
    isi: 'Alhamdulillah, santri yang telah menyelesaikan hafalan tasmi\' bil ghaib akan mengikuti Wisuda Tahfidz pada bulan September 2026. Mohon doa restu para asatidz dan wali santri sekalian.',
    tanggal: '2026-07-15',
    kategori: 'Tahfidz',
    ditujukan_ke: 'Semua Wali',
    is_pinned: true,
    created_by: 'Koordinator Tahfidz Al-Qur\'an'
  },
  {
    id: 'pgm_03',
    judul: 'Panduan Pembayaran Syahriyah (SPP) Melalui BSI Virtual Account Otomatis',
    isi: 'Untuk mempermudah rekonsiliasi pembayaran, mohon wali santri menggunakan nomor Virtual Account BSI 9888 + NIS masing-masing santri. Konfirmasi otomatis akan tercatat di sistem WaliSantri Portal.',
    tanggal: '2026-07-01',
    kategori: 'Keuangan',
    ditujukan_ke: 'Semua Wali',
    is_pinned: false,
    created_by: 'Bagian Keuangan Pesantren'
  }
];

export const INITIAL_NOTIFIKASI: Notifikasi[] = [
  {
    id: 'notif_01',
    user_id: 'usr_wali_1',
    santri_id: 'snt_01',
    judul: 'Setoran Hafalan Baru — Surah Al-Hijr Juz 14',
    pesan: 'Alhamdulillah, ananda Muhammad Rayhan Pratama telah menyelesaikan setoran Surah Al-Hijr ayat 1-44 dengan nilai 96 (Mumtaz).',
    tipe: 'hafalan',
    dibaca: false,
    created_at: '2026-07-23 16:45:00'
  },
  {
    id: 'notif_02',
    user_id: 'usr_wali_1',
    santri_id: 'snt_01',
    judul: 'Kunjungan UKS Santri Selesai',
    pesan: 'Pemberitahuan: Ananda Muhammad Rayhan telah diperiksa oleh dr. Nurul Fitriah di UKS untuk flu ringan dan kondisinya kini telah sehat kembali.',
    tipe: 'kesehatan',
    dibaca: true,
    created_at: '2026-07-20 10:15:00'
  },
  {
    id: 'notif_03',
    user_id: 'usr_wali_1',
    santri_id: 'snt_01',
    judul: 'Prestasi Juara 1 MHQ 10 Juz Terdata!',
    pesan: 'Selamat! Prestasi Ananda Muhammad Rayhan meraih Juara 1 MHQ 10 Juz Jawa Barat telah dicatat di buku rekor santri.',
    tipe: 'akademik',
    dibaca: true,
    created_at: '2026-07-10 14:00:00'
  }
];

export const INITIAL_AUDIT_LOGS: AuditLog[] = [
  {
    id: 'aud_01',
    user_id: 'usr_ustadz_1',
    user_nama: 'Ustadz Ahmad Fauzi, Al-Hafidz',
    role: 'ustadz',
    aksi: 'CREATE',
    tabel: 'setoran_hafalan',
    record_id: 'haf_01',
    deskripsi: 'Input setoran hafalan Surah Al-Hijr Juz 14 santri Muhammad Rayhan Pratama (Nilai: 96)',
    timestamp: '2026-07-23 16:45:12'
  },
  {
    id: 'aud_02',
    user_id: 'usr_medis',
    user_nama: 'dr. Nurul Fitriah',
    role: 'kesehatan',
    aksi: 'CREATE',
    tabel: 'kesehatan',
    record_id: 'kes_01',
    deskripsi: 'Input rekam medis kunjungan UKS santri Muhammad Rayhan Pratama (Diagnosis: Rhinitis Alergi)',
    timestamp: '2026-07-20 10:15:40'
  },
  {
    id: 'aud_03',
    user_id: 'usr_bendahara',
    user_nama: 'Ustadzah Maryam Zulaikha, S.E.',
    role: 'bendahara',
    aksi: 'VERIFIKASI_BAYAR',
    tabel: 'pembayaran',
    record_id: 'pem_01',
    deskripsi: 'Verifikasi pelunasan tagihan SPP Juli 2026 santri Muhammad Rayhan Pratama (Rp 1.850.000)',
    timestamp: '2026-07-05 09:30:22'
  },
  {
    id: 'aud_04',
    user_id: 'usr_admin',
    user_nama: 'Ustadz Ridwan Hakim, M.Pd.I',
    role: 'admin',
    aksi: 'SECURITY_CHECK',
    tabel: 'profiles',
    record_id: 'sec_all',
    deskripsi: 'Pemeriksaan integritas Row Level Security (RLS) dan hak akses akun Wali Santri',
    timestamp: '2026-07-01 08:00:00'
  }
];
