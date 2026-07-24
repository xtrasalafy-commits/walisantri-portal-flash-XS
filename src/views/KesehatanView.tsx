import React, { useState } from 'react';
import { HeartPulse, Plus, ShieldCheck, AlertCircle } from 'lucide-react';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';

export const KesehatanView: React.FC = () => {
  const { activeSantri, kesehatanList, addKesehatan } = useData();
  const { currentRole } = useAuth();

  const [showAddModal, setShowAddModal] = useState(false);
  const [diagnosis, setDiagnosis] = useState('Pemeriksaan Rutin & Vitamin Berkala');
  const [keluhan, setKeluhan] = useState('Tidak ada keluhan berarti, pemeriksaan berkala asrama.');
  const [obat, setObat] = useState('Vitamin C 500mg, Madu Habbatussauda');
  const [suhu, setSuhu] = useState('36.6°C');
  const [statusKes, setStatusKes] = useState<'Sehat' | 'Dalam Perawatan UKS' | 'Pemulihan' | 'Dirujuk ke RS'>('Sehat');

  const canEdit = ['admin', 'kesehatan'].includes(currentRole);
  const studentKesehatan = kesehatanList.filter((k) => k.santri_id === activeSantri?.id);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeSantri) return;

    addKesehatan({
      santri_id: activeSantri.id,
      tanggal: new Date().toISOString().slice(0, 10),
      jenis_kunjungan: 'Rawat Jalan UKS',
      diagnosis,
      keluhan,
      obat,
      suhu_tubuh: suhu,
      istirahat_hari: 0,
      status_kesehatan: statusKes,
      keterangan: 'Kondisi ananda dalam pengawasan dokter dan pembina asrama.',
      petugas_nama: 'dr. Nurul Fitriah'
    });

    setShowAddModal(false);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-emerald-100 shadow-sm">
        <div>
          <h2 className="text-xl font-extrabold text-slate-800 flex items-center gap-2">
            <HeartPulse className="w-6 h-6 text-rose-600" />
            Rekam Medis & Klinik Santri Sehat (UKS)
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Santri: <span className="font-bold text-emerald-800">{activeSantri?.nama_lengkap}</span> • Gol. Darah: {activeSantri?.golongan_darah || 'O+'}
          </p>
        </div>

        {canEdit && (
          <button
            onClick={() => setShowAddModal(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-700 hover:bg-rose-800 text-white font-bold text-xs shadow-sm transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Input Rekam Medis UKS
          </button>
        )}
      </div>

      {/* Allergy & Health Summary Banner */}
      <div className="bg-amber-50 rounded-2xl p-4 border border-amber-200 flex items-center gap-3 text-xs text-amber-900">
        <AlertCircle className="w-5 h-5 text-amber-700 shrink-0" />
        <div>
          <span className="font-bold">Catatan Alergi & Riwayat Medis:</span>{' '}
          {activeSantri?.catatan_alergi || 'Tidak ada riwayat alergi berbahaya yang tercatat.'}
        </div>
      </div>

      {/* Medical Visit History */}
      <div className="bg-white rounded-2xl border border-emerald-100 shadow-sm overflow-hidden">
        <div className="p-4 bg-emerald-50/60 border-b border-emerald-100 flex items-center justify-between">
          <span className="text-xs font-bold text-emerald-900 uppercase tracking-wider">
            Riwayat Kunjungan UKS & Penanganan Medis
          </span>
          <span className="text-xs text-slate-500 font-semibold">{studentKesehatan.length} Kunjungan</span>
        </div>

        <div className="divide-y divide-slate-100">
          {studentKesehatan.map((item) => (
            <div key={item.id} className="p-5 hover:bg-emerald-50/20 transition-colors">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-sm text-slate-800">{item.diagnosis}</span>
                  <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-2.5 py-0.5 rounded-full">
                    {item.status_kesehatan}
                  </span>
                </div>
                <div className="text-xs text-slate-500 font-medium">
                  {item.tanggal} • Suhu: <span className="font-bold text-slate-800">{item.suhu_tubuh}</span>
                </div>
              </div>

              <div className="mt-2 text-xs text-slate-600 space-y-1">
                <p><span className="font-semibold text-slate-700">Keluhan:</span> {item.keluhan}</p>
                <p><span className="font-semibold text-slate-700">Obat & Terapi:</span> {item.obat}</p>
                <p className="text-slate-500 italic mt-1">{item.keterangan}</p>
              </div>

              <div className="mt-3 flex items-center justify-between text-[11px] text-slate-400 pt-2 border-t border-slate-100">
                <span className="flex items-center gap-1 text-emerald-800 font-semibold">
                  <ShieldCheck className="w-3.5 h-3.5" /> Ditangani oleh: {item.petugas_nama}
                </span>
                <span>Jenis: {item.jenis_kunjungan}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Input Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-emerald-200 animate-fadeIn">
            <h3 className="text-base font-extrabold text-slate-800 mb-4">Input Rekam Medis UKS</h3>
            <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Diagnosis Medis</label>
                <input
                  type="text"
                  value={diagnosis}
                  onChange={(e) => setDiagnosis(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-rose-600"
                  required
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Keluhan Santri</label>
                <textarea
                  rows={2}
                  value={keluhan}
                  onChange={(e) => setKeluhan(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-300"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Suhu Tubuh</label>
                  <input
                    type="text"
                    value={suhu}
                    onChange={(e) => setSuhu(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-300"
                    required
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Status Kesehatan</label>
                  <select
                    value={statusKes}
                    onChange={(e) => setStatusKes(e.target.value as any)}
                    className="w-full p-2.5 rounded-xl border border-slate-300 bg-white"
                  >
                    <option value="Sehat">Sehat</option>
                    <option value="Dalam Perawatan UKS">Dalam Perawatan UKS</option>
                    <option value="Pemulihan">Pemulihan</option>
                    <option value="Dirujuk ke RS">Dirujuk ke RS</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Obat & Terapi Diberikan</label>
                <input
                  type="text"
                  value={obat}
                  onChange={(e) => setObat(e.target.value)}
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
                  className="px-4 py-2 rounded-xl bg-rose-700 hover:bg-rose-800 text-white font-bold cursor-pointer"
                >
                  Simpan Rekam Medis
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
