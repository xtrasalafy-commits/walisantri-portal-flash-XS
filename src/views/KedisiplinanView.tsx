import React, { useState } from 'react';
import { Award, Plus, ShieldAlert, Star } from 'lucide-react';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';

export const KedisiplinanView: React.FC = () => {
  const { activeSantri, pelanggaranPrestasiList, addPelanggaranPrestasi } = useData();
  const { currentRole } = useAuth();

  const [showAddModal, setShowAddModal] = useState(false);
  const [jenis, setJenis] = useState<'prestasi' | 'pelanggaran'>('prestasi');
  const [judul, setJudul] = useState('');
  const [kategori, setKategori] = useState('Musabaqah & Prestasi');
  const [poin, setPoin] = useState<number>(20);
  const [keterangan, setKeterangan] = useState('');

  const canEdit = ['admin', 'ustadz'].includes(currentRole);
  const studentRecords = pelanggaranPrestasiList.filter((p) => p.santri_id === activeSantri?.id);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeSantri) return;

    addPelanggaranPrestasi({
      santri_id: activeSantri.id,
      tanggal: new Date().toISOString().slice(0, 10),
      jenis,
      kategori,
      poin: jenis === 'prestasi' ? Math.abs(poin) : -Math.abs(poin),
      judul,
      keterangan,
      dicatat_oleh: 'Ustadz Ahmad Fauzi, Al-Hafidz'
    });

    setShowAddModal(false);
    setJudul('');
    setKeterangan('');
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-emerald-100 shadow-xs">
        <div>
          <h2 className="text-xl font-extrabold text-slate-800 flex items-center gap-2">
            <Award className="w-6 h-6 text-amber-600" />
            Catatan Prestasi & Kedisiplinan Santri
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Santri: <span className="font-bold text-emerald-800">{activeSantri?.nama_lengkap}</span>
          </p>
        </div>

        {canEdit && (
          <button
            onClick={() => setShowAddModal(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs shadow-xs transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Input Prestasi / Catatan
          </button>
        )}
      </div>

      {/* Record List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {studentRecords.map((item) => {
          const isPrestasi = item.jenis === 'prestasi';
          return (
            <div
              key={item.id}
              className={`p-5 rounded-2xl border transition-all ${
                isPrestasi ? 'bg-emerald-50/50 border-emerald-200' : 'bg-rose-50/40 border-rose-200'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  {isPrestasi ? (
                    <div className="p-2 bg-emerald-100 text-emerald-800 rounded-xl">
                      <Star className="w-4 h-4 fill-emerald-700" />
                    </div>
                  ) : (
                    <div className="p-2 bg-rose-100 text-rose-800 rounded-xl">
                      <ShieldAlert className="w-4 h-4" />
                    </div>
                  )}
                  <div>
                    <span className={`text-[10px] font-bold uppercase tracking-wider ${
                      isPrestasi ? 'text-emerald-800' : 'text-rose-800'
                    }`}>
                      {item.kategori}
                    </span>
                    <h4 className="font-bold text-slate-900 text-sm">{item.judul}</h4>
                  </div>
                </div>

                <span className={`font-extrabold text-xs px-2.5 py-1 rounded-full ${
                  isPrestasi ? 'bg-emerald-200 text-emerald-950' : 'bg-rose-200 text-rose-950'
                }`}>
                  {item.poin > 0 ? `+${item.poin}` : item.poin} Poin
                </span>
              </div>

              <p className="mt-3 text-xs text-slate-700">{item.keterangan}</p>

              <div className="mt-3 pt-2 border-t border-slate-200/60 flex items-center justify-between text-[10px] text-slate-400">
                <span>Pencatat: {item.dicatat_oleh}</span>
                <span>{item.tanggal}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Input Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-emerald-200 animate-fadeIn">
            <h3 className="text-base font-extrabold text-slate-800 mb-4">Input Catatan Prestasi / Karakter</h3>
            <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Jenis Catatan</label>
                <select
                  value={jenis}
                  onChange={(e) => setJenis(e.target.value as any)}
                  className="w-full p-2.5 rounded-xl border border-slate-300 bg-white"
                >
                  <option value="prestasi">Prestasi / Penghargaan (+ Poin Positif)</option>
                  <option value="pelanggaran">Kedisiplinan / Evaluasi (- Poin)</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Judul Catatan</label>
                <input
                  type="text"
                  placeholder="Contoh: Juara 1 Pidato Bahasa Arab"
                  value={judul}
                  onChange={(e) => setJudul(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-700"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Kategori</label>
                  <input
                    type="text"
                    value={kategori}
                    onChange={(e) => setKategori(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-300"
                    required
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Poin</label>
                  <input
                    type="number"
                    value={poin}
                    onChange={(e) => setPoin(Number(e.target.value))}
                    className="w-full p-2.5 rounded-xl border border-slate-300"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Rincian & Keterangan</label>
                <textarea
                  rows={3}
                  value={keterangan}
                  onChange={(e) => setKeterangan(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-300"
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
                  className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold cursor-pointer"
                >
                  Simpan Catatan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
