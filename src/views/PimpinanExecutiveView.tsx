import React from 'react';
import { BarChart3, BookOpen, Award, CreditCard, HeartPulse } from 'lucide-react';
import { useData } from '../context/DataContext';

export const PimpinanExecutiveView: React.FC = () => {
  const { santris, nilaiList, pembayaranList } = useData();

  const totalSantri = santris.length;
  const avgJuz = (santris.reduce((acc, curr) => acc + curr.juz_selesai, 0) / totalSantri).toFixed(1);
  const avgNilai = (nilaiList.reduce((acc, curr) => acc + curr.nilai, 0) / (nilaiList.length || 1)).toFixed(1);
  const lunasCount = pembayaranList.filter((p) => p.status === 'LUNAS').length;

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-950 via-emerald-900 to-slate-900 text-white p-6 sm:p-8 rounded-3xl border border-emerald-800 shadow-md">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-amber-400 text-emerald-950 rounded-2xl font-bold">
            <BarChart3 className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight">
              Dashboard Eksekutif Pengasuh & Pimpinan Pesantren
            </h2>
            <p className="text-xs sm:text-sm text-emerald-200 mt-0.5">
              Rekapitulasi komprehensif perkembangan santri, tahfidz Al-Qur'an, dan kesehatan pondok
            </p>
          </div>
        </div>
      </div>

      {/* 4 Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-emerald-100 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Rata-rata Capaian Tahfidz</span>
            <BookOpen className="w-4 h-4 text-emerald-800" />
          </div>
          <div className="text-2xl font-extrabold text-slate-900 mt-2">
            {avgJuz} <span className="text-xs font-bold text-slate-400">Juz / Santri</span>
          </div>
          <p className="text-[11px] text-emerald-700 font-semibold mt-1">48.2% menuju target kelulusan</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-emerald-100 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Rata-rata Akademik</span>
            <Award className="w-4 h-4 text-amber-600" />
          </div>
          <div className="text-2xl font-extrabold text-slate-900 mt-2">
            {avgNilai} <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">Mumtaz</span>
          </div>
          <p className="text-[11px] text-slate-500 mt-1">Dari {nilaiList.length} evaluasi semester ini</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-emerald-100 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Kesehatan Santri</span>
            <HeartPulse className="w-4 h-4 text-rose-600" />
          </div>
          <div className="text-2xl font-extrabold text-emerald-800 mt-2">
            98.5% <span className="text-xs font-bold text-slate-400">Sehat</span>
          </div>
          <p className="text-[11px] text-slate-500 mt-1">Klinik UKS beroperasi normal 24 jam</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-emerald-100 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Realisasi SPP & Syahriyah</span>
            <CreditCard className="w-4 h-4 text-teal-700" />
          </div>
          <div className="text-2xl font-extrabold text-slate-900 mt-2">
            {Math.round((lunasCount / (pembayaranList.length || 1)) * 100)}%
          </div>
          <p className="text-[11px] text-teal-700 font-semibold mt-1">{lunasCount} tagihan lunas terverifikasi</p>
        </div>
      </div>

      {/* Santri Progress Table */}
      <div className="bg-white rounded-2xl border border-emerald-100 shadow-sm overflow-hidden">
        <div className="p-4 bg-emerald-50/60 border-b border-emerald-100 text-xs font-bold text-emerald-900 uppercase">
          Rekapitulasi Santri Seluruh Asrama
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead className="bg-slate-50 text-slate-600 font-bold border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">Nama Santri</th>
                <th className="py-3 px-4">Kelas</th>
                <th className="py-3 px-4 text-center">Tahfidz</th>
                <th className="py-3 px-4">Halaqah</th>
                <th className="py-3 px-4 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {santris.map((s) => (
                <tr key={s.id} className="hover:bg-emerald-50/20">
                  <td className="py-3 px-4 font-bold text-slate-800">{s.nama_lengkap}</td>
                  <td className="py-3 px-4 text-slate-600">{s.kelas}</td>
                  <td className="py-3 px-4 text-center font-extrabold text-emerald-800">
                    {s.juz_selesai} / 30 Juz
                  </td>
                  <td className="py-3 px-4 text-slate-500">{s.halaqah}</td>
                  <td className="py-3 px-4 text-center">
                    <span className="font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded text-[10px]">
                      {s.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
