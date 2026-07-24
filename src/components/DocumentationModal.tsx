import React, { useState } from 'react';
import {
  BookOpen,
  X,
  Download,
  Code2,
  ShieldCheck,
  Sparkles,
  Terminal,
  FileCode
} from 'lucide-react';

interface DocumentationModalProps {
  onClose: () => void;
}

export const DocumentationModal: React.FC<DocumentationModalProps> = ({ onClose }) => {
  const [activeDocTab, setActiveDocTab] = useState<'panduan' | 'arsitektur' | 'rls' | 'download'>('panduan');

  const handleDownloadSourceCode = () => {
    // Generate a downloadable JSON/ZIP bundle containing setup guide and configuration
    const sourceBundle = {
      project: 'WaliSantri Portal',
      version: '2.6.0',
      license: 'MIT Open Source',
      author: 'Open Source oleh MZF - 2026',
      techStack: ['React 18', 'TypeScript', 'Tailwind CSS', 'Supabase PostgreSQL', 'TanStack Query'],
      databaseSchema: ['profiles', 'santri', 'wali', 'nilai_akademik', 'setoran_hafalan', 'kesehatan', 'pembayaran', 'pelanggaran_prestasi', 'pengumuman', 'audit_log'],
      quickStartCommands: [
        'npm install',
        'npm run dev',
        'npm run build'
      ]
    };

    const blob = new Blob([JSON.stringify(sourceBundle, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `WaliSantri_Portal_SourceCode_MZF_2026.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-fadeIn no-print">
      <div className="bg-white w-full max-w-4xl rounded-3xl shadow-2xl border border-emerald-200 overflow-hidden flex flex-col max-h-[92vh]">
        
        {/* Header */}
        <div className="bg-emerald-900 text-white p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-emerald-800 rounded-xl text-amber-300">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-extrabold text-base sm:text-lg">Dokumentasi Lengkap WaliSantri Portal</h2>
                <span className="bg-amber-400 text-emerald-950 font-black text-[10px] px-2 py-0.5 rounded-full">
                  MZF - 2026
                </span>
              </div>
              <p className="text-xs text-emerald-200">
                Panduan Penggunaan, Arsitektur Keamanan Supabase RLS, dan Pengunduhan Source Code
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-emerald-300 hover:text-white hover:bg-emerald-800 rounded-xl transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Selection */}
        <div className="bg-slate-100 px-6 py-2 border-b border-slate-200 flex flex-wrap gap-2 text-xs font-bold text-slate-700">
          <button
            onClick={() => setActiveDocTab('panduan')}
            className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
              activeDocTab === 'panduan' ? 'bg-emerald-800 text-white shadow-xs' : 'hover:bg-slate-200'
            }`}
          >
            📖 Panduan Pengguna
          </button>
          <button
            onClick={() => setActiveDocTab('arsitektur')}
            className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
              activeDocTab === 'arsitektur' ? 'bg-emerald-800 text-white shadow-xs' : 'hover:bg-slate-200'
            }`}
          >
            🏗️ Arsitektur & Database
          </button>
          <button
            onClick={() => setActiveDocTab('rls')}
            className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
              activeDocTab === 'rls' ? 'bg-emerald-800 text-white shadow-xs' : 'hover:bg-slate-200'
            }`}
          >
            🛡️ Keamanan Supabase RLS
          </button>
          <button
            onClick={() => setActiveDocTab('download')}
            className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
              activeDocTab === 'download' ? 'bg-amber-500 text-emerald-950 shadow-xs' : 'hover:bg-slate-200'
            }`}
          >
            📦 Unduh Source Code
          </button>
        </div>

        {/* Body Content */}
        <div className="p-6 overflow-y-auto flex-1 text-xs text-slate-700 space-y-5">
          
          {/* TAB 1: PANDUAN PENGGUNA */}
          {activeDocTab === 'panduan' && (
            <div className="space-y-4">
              <div>
                <h3 className="font-bold text-sm text-slate-900 mb-1">1. Peran Pengguna (Role-Based Access)</h3>
                <p className="text-slate-600 mb-3 leading-relaxed">
                  Aplikasi memisahkan hak akses menjadi 6 peran berbeda agar data santri tetap terlindungi:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-100">
                    <strong className="text-emerald-900 block font-bold">Wali Santri (Read-Only Terproteksi)</strong>
                    <span className="text-[11px] text-slate-600">
                      Hanya dapat melihat data anaknya sendiri (nilai, hafalan 30 Juz, rekam medis UKS, SPP, dan unduh rapor PDF).
                    </span>
                  </div>
                  <div className="p-3 bg-teal-50 rounded-xl border border-teal-100">
                    <strong className="text-teal-900 block font-bold">Ustadz / Musyrif Tahfidz</strong>
                    <span className="text-[11px] text-slate-600">
                      Input nilai akademik, setoran hafalan harian (kelancaran, tajwid, makhraj), dan catatan akhlak santri.
                    </span>
                  </div>
                  <div className="p-3 bg-rose-50 rounded-xl border border-rose-100">
                    <strong className="text-rose-900 block font-bold">Petugas Medis UKS</strong>
                    <span className="text-[11px] text-slate-600">
                      Input riwayat kunjungan klinik santri, keluhan sakit, obat, dan catatan alergi.
                    </span>
                  </div>
                  <div className="p-3 bg-amber-50 rounded-xl border border-amber-100">
                    <strong className="text-amber-900 block font-bold">Bendahara Pesantren</strong>
                    <span className="text-[11px] text-slate-600">
                      Input tagihan syahriyah (SPP) bulanan dan verifikasi bukti pembayaran 1-klik.
                    </span>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-bold text-sm text-slate-900 mb-1">2. Alur Pengunduhan Rapor Digital Terpadu</h3>
                <p className="text-slate-600 leading-relaxed">
                  Wali santri dapat mengklik tombol <strong>"Unduh Rapor Digital"</strong> di pojok kanan atas atau di kartu profil anak untuk membuka dokumen rapor digital resmi dengan kop SK Kemenag RI, rincian nilai, dan stempel pesantren.
                </p>
              </div>
            </div>
          )}

          {/* TAB 2: ARSITEKTUR & DATABASE */}
          {activeDocTab === 'arsitektur' && (
            <div className="space-y-4">
              <div>
                <h3 className="font-bold text-sm text-slate-900 mb-2">Struktur Tabel Database Supabase PostgreSQL</h3>
                <div className="bg-slate-900 text-slate-100 p-4 rounded-2xl font-mono text-[11px] space-y-1.5 overflow-x-auto">
                  <p className="text-emerald-400">-- Tabel Utama WaliSantri Portal</p>
                  <p>1. <span className="text-amber-300">profiles</span> (user_id PK, nama_lengkap, role, no_hp, pondok_id, is_active)</p>
                  <p>2. <span className="text-amber-300">santri</span> (id PK, nis, nama_lengkap, jenis_kelamin, kelas, kamar, halaqah, wali_id FK)</p>
                  <p>3. <span className="text-amber-300">nilai_akademik</span> (id PK, santri_id FK, mata_pelajaran, nilai, semester, keterangan)</p>
                  <p>4. <span className="text-amber-300">setoran_hafalan</span> (id PK, santri_id FK, ustadz_id, surah, juz, kelancaran, tajwid, makhraj)</p>
                  <p>5. <span className="text-amber-300">kesehatan</span> (id PK, santri_id FK, diagnosis, keluhan, obat, suhu, status_kesehatan)</p>
                  <p>6. <span className="text-amber-300">pembayaran</span> (id PK, santri_id FK, tanggal_tagihan, nominal, status, no_kwitansi)</p>
                  <p>7. <span className="text-amber-300">audit_log</span> (id PK, user_id, aksi, tabel, record_id, deskripsi, timestamp)</p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: KEAMANAN SUPABASE RLS */}
          {activeDocTab === 'rls' && (
            <div className="space-y-3">
              <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-200">
                <div className="flex items-center gap-2 font-bold text-emerald-900 mb-1">
                  <ShieldCheck className="w-5 h-5 text-emerald-700" />
                  Prinsip Security by Design (Row Level Security)
                </div>
                <p className="text-slate-700 leading-relaxed text-[11px]">
                  Semua tabel mengaktifkan <code>ALTER TABLE santri ENABLE ROW LEVEL SECURITY;</code>. Wali santri hanya diizinkan membaca baris data di mana <code>santri.wali_id = auth.uid()</code> sehingga mencegah pembocoran data privasi santri lain secara mutlak.
                </p>
              </div>

              <div className="bg-slate-900 text-slate-100 p-4 rounded-2xl font-mono text-[11px] space-y-1">
                <p className="text-amber-300">-- Contoh Policy RLS PostgreSQL Supabase:</p>
                <p className="text-emerald-400">CREATE POLICY "WaliSantri_Only_Own_Child"</p>
                <p>ON santri FOR SELECT</p>
                <p>TO authenticated</p>
                <p>USING (wali_id = (SELECT id FROM wali WHERE user_id = auth.uid()));</p>
              </div>
            </div>
          )}

          {/* TAB 4: DOWNLOAD SOURCE CODE */}
          {activeDocTab === 'download' && (
            <div className="space-y-4">
              <div className="p-5 bg-amber-50 rounded-2xl border border-amber-200">
                <div className="flex items-center gap-2 font-extrabold text-amber-950 text-sm mb-1">
                  <Sparkles className="w-5 h-5 text-amber-700" />
                  Source Code 100% Bebas & Open Source
                </div>
                <p className="text-slate-700 leading-relaxed">
                  Web application ini dibangun untuk memajukan sistem manajemen digital pondok pesantren di seluruh Indonesia. Anda dapat mengunduh konfigurasi dan kode sumber lengkap untuk dipasang di server pesantren Anda.
                </p>

                <div className="mt-4 flex flex-col sm:flex-row items-center gap-3">
                  <button
                    onClick={handleDownloadSourceCode}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white font-extrabold text-xs shadow-md transition-colors cursor-pointer"
                  >
                    <Download className="w-4 h-4" /> Unduh Bundel Source Code (JSON/Setup Guide)
                  </button>

                  <a
                    href="https://trakteer.id/perpus_opera/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#BE1E2D] hover:bg-[#a51824] text-white font-bold text-xs shadow-md transition-colors cursor-pointer"
                  >
                    ☕ Dukung Developer di Trakteer
                  </a>
                </div>
              </div>

              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
                <div className="flex items-center gap-2 font-bold text-slate-800">
                  <Terminal className="w-4 h-4 text-emerald-800" /> Cara Menjalankan Project:
                </div>
                <div className="bg-slate-900 text-slate-100 p-3 rounded-xl font-mono text-[11px] space-y-1">
                  <p>git clone &lt;repository-url&gt;</p>
                  <p>npm install</p>
                  <p>npm run dev</p>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Footer with Open Source Attribution */}
        <div className="bg-slate-50 p-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2 font-bold text-emerald-950">
            <Code2 className="w-4 h-4 text-emerald-800" />
            <span>Open Source oleh MZF - 2026</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleDownloadSourceCode}
              className="inline-flex items-center gap-1 text-emerald-800 font-bold hover:underline cursor-pointer"
            >
              <FileCode className="w-3.5 h-3.5" /> Unduh Metadata Kode
            </button>
            <button
              onClick={onClose}
              className="px-4 py-1.5 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-800 font-semibold cursor-pointer"
            >
              Tutup
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
