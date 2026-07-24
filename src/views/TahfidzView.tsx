import React, { useState } from 'react';
import { BookOpen, Plus, CheckCircle2 } from 'lucide-react';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';
import { JuzGrid } from '../components/JuzGrid';

export const TahfidzView: React.FC = () => {
  const { activeSantri, hafalanList, addHafalan } = useData();
  const { currentRole } = useAuth();

  const [showAddModal, setShowAddModal] = useState(false);
  const [surah, setSurah] = useState('Surah An-Nahl (Juz 14)');
  const [juz, setJuz] = useState<number>(14);
  const [ayatMulai, setAyatMulai] = useState<number>(1);
  const [ayatSelesai, setAyatSelesai] = useState<number>(30);
  const [kelancaran, setKelancaran] = useState<number>(95);
  const [tajwid, setTajwid] = useState<number>(94);
  const [makhraj, setMakhraj] = useState<number>(95);
  const [catatan, setCatatan] = useState('Alhamdulillah bacaan tartil dan makhraj sangat fasih.');

  const canEdit = ['admin', 'ustadz'].includes(currentRole);
  const studentHafalan = hafalanList.filter((h) => h.santri_id === activeSantri?.id);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeSantri) return;

    addHafalan({
      santri_id: activeSantri.id,
      ustadz_id: 'usr_ustadz_1',
      ustadz_nama: 'Ustadz Ahmad Fauzi, Al-Hafidz',
      tanggal: new Date().toISOString().slice(0, 10),
      surah,
      juz: Number(juz),
      ayat_mulai: Number(ayatMulai),
      ayat_selesai: Number(ayatSelesai),
      nilai_kelancaran: Number(kelancaran),
      nilai_tajwid: Number(tajwid),
      nilai_makhraj: Number(makhraj),
      status: Number(kelancaran) >= 90 ? 'Lancar (Mumtaz)' : 'Cukup Lancar (Jayyid)',
      catatan
    });

    setShowAddModal(false);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-emerald-100 shadow-xs">
        <div>
          <h2 className="text-xl font-extrabold text-slate-800 flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-emerald-800" />
            Perkembangan Tahfidz Al-Qur'an Santri
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Santri: <span className="font-bold text-emerald-800">{activeSantri?.nama_lengkap}</span> • Pembina: Ustadz Ahmad Fauzi, Al-Hafidz
          </p>
        </div>

        {canEdit && (
          <button
            onClick={() => setShowAddModal(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs shadow-xs transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Input Setoran Hafalan
          </button>
        )}
      </div>

      {/* 30 Juz Visual Grid */}
      {activeSantri && <JuzGrid santri={activeSantri} />}

      {/* Setoran Log Table */}
      <div className="bg-white rounded-2xl border border-emerald-100 shadow-xs overflow-hidden">
        <div className="p-4 bg-emerald-50/60 border-b border-emerald-100 flex items-center justify-between">
          <span className="text-xs font-bold text-emerald-900 uppercase tracking-wider">
            Riwayat Setoran & Evaluasi Musyrif
          </span>
          <span className="text-xs text-slate-500 font-semibold">{studentHafalan.length} Catatan Setoran</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead className="bg-slate-50 text-slate-600 font-bold border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">Tanggal & Surah</th>
                <th className="py-3 px-4 text-center">Juz / Ayat</th>
                <th className="py-3 px-4 text-center">Kelancaran</th>
                <th className="py-3 px-4 text-center">Tajwid & Makhraj</th>
                <th className="py-3 px-4 text-center">Predikat</th>
                <th className="py-3 px-4">Catatan Musyrif Tahfidz</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {studentHafalan.map((item) => (
                <tr key={item.id} className="hover:bg-emerald-50/30 transition-colors">
                  <td className="py-3 px-4">
                    <p className="font-bold text-slate-800">{item.surah}</p>
                    <p className="text-[10px] text-slate-400">{item.tanggal}</p>
                  </td>
                  <td className="py-3 px-4 text-center font-semibold text-slate-700">
                    Juz {item.juz} (Ayat {item.ayat_mulai}-{item.ayat_selesai})
                  </td>
                  <td className="py-3 px-4 text-center font-extrabold text-emerald-800">
                    {item.nilai_kelancaran}
                  </td>
                  <td className="py-3 px-4 text-center font-bold text-slate-700">
                    {item.nilai_tajwid} / {item.nilai_makhraj}
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span className="inline-flex items-center gap-1 font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full text-[10px]">
                      <CheckCircle2 className="w-3 h-3" /> {item.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-slate-600">
                    <p className="text-[11px] italic">"{item.catatan}"</p>
                    <p className="text-[10px] text-slate-400 mt-0.5">{item.ustadz_nama}</p>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Input Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-emerald-200 animate-fadeIn">
            <h3 className="text-base font-extrabold text-slate-800 mb-4">Input Setoran Al-Qur'an Santri</h3>
            <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Nama Surah & Juz</label>
                <input
                  type="text"
                  value={surah}
                  onChange={(e) => setSurah(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-700"
                  required
                />
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Juz</label>
                  <input
                    type="number"
                    min="1"
                    max="30"
                    value={juz}
                    onChange={(e) => setJuz(Number(e.target.value))}
                    className="w-full p-2.5 rounded-xl border border-slate-300"
                    required
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Ayat Mulai</label>
                  <input
                    type="number"
                    value={ayatMulai}
                    onChange={(e) => setAyatMulai(Number(e.target.value))}
                    className="w-full p-2.5 rounded-xl border border-slate-300"
                    required
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Ayat Selesai</label>
                  <input
                    type="number"
                    value={ayatSelesai}
                    onChange={(e) => setAyatSelesai(Number(e.target.value))}
                    className="w-full p-2.5 rounded-xl border border-slate-300"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Kelancaran</label>
                  <input
                    type="number"
                    value={kelancaran}
                    onChange={(e) => setKelancaran(Number(e.target.value))}
                    className="w-full p-2.5 rounded-xl border border-slate-300"
                    required
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Tajwid</label>
                  <input
                    type="number"
                    value={tajwid}
                    onChange={(e) => setTajwid(Number(e.target.value))}
                    className="w-full p-2.5 rounded-xl border border-slate-300"
                    required
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Makhraj</label>
                  <input
                    type="number"
                    value={makhraj}
                    onChange={(e) => setMakhraj(Number(e.target.value))}
                    className="w-full p-2.5 rounded-xl border border-slate-300"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Catatan Musyrif Tahfidz</label>
                <textarea
                  rows={2}
                  value={catatan}
                  onChange={(e) => setCatatan(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-700"
                  required
                />
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-xl text-slate-600 hover:bg-slate-100 font-semibold cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white font-bold cursor-pointer"
                >
                  Simpan Setoran
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
