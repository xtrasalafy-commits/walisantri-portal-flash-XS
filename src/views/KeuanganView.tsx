import React from 'react';
import { CreditCard, CheckCircle2, Clock, ShieldCheck } from 'lucide-react';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';

export const KeuanganView: React.FC = () => {
  const { activeSantri, pembayaranList, updateStatusPembayaran } = useData();
  const { currentRole } = useAuth();

  const isBendahara = ['admin', 'bendahara'].includes(currentRole);
  const studentPembayaran = pembayaranList.filter((p) => p.santri_id === activeSantri?.id);

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-emerald-100 shadow-sm">
        <div>
          <h2 className="text-xl font-extrabold text-slate-800 flex items-center gap-2">
            <CreditCard className="w-6 h-6 text-teal-700" />
            Keuangan & Syahriyah (SPP) Santri
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Santri: <span className="font-bold text-emerald-800">{activeSantri?.nama_lengkap}</span> • Virtual Account BSI: 9888-{activeSantri?.nis}
          </p>
        </div>

        <div className="p-3 bg-teal-50 rounded-xl border border-teal-200 text-xs text-teal-900 font-semibold">
          Rekening Pesantren: Bank Syariah Indonesia (BSI) No. 7144889901
        </div>
      </div>

      {/* Bill List */}
      <div className="bg-white rounded-2xl border border-emerald-100 shadow-sm overflow-hidden">
        <div className="p-4 bg-emerald-50/60 border-b border-emerald-100 flex items-center justify-between">
          <span className="text-xs font-bold text-emerald-900 uppercase tracking-wider">
            Rincian Tagihan & Status Pembayaran
          </span>
          <span className="text-xs text-slate-500 font-semibold">{studentPembayaran.length} Catatan Tagihan</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead className="bg-slate-50 text-slate-600 font-bold border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">Jenis Tagihan</th>
                <th className="py-3 px-4">Nominal</th>
                <th className="py-3 px-4 text-center">Status</th>
                <th className="py-3 px-4">Kwitansi / Tgl Bayar</th>
                {isBendahara && <th className="py-3 px-4 text-center">Aksi Bendahara</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {studentPembayaran.map((item) => (
                <tr key={item.id} className="hover:bg-emerald-50/30 transition-colors">
                  <td className="py-3 px-4 font-bold text-slate-800">
                    <p>{item.jenis_tagihan}</p>
                    <p className="text-[10px] text-slate-400 font-normal">Tagihan Terbit: {item.tanggal_tagihan}</p>
                  </td>
                  <td className="py-3 px-4 font-extrabold text-sm text-slate-900">
                    Rp {item.nominal.toLocaleString('id-ID')}
                  </td>
                  <td className="py-3 px-4 text-center">
                    {item.status === 'LUNAS' ? (
                      <span className="inline-flex items-center gap-1 font-bold text-emerald-800 bg-emerald-100 px-2.5 py-1 rounded-full text-[11px]">
                        <CheckCircle2 className="w-3.5 h-3.5" /> LUNAS
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 font-bold text-amber-800 bg-amber-100 px-2.5 py-1 rounded-full text-[11px]">
                        <Clock className="w-3.5 h-3.5" /> BELUM BAYAR
                      </span>
                    )}
                  </td>
                  <td className="py-3 px-4 text-slate-600">
                    {item.status === 'LUNAS' ? (
                      <div>
                        <span className="font-bold text-emerald-900">{item.no_kwitansi || 'KW-202607-0041'}</span>
                        <p className="text-[10px] text-slate-400">{item.tanggal_bayar} • {item.metode_bayar || 'Virtual Account BSI'}</p>
                      </div>
                    ) : (
                      <span className="text-slate-400 italic">Menunggu Pembayaran</span>
                    )}
                  </td>
                  {isBendahara && (
                    <td className="py-3 px-4 text-center">
                      {item.status === 'BELUM BAYAR' ? (
                        <button
                          onClick={() => updateStatusPembayaran(item.id, 'LUNAS')}
                          className="px-3 py-1.5 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-[11px] shadow-sm cursor-pointer"
                        >
                          Verifikasi LUNAS
                        </button>
                      ) : (
                        <span className="text-[11px] text-emerald-700 font-semibold inline-flex items-center gap-1">
                          <ShieldCheck className="w-3.5 h-3.5" /> Terverifikasi
                        </span>
                      )}
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
