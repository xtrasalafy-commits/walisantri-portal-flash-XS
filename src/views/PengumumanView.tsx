import React, { useState } from 'react';
import { Bell, Pin, Plus } from 'lucide-react';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';

export const PengumumanView: React.FC = () => {
  const { pengumumanList, addPengumuman } = useData();
  const { currentRole } = useAuth();

  const [showAddModal, setShowAddModal] = useState(false);
  const [judul, setJudul] = useState('');
  const [isi, setIsi] = useState('');
  const [kategori, setKategori] = useState<'Akademik' | 'Keuangan' | 'Kunjungan' | 'Kesehatan' | 'Tahfidz' | 'Umum'>('Umum');

  const canEdit = ['admin', 'pimpinan'].includes(currentRole);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addPengumuman({
      judul,
      isi,
      tanggal: new Date().toISOString().slice(0, 10),
      kategori,
      ditujukan_ke: 'Semua Wali',
      is_pinned: false,
      created_by: 'Sekretariat Pondok Pesantren'
    });
    setShowAddModal(false);
    setJudul('');
    setIsi('');
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-emerald-100 shadow-sm">
        <div>
          <h2 className="text-xl font-extrabold text-slate-800 flex items-center gap-2">
            <Bell className="w-6 h-6 text-emerald-800" />
            Pengumuman & Surat Edaran Resmi Pondok
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Informasi terkini kegiatan santri, perizinan, dan agenda akademik
          </p>
        </div>

        {canEdit && (
          <button
            onClick={() => setShowAddModal(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs shadow-sm transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Buat Pengumuman Baru
          </button>
        )}
      </div>

      {/* Announcements List */}
      <div className="space-y-4">
        {pengumumanList.map((item) => (
          <div
            key={item.id}
            className={`p-6 rounded-2xl border transition-all ${
              item.is_pinned ? 'bg-amber-50/50 border-amber-200' : 'bg-white border-emerald-100'
            }`}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-emerald-100 text-emerald-900 px-2 py-0.5 rounded">
                    {item.kategori}
                  </span>
                  {item.is_pinned && (
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold text-amber-800 bg-amber-100 px-2 py-0.5 rounded">
                      <Pin className="w-3 h-3" /> Pinned
                    </span>
                  )}
                  <span className="text-xs text-slate-400">{item.tanggal}</span>
                </div>
                <h3 className="text-base font-extrabold text-slate-900 pt-1">{item.judul}</h3>
              </div>
            </div>

            <p className="mt-3 text-xs text-slate-700 leading-relaxed">{item.isi}</p>

            <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] text-slate-400 font-medium">
              Diterbitkan oleh: <span className="text-emerald-900 font-semibold">{item.created_by}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Modal Input */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-emerald-200 animate-fadeIn">
            <h3 className="text-base font-extrabold text-slate-800 mb-4">Terbitkan Pengumuman Resmi</h3>
            <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Judul Pengumuman</label>
                <input
                  type="text"
                  value={judul}
                  onChange={(e) => setJudul(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-700"
                  required
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Kategori</label>
                <select
                  value={kategori}
                  onChange={(e) => setKategori(e.target.value as any)}
                  className="w-full p-2.5 rounded-xl border border-slate-300 bg-white"
                >
                  <option value="Umum">Umum</option>
                  <option value="Akademik">Akademik</option>
                  <option value="Tahfidz">Tahfidz</option>
                  <option value="Kunjungan">Kunjungan</option>
                  <option value="Keuangan">Keuangan</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Isi Pengumuman</label>
                <textarea
                  rows={4}
                  value={isi}
                  onChange={(e) => setIsi(e.target.value)}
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
                  Terbitkan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
