export type UserRole = 'admin' | 'ustadz' | 'kesehatan' | 'bendahara' | 'wali' | 'pimpinan' | 'superadmin';

export interface UserProfile {
  id: string;
  user_id: string;
  email: string;
  nama_lengkap: string;
  role: UserRole;
  no_hp: string;
  pondok_id: string;
  avatar_url?: string;
  is_active: boolean;
  wali_id?: string; // If role is 'wali'
}

export interface Santri {
  id: string;
  nis: string; // Nomor Induk Santri
  nama_lengkap: string;
  jenis_kelamin: 'L' | 'P';
  tanggal_lahir: string;
  kelas: string; // e.g. "Kelas 8A - Tahfidz Putra"
  kamar: string; // e.g. "Asrama Umar bin Khattab No. 04"
  halaqah: string; // e.g. "Halaqah Imam Asy-Syathibi"
  wali_id: string; // FK to wali / profile
  nama_wali?: string;
  status: 'Aktif' | 'Izin Pulang' | 'Sakit' | 'Alumni';
  foto_url: string;
  juz_selesai: number; // e.g. 12 Juz
  juz_target: number; // e.g. 30 Juz
  golongan_darah?: string;
  catatan_alergi?: string;
}

export interface Wali {
  id: string;
  user_id: string;
  nama_lengkap: string;
  no_hp: string;
  alamat: string;
  hubungan: 'Ayah' | 'Ibu' | 'Wali';
  email: string;
  pekerjaan: string;
}

export interface NilaiAkademik {
  id: string;
  santri_id: string;
  mata_pelajaran: string;
  nilai: number; // 0 - 100
  kategori: 'Ujian Akhir Semester' | 'Ujian Tengah Semester' | 'Tugas Harian' | 'Praktik Ibadah';
  semester: string; // "Genap 2025/2026"
  tanggal: string;
  ustadz_pengampu: string;
  keterangan: string;
  huruf_mutu?: 'A' | 'B' | 'C' | 'D';
}

export interface SetoranHafalan {
  id: string;
  santri_id: string;
  ustadz_id: string;
  ustadz_nama: string;
  tanggal: string;
  surah: string;
  juz: number;
  ayat_mulai: number;
  ayat_selesai: number;
  nilai_kelancaran: number; // 0 - 100
  nilai_tajwid: number; // 0 - 100
  nilai_makhraj: number; // 0 - 100
  status: 'Lancar (Mumtaz)' | 'Cukup Lancar (Jayyid)' | 'Perlu Mengulang (I`adah)';
  catatan: string;
}

export interface Kesehatan {
  id: string;
  santri_id: string;
  tanggal: string;
  jenis_kunjungan: 'Rawat Jalan UKS' | 'Rujukan RS' | 'Pemeriksaan Rutin' | 'Istirahat di Kamar';
  diagnosis: string;
  keluhan: string;
  obat: string;
  suhu_tubuh: string;
  istirahat_hari: number;
  status_kesehatan: 'Sehat' | 'Dalam Perawatan UKS' | 'Pemulihan' | 'Dirujuk ke RS';
  keterangan: string;
  petugas_nama: string;
}

export interface Pembayaran {
  id: string;
  santri_id: string;
  tanggal_tagihan: string;
  jenis_tagihan: string;
  nominal: number;
  status: 'LUNAS' | 'BELUM BAYAR' | 'MENUNGGU VERIFIKASI';
  bukti_url?: string;
  tanggal_bayar?: string;
  metode_bayar?: string;
  no_kwitansi?: string;
}

export interface PelanggaranPrestasi {
  id: string;
  santri_id: string;
  tanggal: string;
  jenis: 'pelanggaran' | 'prestasi';
  kategori: string;
  poin: number; // positive for prestasi (+10), negative or penalty for pelanggaran (-5)
  judul: string;
  keterangan: string;
  dicatat_oleh: string;
}

export interface Pengumuman {
  id: string;
  judul: string;
  isi: string;
  tanggal: string;
  kategori: 'Akademik' | 'Keuangan' | 'Kunjungan' | 'Kesehatan' | 'Tahfidz' | 'Umum';
  ditujukan_ke: string;
  is_pinned: boolean;
  created_by: string;
}

export interface Notifikasi {
  id: string;
  user_id: string;
  santri_id: string;
  judul: string;
  pesan: string;
  tipe: 'kesehatan' | 'keuangan' | 'hafalan' | 'akademik' | 'pengumuman';
  dibaca: boolean;
  created_at: string;
}

export interface AuditLog {
  id: string;
  user_id: string;
  user_nama: string;
  role: UserRole;
  aksi: 'LOGIN' | 'CREATE' | 'UPDATE' | 'DELETE' | 'EXPORT_PDF' | 'VERIFIKASI_BAYAR' | 'SECURITY_CHECK';
  tabel: string;
  record_id: string;
  deskripsi: string;
  timestamp: string;
}
