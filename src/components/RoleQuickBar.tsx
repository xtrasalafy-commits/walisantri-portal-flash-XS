import React from 'react';
import { useAuth } from '../context/AuthContext';
import { UserRole } from '../types/database';
import { UserCheck, RefreshCw, KeyRound } from 'lucide-react';
import { useData } from '../context/DataContext';

export const RoleQuickBar: React.FC = () => {
  const { currentRole, switchRole } = useAuth();
  const { resetAllData } = useData();

  const roles: { role: UserRole; label: string; badgeColor: string; title: string }[] = [
    { role: 'wali', label: 'Wali Santri (Utama)', badgeColor: 'bg-emerald-700 text-white', title: 'Hanya melihat data anak sendiri (read-only)' },
    { role: 'admin', label: 'Admin', badgeColor: 'bg-slate-800 text-white', title: 'Kelola master santri & wali' },
    { role: 'ustadz', label: 'Ustadz / Guru', badgeColor: 'bg-teal-700 text-white', title: 'Input nilai & setoran hafalan' },
    { role: 'kesehatan', label: 'Petugas Medis UKS', badgeColor: 'bg-rose-700 text-white', title: 'Input rekam medis santri' },
    { role: 'bendahara', label: 'Bendahara', badgeColor: 'bg-amber-600 text-white', title: 'Input tagihan & verifikasi SPP' },
    { role: 'pimpinan', label: 'Pimpinan / Mudir', badgeColor: 'bg-indigo-700 text-white', title: 'Dashboard rekap eksekutif' }
  ];

  return (
    <div className="no-print bg-slate-900 text-slate-100 border-b border-slate-800 text-xs px-3 py-2">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1 font-bold text-amber-400">
            <KeyRound className="w-3.5 h-3.5" /> Fast Role Switcher (Simulasi Role):
          </span>
          <span className="text-slate-400 hidden sm:inline">Pilih peran pengguna untuk menguji keamanan & izin akses:</span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {roles.map((item) => {
            const isActive = currentRole === item.role;
            return (
              <button
                key={item.role}
                onClick={() => switchRole(item.role)}
                title={item.title}
                className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-all cursor-pointer ${
                  isActive
                    ? `${item.badgeColor} ring-2 ring-amber-400 shadow-sm`
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white'
                }`}
              >
                {isActive && <UserCheck className="w-3 h-3 inline mr-1" />}
                {item.label}
              </button>
            );
          })}

          <button
            onClick={() => {
              if (window.confirm('Reset data simulasi kembali ke kondisi awal pondok?')) {
                resetAllData();
              }
            }}
            title="Reset semua data ke default"
            className="p-1 text-slate-400 hover:text-amber-400 transition-colors ml-2 cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
