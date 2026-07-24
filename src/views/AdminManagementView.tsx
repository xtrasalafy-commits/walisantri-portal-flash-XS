import React, { useState } from 'react';
import { Users, ShieldCheck, Database, Key } from 'lucide-react';
import { useData } from '../context/DataContext';

export const AdminManagementView: React.FC = () => {
  const { santris, auditLogs } = useData();
  const [activeTab, setActiveTab] = useState<'master' | 'rls' | 'audit'>('master');

  const rlsPolicies = [
    { table: 'profiles', policy: 'Users can read own profile; Admin has FULL access.', status: 'Active (Secured)' },
    { table: 'santri', policy: 'Wali can SELECT only where santri.wali_id = auth.uid(); Staff can SELECT all.', status: 'Active (Secured)' },
    { table: 'nilai_akademik', policy: 'Ustadz/Admin can INSERT/UPDATE; Wali can SELECT for their own child only.', status: 'Active (Secured)' },
    { table: 'setoran_hafalan', policy: 'Ustadz/Admin can INSERT; Wali can SELECT for their child only.', status: 'Active (Secured)' },
    { table: 'kesehatan', policy: 'Petugas Medis can INSERT/UPDATE; Wali can SELECT own child health record.', status: 'Active (Secured)' },
    { table: 'pembayaran', policy: 'Bendahara can UPDATE status; Wali can SELECT child invoices.', status: 'Active (Secured)' },
    { table: 'audit_log', policy: 'Append-only system table. Accessible to Admin & Pimpinan.', status: 'Active (Secured)' }
  ];

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-emerald-100 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-slate-800 flex items-center gap-2">
            <Users className="w-6 h-6 text-slate-800" />
            Panel Manajemen Admin & Keamanan RLS
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Pengelolaan data induk santri, konfigurasi Row Level Security, dan audit trail sistem
          </p>
        </div>

        <div className="flex bg-slate-100 p-1 rounded-xl text-xs font-bold text-slate-700">
          <button
            onClick={() => setActiveTab('master')}
            className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
              activeTab === 'master' ? 'bg-emerald-800 text-white' : 'hover:bg-slate-200'
            }`}
          >
            Master Santri ({santris.length})
          </button>
          <button
            onClick={() => setActiveTab('rls')}
            className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
              activeTab === 'rls' ? 'bg-emerald-800 text-white' : 'hover:bg-slate-200'
            }`}
          >
            RLS Inspector
          </button>
          <button
            onClick={() => setActiveTab('audit')}
            className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
              activeTab === 'audit' ? 'bg-emerald-800 text-white' : 'hover:bg-slate-200'
            }`}
          >
            Audit Log ({auditLogs.length})
          </button>
        </div>
      </div>

      {/* Tab 1: Master Santri */}
      {activeTab === 'master' && (
        <div className="bg-white rounded-2xl border border-emerald-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead className="bg-slate-50 text-slate-600 font-bold border-b border-slate-200">
                <tr>
                  <th className="py-3 px-4">Santri & Foto</th>
                  <th className="py-3 px-4">NIS</th>
                  <th className="py-3 px-4">Kelas & Halaqah</th>
                  <th className="py-3 px-4">Wali Santri Terdaftar</th>
                  <th className="py-3 px-4 text-center">Capaian Tahfidz</th>
                  <th className="py-3 px-4 text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {santris.map((s) => (
                  <tr key={s.id} className="hover:bg-slate-50 transition-colors">
                    <td className="py-3 px-4 flex items-center gap-3">
                      <img
                        src={s.foto_url}
                        alt={s.nama_lengkap}
                        className="w-9 h-9 rounded-full object-cover border border-slate-200"
                      />
                      <div>
                        <p className="font-bold text-slate-900">{s.nama_lengkap}</p>
                        <p className="text-[10px] text-slate-400">{s.kamar}</p>
                      </div>
                    </td>
                    <td className="py-3 px-4 font-mono font-semibold text-slate-700">{s.nis}</td>
                    <td className="py-3 px-4">
                      <p className="font-semibold text-slate-800">{s.kelas}</p>
                      <p className="text-[10px] text-emerald-800">{s.halaqah}</p>
                    </td>
                    <td className="py-3 px-4 text-slate-700 font-medium">
                      {s.nama_wali || 'Bapak Budi Pratama, S.T.'}
                    </td>
                    <td className="py-3 px-4 text-center font-bold text-emerald-800">
                      {s.juz_selesai} / 30 Juz
                    </td>
                    <td className="py-3 px-4 text-center">
                      <span className="inline-block font-bold text-emerald-800 bg-emerald-100 px-2.5 py-0.5 rounded-full text-[10px]">
                        {s.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 2: RLS Inspector */}
      {activeTab === 'rls' && (
        <div className="bg-white rounded-2xl border border-emerald-100 p-6 shadow-sm space-y-4">
          <div className="flex items-center gap-2 text-emerald-900 font-bold">
            <ShieldCheck className="w-5 h-5 text-emerald-700" />
            <h3>Supabase Row Level Security (RLS) Policies Inspector</h3>
          </div>
          <p className="text-xs text-slate-600">
            Seluruh tabel PostgreSQL diisolasi dengan kebijakan akses ketat per role pengguna untuk mencegah data leakage antar wali santri.
          </p>

          <div className="space-y-3 pt-2">
            {rlsPolicies.map((pol) => (
              <div key={pol.table} className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Database className="w-4 h-4 text-slate-500" />
                    <span className="font-mono font-bold text-slate-900">{pol.table}</span>
                  </div>
                  <p className="text-slate-600 text-[11px]">{pol.policy}</p>
                </div>
                <span className="inline-flex items-center gap-1 font-bold text-emerald-800 bg-emerald-100 px-2.5 py-1 rounded-full text-[10px]">
                  <Key className="w-3 h-3" /> {pol.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 3: Security Audit Logs */}
      {activeTab === 'audit' && (
        <div className="bg-white rounded-2xl border border-emerald-100 shadow-sm overflow-hidden">
          <div className="p-4 bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-800">
            Log Aktivitas & Riwayat Mutasi Data Terenkripsi
          </div>
          <div className="divide-y divide-slate-100">
            {auditLogs.map((log) => (
              <div key={log.id} className="p-4 text-xs hover:bg-slate-50 transition-colors">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-900">{log.user_nama}</span>
                    <span className="font-mono text-[10px] text-amber-800 bg-amber-100 px-1.5 py-0.5 rounded uppercase">
                      {log.aksi}
                    </span>
                    <span className="text-slate-500 text-[11px]">tabel: {log.tabel}</span>
                  </div>
                  <span className="text-[10px] text-slate-400 font-mono">{log.timestamp}</span>
                </div>
                <p className="mt-1 text-slate-700 text-[11px]">{log.deskripsi}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
