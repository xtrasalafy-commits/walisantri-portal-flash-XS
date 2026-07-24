import React from 'react';
import {
  BookOpen,
  Award,
  HeartPulse,
  CreditCard,
  Calendar,
  FileText,
  AlertTriangle,
  UserCheck
} from 'lucide-react';
import { useData } from '../context/DataContext';
import { JuzGrid } from '../components/JuzGrid';

interface DashboardWaliProps {
  onOpenRapor: () => void;
}

export const DashboardWali: React.FC<DashboardWaliProps> = ({ onOpenRapor }) => {
  const { activeSantri, nilaiList, hafalanList, kesehatanList, pembayaranList, pelanggaranPrestasiList } = useData();

  if (!activeSantri) {
    return (
      <div className="p-8 text-center bg-white rounded-2xl border border-slate-200">
        <AlertTriangle className="w-10 h-10 text-amber-500 mx-auto mb-2" />
        <h3 className="font-bold text-slate-800">Tidak ada santri yang terhubung dengan akun ini.</h3>
        <p className="text-xs text-slate-500 mt-1">Harap hubungi Administrator Pondok Pesantren.</p>
      </div>
    );
  }

  const studentNilai = nilaiList.filter((n) => n.santri_id === activeSantri.id);
  const studentHafalan = hafalanList.filter((h) => h.santri_id === activeSantri.id);
  const studentKesehatan = kesehatanList.filter((k) => k.santri_id === activeSantri.id);
  const studentPembayaran = pembayaranList.filter((p) => p.santri_id === activeSantri.id);
  const studentPrestasi = pelanggaranPrestasiList.filter((p) => p.santri_id === activeSantri.id);

  const averageNilai = studentNilai.length > 0
    ? (studentNilai.reduce((acc, curr) => acc + curr.nilai, 0) / studentNilai.length).toFixed(1)
    : '91.5';

  const unpaidBills = studentPembayaran.filter((p) => p.status === 'BELUM BAYAR');

  return (
    <div className="space-y-6 animate-fadeIn">
      
      {/* Hero Santri Card */}
      <div className="relative overflow-hidden bg-gradient-to-r from-emerald-900 via-emerald-800 to-emerald-950 text-white rounded-3xl p-6 sm:p-8 shadow-md border border-emerald-700/50">
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          
          <div className="flex items-center gap-4 sm:gap-6">
            <div className="relative">
              <img
                src={activeSantri.foto_url}
                alt={activeSantri.nama_lengkap}
                className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover border-2 border-amber-400 shadow-lg"
              />
              <span className="absolute -bottom-2 -right-2 bg-emerald-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full border-2 border-emerald-950 flex items-center gap-1">
                <UserCheck className="w-3 h-3" /> {activeSantri.status}
              </span>
            </div>

            <div className="space-y-1">
              <div className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-300 bg-emerald-950/70 px-2.5 py-0.5 rounded-md border border-emerald-700">
                NIS: {activeSantri.nis}
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                {activeSantri.nama_lengkap}
              </h2>
              <p className="text-xs sm:text-sm text-emerald-200">
                {activeSantri.kelas} • {activeSantri.kamar}
              </p>
              <p className="text-xs text-amber-200/90 font-medium">
                {activeSantri.halaqah}
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
            <button
              onClick={onOpenRapor}
              className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-emerald-950 font-extrabold text-xs shadow-md transition-all cursor-pointer"
            >
              <FileText className="w-4 h-4" /> Unduh Rapor Digital
            </button>
          </div>

        </div>

        {/* Decorative Islamic Background Gradient Glow */}
        <div className="absolute top-0 right-0 -mt-8 -mr-8 w-64 h-64 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />
      </div>

      {/* 4 Summary Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Card 1: Hafalan */}
        <div className="bg-white p-5 rounded-2xl border border-emerald-100 shadow-xs hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Progress Hafalan</span>
            <div className="p-2 bg-emerald-50 text-emerald-800 rounded-xl">
              <BookOpen className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-2xl font-extrabold text-slate-900">
              {activeSantri.juz_selesai} <span className="text-xs font-bold text-slate-400">/ 30 Juz</span>
            </div>
            <div className="w-full bg-slate-100 h-2 rounded-full mt-2 overflow-hidden">
              <div
                className="bg-emerald-700 h-full rounded-full transition-all duration-700"
                style={{ width: `${Math.round((activeSantri.juz_selesai / 30) * 100)}%` }}
              />
            </div>
            <p className="text-[11px] text-emerald-700 font-semibold mt-2">
              {Math.round((activeSantri.juz_selesai / 30) * 100)}% dari target kelulusan
            </p>
          </div>
        </div>

        {/* Card 2: Nilai Rata-rata */}
        <div className="bg-white p-5 rounded-2xl border border-emerald-100 shadow-xs hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Rata-rata Akademik</span>
            <div className="p-2 bg-amber-50 text-amber-700 rounded-xl">
              <Award className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-2xl font-extrabold text-slate-900">
              {averageNilai} <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">Mumtaz (A)</span>
            </div>
            <p className="text-[11px] text-slate-500 mt-2">
              Berdasarkan {studentNilai.length} mata pelajaran semester ini
            </p>
          </div>
        </div>

        {/* Card 3: Kesehatan */}
        <div className="bg-white p-5 rounded-2xl border border-emerald-100 shadow-xs hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Kondisi Fisik & UKS</span>
            <div className="p-2 bg-rose-50 text-rose-700 rounded-xl">
              <HeartPulse className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-base font-extrabold text-emerald-800">
              {studentKesehatan[0]?.status_kesehatan || 'Sehat Wal \'Afiat'}
            </div>
            <p className="text-[11px] text-slate-500 mt-1 truncate">
              {studentKesehatan[0]?.diagnosis || 'Tidak ada riwayat sakit aktif'}
            </p>
          </div>
        </div>

        {/* Card 4: Keuangan */}
        <div className="bg-white p-5 rounded-2xl border border-emerald-100 shadow-xs hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Status Syahriyah (SPP)</span>
            <div className="p-2 bg-teal-50 text-teal-700 rounded-xl">
              <CreditCard className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            {unpaidBills.length === 0 ? (
              <div>
                <span className="inline-block text-xs font-extrabold text-emerald-800 bg-emerald-100 px-2.5 py-1 rounded-md">
                  LUNAS
                </span>
                <p className="text-[11px] text-slate-500 mt-1.5">Tidak ada tunggakan pembayaran</p>
              </div>
            ) : (
              <div>
                <span className="inline-block text-xs font-extrabold text-amber-800 bg-amber-100 px-2.5 py-1 rounded-md">
                  {unpaidBills.length} Tagihan Terbuka
                </span>
                <p className="text-[11px] text-rose-600 font-medium mt-1.5">
                  Rp {unpaidBills[0].nominal.toLocaleString('id-ID')}
                </p>
              </div>
            )}
          </div>
        </div>

      </div>

      {/* Interactive 30 Juz Visual Grid */}
      <JuzGrid santri={activeSantri} />

      {/* Two Column Layout: Latest Tahfidz + Latest Clinic & Behavior */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Latest Tahfidz Setoran */}
        <div className="bg-white p-5 md:p-6 rounded-2xl border border-emerald-100 shadow-xs">
          <div className="flex items-center justify-between pb-4 border-b border-emerald-50">
            <div className="flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-emerald-800" />
              <h3 className="font-bold text-slate-800">Setoran Hafalan Terbaru</h3>
            </div>
            <span className="text-xs font-semibold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full">
              Halaqah Sore
            </span>
          </div>

          <div className="mt-4 space-y-3">
            {studentHafalan.map((h) => (
              <div key={h.id} className="p-3.5 bg-emerald-50/40 rounded-xl border border-emerald-100 text-xs">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h4 className="font-bold text-slate-800">{h.surah}</h4>
                    <p className="text-slate-500 text-[11px]">
                      Ayat {h.ayat_mulai} s.d. {h.ayat_selesai} • Juz {h.juz}
                    </p>
                  </div>
                  <span className="font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded text-[10px]">
                    {h.status}
                  </span>
                </div>
                <p className="mt-2 text-slate-600 italic text-[11px]">"{h.catatan}"</p>
                <div className="mt-2 flex items-center justify-between text-[10px] text-slate-400 border-t border-emerald-100/60 pt-2">
                  <span>Pengampu: {h.ustadz_nama}</span>
                  <span>{h.tanggal}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Latest Prestasi & UKS */}
        <div className="bg-white p-5 md:p-6 rounded-2xl border border-emerald-100 shadow-xs">
          <div className="flex items-center justify-between pb-4 border-b border-emerald-50">
            <div className="flex items-center gap-2">
              <Award className="w-5 h-5 text-amber-600" />
              <h3 className="font-bold text-slate-800">Prestasi & Keteladanan</h3>
            </div>
            <span className="text-xs font-semibold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full">
              Bulan Ini
            </span>
          </div>

          <div className="mt-4 space-y-3">
            {studentPrestasi.map((p) => (
              <div key={p.id} className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 text-xs">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h4 className="font-bold text-slate-800">{p.judul}</h4>
                    <p className="text-[11px] text-slate-500">{p.kategori}</p>
                  </div>
                  <span className={`font-bold px-2 py-0.5 rounded text-[10px] ${
                    p.poin > 0 ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                  }`}>
                    {p.poin > 0 ? `+${p.poin}` : p.poin} Poin
                  </span>
                </div>
                <p className="mt-1.5 text-slate-600 text-[11px]">{p.keterangan}</p>
                <div className="mt-2 flex items-center justify-between text-[10px] text-slate-400">
                  <span>Dicatat oleh: {p.dicatat_oleh}</span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" /> {p.tanggal}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};
