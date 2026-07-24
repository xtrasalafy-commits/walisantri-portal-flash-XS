import React, { useState } from 'react';
import {
  Bell,
  BookOpen,
  FileText,
  User,
  ChevronDown,
  CheckCircle2,
  AlertCircle,
  Clock,
  Code2,
  HelpCircle
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';

interface NavbarProps {
  onOpenRapor: () => void;
  onOpenDocs: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenRapor, onOpenDocs }) => {
  const { currentUser, currentRole } = useAuth();
  const { accessibleSantris, activeSantri, setActiveSantriId, notifikasiList, markNotifikasiAsRead } = useData();

  const [showNotifDropdown, setShowNotifDropdown] = useState(false);
  const [showChildDropdown, setShowChildDropdown] = useState(false);

  const unreadNotifs = notifikasiList.filter((n) => !n.dibaca);

  return (
    <header className="no-print sticky top-0 z-40 bg-emerald-900 text-white shadow-md border-b border-emerald-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-18">
          
          {/* Logo & Boarding School Name + Open Source Attribution */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 to-amber-300 flex items-center justify-center text-emerald-950 font-black shadow-md">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-base sm:text-lg tracking-tight text-white">
                  WaliSantri<span className="text-amber-400">Portal</span>
                </span>
                <span className="hidden sm:inline-block text-[10px] font-bold uppercase tracking-wider bg-emerald-800 text-amber-300 px-2 py-0.5 rounded-full border border-emerald-700">
                  Open Source oleh MZF - 2026
                </span>
              </div>
              <p className="text-[11px] text-emerald-200 truncate max-w-[200px] sm:max-w-none">
                Ponpes Al-Hikmah Islamic Boarding School
              </p>
            </div>
          </div>

          {/* Center / Right Section */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Documentation & Source Code Button */}
            <button
              onClick={onOpenDocs}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-800 hover:bg-emerald-700 text-amber-300 font-bold text-xs shadow-xs transition-colors cursor-pointer border border-emerald-700"
              title="Lihat Dokumentasi & Unduh Source Code"
            >
              <Code2 className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Dokumentasi & Source Code</span>
              <HelpCircle className="w-3.5 h-3.5 md:hidden" />
            </button>

            {/* Child Selector Dropdown (Active for Wali Santri) */}
            {currentRole === 'wali' && accessibleSantris.length > 0 && (
              <div className="relative">
                <button
                  onClick={() => setShowChildDropdown(!showChildDropdown)}
                  className="flex items-center gap-2 bg-emerald-800/90 hover:bg-emerald-800 border border-emerald-700/80 px-3 py-1.5 rounded-xl text-xs font-semibold text-white transition-all cursor-pointer"
                >
                  <img
                    src={activeSantri?.foto_url || 'https://images.unsplash.com/photo-1544717305-2782549b5136?w=100'}
                    alt="Santri"
                    className="w-6 h-6 rounded-full object-cover border border-amber-400"
                  />
                  <div className="text-left hidden md:block">
                    <span className="text-[10px] text-emerald-300 block leading-tight">Santri Terpilih</span>
                    <span className="truncate max-w-[140px] block leading-tight font-bold">{activeSantri?.nama_lengkap}</span>
                  </div>
                  <ChevronDown className="w-3.5 h-3.5 text-emerald-300" />
                </button>

                {showChildDropdown && (
                  <div className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-slate-200 py-2 text-slate-800 z-50 animate-fadeIn">
                    <div className="px-3 py-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100">
                      Pilih Ananda Santri:
                    </div>
                    {accessibleSantris.map((s) => (
                      <button
                        key={s.id}
                        onClick={() => {
                          setActiveSantriId(s.id);
                          setShowChildDropdown(false);
                        }}
                        className={`w-full text-left px-3 py-2 flex items-center gap-2.5 hover:bg-emerald-50 transition-colors cursor-pointer ${
                          activeSantri?.id === s.id ? 'bg-emerald-50/90 border-l-4 border-emerald-700' : ''
                        }`}
                      >
                        <img
                          src={s.foto_url}
                          alt={s.nama_lengkap}
                          className="w-8 h-8 rounded-full object-cover border border-slate-200"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-bold text-slate-800 truncate">{s.nama_lengkap}</p>
                          <p className="text-[10px] text-slate-500 truncate">{s.kelas} • NIS: {s.nis}</p>
                        </div>
                        {activeSantri?.id === s.id && <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Quick Report Download / View Button */}
            {activeSantri && (
              <button
                onClick={onOpenRapor}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-emerald-950 font-bold text-xs shadow-sm transition-all cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5" /> Unduh Rapor Digital
              </button>
            )}

            {/* Notification Bell with Badge */}
            <div className="relative">
              <button
                onClick={() => setShowNotifDropdown(!showNotifDropdown)}
                className="relative p-2 rounded-xl bg-emerald-800/80 hover:bg-emerald-800 text-emerald-100 hover:text-white transition-colors cursor-pointer"
                title="Notifikasi Santri"
              >
                <Bell className="w-5 h-5" />
                {unreadNotifs.length > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-rose-500 text-white font-bold text-[10px] rounded-full flex items-center justify-center ring-2 ring-emerald-900 animate-pulse">
                    {unreadNotifs.length}
                  </span>
                )}
              </button>

              {showNotifDropdown && (
                <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-slate-200 py-3 text-slate-800 z-50 animate-fadeIn">
                  <div className="px-4 py-2 flex items-center justify-between border-b border-slate-100">
                    <span className="font-bold text-xs text-slate-800">Notifikasi Perkembangan Santri</span>
                    <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                      {unreadNotifs.length} Belum Dibaca
                    </span>
                  </div>

                  <div className="max-h-72 overflow-y-auto divide-y divide-slate-100">
                    {notifikasiList.slice(0, 5).map((n) => (
                      <div
                        key={n.id}
                        onClick={() => markNotifikasiAsRead(n.id)}
                        className={`p-3.5 hover:bg-slate-50 transition-colors cursor-pointer ${
                          !n.dibaca ? 'bg-emerald-50/50' : ''
                        }`}
                      >
                        <div className="flex items-start gap-2.5">
                          <div className="p-1.5 rounded-lg bg-emerald-100 text-emerald-800 mt-0.5 shrink-0">
                            {n.tipe === 'kesehatan' ? (
                              <AlertCircle className="w-3.5 h-3.5 text-rose-600" />
                            ) : (
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-xs font-bold text-slate-800 leading-snug">{n.judul}</p>
                            <p className="text-[11px] text-slate-600 mt-0.5 line-clamp-2">{n.pesan}</p>
                            <div className="flex items-center gap-1 text-[10px] text-slate-400 mt-1.5">
                              <Clock className="w-3 h-3" />
                              <span>{n.created_at}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="px-4 pt-2 text-center border-t border-slate-100">
                    <button
                      onClick={() => setShowNotifDropdown(false)}
                      className="text-xs text-emerald-800 font-semibold hover:underline"
                    >
                      Tutup Notifikasi
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Current Active User Profile Badge */}
            <div className="flex items-center gap-2 pl-2 border-l border-emerald-800">
              <div className="w-8 h-8 rounded-full bg-amber-400/20 border border-amber-400/40 flex items-center justify-center text-amber-300">
                <User className="w-4 h-4" />
              </div>
              <div className="hidden lg:block text-left">
                <p className="text-xs font-bold leading-tight text-white">{currentUser?.nama_lengkap}</p>
                <span className="text-[10px] text-amber-300 font-medium capitalize">
                  {currentRole === 'wali' ? 'Wali Santri' : currentRole}
                </span>
              </div>
            </div>

          </div>
        </div>
      </div>
    </header>
  );
};
