import React from 'react';
import {
  Home,
  BookOpen,
  GraduationCap,
  HeartPulse,
  CreditCard,
  Award,
  Bell,
  Users,
  ShieldCheck,
  BarChart3,
  LogOut,
  Settings
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export type ActiveTabType =
  | 'dashboard'
  | 'akademik'
  | 'tahfidz'
  | 'kesehatan'
  | 'keuangan'
  | 'kedisiplinan'
  | 'pengumuman'
  | 'admin-management'
  | 'superadmin'
  | 'pimpinan-executive';

interface SidebarProps {
  activeTab: ActiveTabType;
  setActiveTab: (tab: ActiveTabType) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const { currentRole, logout } = useAuth();

  const menuItems: { id: ActiveTabType; label: string; icon: React.ComponentType<{ className?: string }>; roles: string[] }[] = [
    { id: 'dashboard', label: 'Ringkasan Santri', icon: Home, roles: ['wali', 'admin', 'ustadz', 'kesehatan', 'bendahara', 'pimpinan', 'superadmin'] },
    { id: 'tahfidz', label: 'Tahfidz Al-Qur\'an', icon: BookOpen, roles: ['wali', 'admin', 'ustadz', 'pimpinan', 'superadmin'] },
    { id: 'akademik', label: 'Nilai & Akademik', icon: GraduationCap, roles: ['wali', 'admin', 'ustadz', 'pimpinan', 'superadmin'] },
    { id: 'kesehatan', label: 'Rekam Medis UKS', icon: HeartPulse, roles: ['wali', 'admin', 'kesehatan', 'pimpinan', 'superadmin'] },
    { id: 'keuangan', label: 'Keuangan & SPP', icon: CreditCard, roles: ['wali', 'admin', 'bendahara', 'pimpinan', 'superadmin'] },
    { id: 'kedisiplinan', label: 'Prestasi & Akhlak', icon: Award, roles: ['wali', 'admin', 'ustadz', 'pimpinan', 'superadmin'] },
    { id: 'pengumuman', label: 'Pengumuman Resmi', icon: Bell, roles: ['wali', 'admin', 'ustadz', 'kesehatan', 'bendahara', 'pimpinan', 'superadmin'] },
    { id: 'admin-management', label: 'Kelola Master', icon: Settings, roles: ['admin', 'superadmin'] },
    { id: 'superadmin', label: 'Super Admin', icon: ShieldCheck, roles: ['superadmin'] },
    { id: 'pimpinan-executive', label: 'Laporan Eksekutif', icon: BarChart3, roles: ['pimpinan', 'admin', 'superadmin'] }
  ];

  const filteredMenu = menuItems.filter((m) => m.roles.includes(currentRole));

  return (
    <aside className="no-print w-full md:w-64 bg-white border-r border-emerald-100 flex flex-col justify-between shrink-0 p-3 sm:p-4">
      <div className="space-y-1">
        <div className="px-3 py-2 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
          Menu Portal
        </div>
        {filteredMenu.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                isActive
                  ? 'bg-emerald-800 text-white shadow-sm font-bold'
                  : 'text-slate-600 hover:bg-emerald-50 hover:text-emerald-900'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-amber-300' : 'text-slate-400'}`} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Security Info & Logout */}
      <div className="pt-4 mt-4 border-t border-slate-100 space-y-3">
        <div className="p-3 bg-emerald-50/70 rounded-xl border border-emerald-100/80 text-[11px] text-emerald-900">
          <div className="flex items-center gap-1.5 font-bold mb-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" /> Neon Database Connected
          </div>
          <p className="text-[10px] text-slate-600 leading-tight">
            Data aktif dari PostgreSQL. Akses wali terisolasi khusus data putra/putri terdaftar.
          </p>
        </div>

        <button
          onClick={logout}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 text-xs font-semibold text-rose-700 bg-rose-50 hover:bg-rose-100 rounded-xl transition-colors cursor-pointer"
        >
          <LogOut className="w-3.5 h-3.5" /> Keluar Akun
        </button>
      </div>
    </aside>
  );
};
