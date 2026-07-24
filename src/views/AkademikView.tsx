import React, { useState } from 'react';
import { Award, Plus, FileText } from 'lucide-react';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';

interface AkademikViewProps {
  onOpenRapor: () => void;
}

export const AkademikView: React.FC<AkademikViewProps> = ({ onOpenRapor }) => {
  const { activeSantri, nilaiList, addNilai } = useData();
  const { currentRole } = useAuth();

  const [showAddModal, setShowAddModal] = useState(false);
  const [mapel, setMapel] = useState('Tahfidz Al-Qur\'an & Tajwid');
  const [nilai, setNilai] = useState<number>(95);
  const [semester, setSemester] = useState('Genap 2025/2026');
  const [keterangan, setKeterangan] = useState('Sangat lancar dan bersemangat.');

  const canEdit = ['admin', 'ustadz'].includes(currentRole);

  const studentNilai = nilaiList.filter((n) => n.santri_id === activeSantri?.id);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeSantri) return;

    addNilai({
      santri_id: activeSantri.id,
      mata_pelajaran: mapel,
      nilai: Number(nilai),
      kategori: 'Ujian Akhir Semester',
      semester,
      tanggal: new Date().toISOString().slice(0, 10),
      ustadz_pengampu: 'Ustadz Ahmad Fauzi, Al-Hafidz',
      keterangan,
      huruf_mutu: Number(nilai) >= 90 ? 'A' : 'B'
    });

    setShowAddModal(false);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-emerald-100 shadow-xs">
        <div>
          <h2 className="text-xl font-extrabold text-slate-800 flex items-center gap-2">
            <Award className="w-6 h-6 text-emerald-800" />
            Laporan Nilai Akademik & Dirasah Islamiyah
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Santri: <span className="font-bold text-emerald-800">{activeSantri?.nama_lengkap}</span> ({activeSantri?.kelas})
          </p>
        </div>

        <div className="flex items-center gap-2">
          {canEdit && (
            <button
              onClick={() => setShowAddModal(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs shadow-xs transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" /> Input Nilai Baru
            </button>
          )}
          <button
            onClick={onOpenRapor}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-emerald-950 font-bold text-xs shadow-xs transition-colors cursor-pointer"
          >
            <FileText className="w-4 h-4" /> Unduh Rapor Digital
          </button>
        </div>
      </div>

      {/* Nilai Table */}
      <div className="bg-white rounded-2xl border border-emerald-100 shadow-xs overflow-hidden">
        <div className="p-4 bg-emerald-50/60 border-b border-emerald-100 flex items-center justify-between">
          <span className="text-xs font-bold text-emerald-900 uppercase tracking-wider">
            Daftar Capaian Nilai Semester Genap 2025/2026
          </span>
          <span className="text-xs text-slate-500 font-medium">Standar KKM: 75</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead className="bg-slate-50 text-slate-600 font-bold border-b border-slate-200">
              <tr>
                <th className="py-3 px-4 w-12 text-center">No</th>
                <th className="py-3 px-4">Mata Pelajaran</th>
                <th className="py-3 px-4 w-24 text-center">Nilai Angka</th>
                <th className="py-3 px-4 w-28 text-center">Predikat</th>
                <th className="py-3 px-4">Pengampu & Catatan Perkembangan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {studentNilai.map((item, idx) => (
                <tr key={item.id} className="hover:bg-emerald-50/30 transition-colors">
                  <td className="py-3 px-4 text-center text-slate-400 font-semibold">{idx + 1}</td>
                  <td className="py-3 px-4 font-bold text-slate-800">{item.mata_pelajaran}</td>
                  <td className="py-3 px-4 text-center font-extrabold text-base text-emerald-800">
                    {item.nilai}
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span className="font-bold text-emerald-800 bg-emerald-100 px-2.5 py-1 rounded-full text-[11px]">
                      {item.nilai >= 90 ? 'A (Mumtaz)' : 'B (Jayyid)'}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-slate-600">
                    <p className="text-[11px] italic">"{item.keterangan}"</p>
                    <p className="text-[10px] text-slate-400 mt-0.5 font-medium">{item.ustadz_pengampu}</p>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Input Modal for Ustadz/Admin */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-emerald-200 animate-fadeIn">
            <h3 className="text-base font-extrabold text-slate-800 mb-4">Input Nilai Akademik Santri</h3>
            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Mata Pelajaran</label>
                <select
                  value={mapel}
                  onChange={(e) => setMapel(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-700 bg-white"
                >
                  <option>Tahfidz Al-Qur'an & Tajwid</option>
                  <option>Aqidah & Akhlakul Karimah</option>
                  <option>Bahasa Arab (Nahwu & Shorof)</option>
                  <option>Fiqih Ibadah & Muamalah</option>
                  <option>Hadits Arba'in An-Nawawiyyah</option>
                  <option>Matematika Terpadu</option>
                  <option>Bahasa Inggris Islamiyah</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Nilai Angka (0 - 100)</label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={nilai}
                  onChange={(e) => setNilai(Number(e.target.value))}
                  className="w-full p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-700"
                  required
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Semester</label>
                <input
                  type="text"
                  value={semester}
                  onChange={(e) => setSemester(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-300"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Catatan Evaluasi Guru</label>
                <textarea
                  rows={3}
                  value={keterangan}
                  onChange={(e) => setKeterangan(e.target.value)}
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
                  Simpan Nilai
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
