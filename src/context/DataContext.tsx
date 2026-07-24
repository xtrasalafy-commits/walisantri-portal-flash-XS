import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Santri,
  NilaiAkademik,
  SetoranHafalan,
  Kesehatan,
  Pembayaran,
  PelanggaranPrestasi,
  Pengumuman,
  Notifikasi,
  AuditLog
} from '../types/database';
import {
  INITIAL_SANTRIS,
  INITIAL_NILAI,
  INITIAL_HAFALAN,
  INITIAL_KESEHATAN,
  INITIAL_PEMBAYARAN,
  INITIAL_PELANGGARAN_PRESTASI,
  INITIAL_PENGUMUMAN,
  INITIAL_NOTIFIKASI,
  INITIAL_AUDIT_LOGS
} from '../services/mockData';
import { useAuth } from './AuthContext';

interface DataContextType {
  santris: Santri[];
  accessibleSantris: Santri[];
  activeSantri: Santri | null;
  setActiveSantriId: (id: string) => void;
  nilaiList: NilaiAkademik[];
  hafalanList: SetoranHafalan[];
  kesehatanList: Kesehatan[];
  pembayaranList: Pembayaran[];
  pelanggaranPrestasiList: PelanggaranPrestasi[];
  pengumumanList: Pengumuman[];
  notifikasiList: Notifikasi[];
  auditLogs: AuditLog[];
  // Actions
  addNilai: (item: Omit<NilaiAkademik, 'id'>) => void;
  addHafalan: (item: Omit<SetoranHafalan, 'id'>) => void;
  addKesehatan: (item: Omit<Kesehatan, 'id'>) => void;
  addPembayaran: (item: Omit<Pembayaran, 'id'>) => void;
  updateStatusPembayaran: (id: string, status: 'LUNAS' | 'BELUM BAYAR' | 'MENUNGGU VERIFIKASI') => void;
  addPelanggaranPrestasi: (item: Omit<PelanggaranPrestasi, 'id'>) => void;
  addPengumuman: (item: Omit<Pengumuman, 'id'>) => void;
  markNotifikasiAsRead: (id: string) => void;
  addAuditLog: (aksi: AuditLog['aksi'], tabel: string, recordId: string, deskripsi: string) => void;
  resetAllData: () => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { currentUser, currentRole, canAccessSantri } = useAuth();

  const [santris, setSantris] = useState<Santri[]>(() => {
    const saved = localStorage.getItem('ws_santris');
    return saved ? JSON.parse(saved) : INITIAL_SANTRIS;
  });

  const [nilaiList, setNilaiList] = useState<NilaiAkademik[]>(() => {
    const saved = localStorage.getItem('ws_nilai');
    return saved ? JSON.parse(saved) : INITIAL_NILAI;
  });

  const [hafalanList, setHafalanList] = useState<SetoranHafalan[]>(() => {
    const saved = localStorage.getItem('ws_hafalan');
    return saved ? JSON.parse(saved) : INITIAL_HAFALAN;
  });

  const [kesehatanList, setKesehatanList] = useState<Kesehatan[]>(() => {
    const saved = localStorage.getItem('ws_kesehatan');
    return saved ? JSON.parse(saved) : INITIAL_KESEHATAN;
  });

  const [pembayaranList, setPembayaranList] = useState<Pembayaran[]>(() => {
    const saved = localStorage.getItem('ws_pembayaran');
    return saved ? JSON.parse(saved) : INITIAL_PEMBAYARAN;
  });

  const [pelanggaranPrestasiList, setPelanggaranPrestasiList] = useState<PelanggaranPrestasi[]>(() => {
    const saved = localStorage.getItem('ws_pelanggaran');
    return saved ? JSON.parse(saved) : INITIAL_PELANGGARAN_PRESTASI;
  });

  const [pengumumanList, setPengumumanList] = useState<Pengumuman[]>(() => {
    const saved = localStorage.getItem('ws_pengumuman');
    return saved ? JSON.parse(saved) : INITIAL_PENGUMUMAN;
  });

  const [notifikasiList, setNotifikasiList] = useState<Notifikasi[]>(() => {
    const saved = localStorage.getItem('ws_notifikasi');
    return saved ? JSON.parse(saved) : INITIAL_NOTIFIKASI;
  });

  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(() => {
    const saved = localStorage.getItem('ws_audit_logs');
    return saved ? JSON.parse(saved) : INITIAL_AUDIT_LOGS;
  });

  // Storage sync
  useEffect(() => {
    localStorage.setItem('ws_santris', JSON.stringify(santris));
  }, [santris]);
  useEffect(() => {
    localStorage.setItem('ws_nilai', JSON.stringify(nilaiList));
  }, [nilaiList]);
  useEffect(() => {
    localStorage.setItem('ws_hafalan', JSON.stringify(hafalanList));
  }, [hafalanList]);
  useEffect(() => {
    localStorage.setItem('ws_kesehatan', JSON.stringify(kesehatanList));
  }, [kesehatanList]);
  useEffect(() => {
    localStorage.setItem('ws_pembayaran', JSON.stringify(pembayaranList));
  }, [pembayaranList]);
  useEffect(() => {
    localStorage.setItem('ws_pelanggaran', JSON.stringify(pelanggaranPrestasiList));
  }, [pelanggaranPrestasiList]);
  useEffect(() => {
    localStorage.setItem('ws_pengumuman', JSON.stringify(pengumumanList));
  }, [pengumumanList]);
  useEffect(() => {
    localStorage.setItem('ws_notifikasi', JSON.stringify(notifikasiList));
  }, [notifikasiList]);
  useEffect(() => {
    localStorage.setItem('ws_audit_logs', JSON.stringify(auditLogs));
  }, [auditLogs]);

  // Accessible santris based on RLS rules
  const accessibleSantris = santris.filter((s) => canAccessSantri(s.wali_id));

  // Active santri selection for parent view
  const [activeSantriId, setActiveSantriId] = useState<string>(() => {
    return accessibleSantris[0]?.id || santris[0]?.id || 'snt_01';
  });

  // Keep activeSantri valid when switching roles
  useEffect(() => {
    if (accessibleSantris.length > 0) {
      const exists = accessibleSantris.some((s) => s.id === activeSantriId);
      if (!exists) {
        setActiveSantriId(accessibleSantris[0].id);
      }
    }
  }, [accessibleSantris, activeSantriId]);

  const activeSantri = santris.find((s) => s.id === activeSantriId) || accessibleSantris[0] || null;

  const addAuditLog = (aksi: AuditLog['aksi'], tabel: string, recordId: string, deskripsi: string) => {
    const now = new Date();
    const formattedDate = now.toISOString().slice(0, 19).replace('T', ' ');
    const newLog: AuditLog = {
      id: 'aud_' + Date.now(),
      user_id: currentUser?.user_id || 'system',
      user_nama: currentUser?.nama_lengkap || 'Pengguna',
      role: currentRole,
      aksi,
      tabel,
      record_id: recordId,
      deskripsi,
      timestamp: formattedDate
    };
    setAuditLogs((prev) => [newLog, ...prev]);
  };

  const addNilai = (item: Omit<NilaiAkademik, 'id'>) => {
    const id = 'nil_' + Date.now();
    const newRecord: NilaiAkademik = { id, ...item };
    setNilaiList((prev) => [newRecord, ...prev]);
    addAuditLog('CREATE', 'nilai_akademik', id, `Input nilai mapel ${item.mata_pelajaran} (${item.nilai}) untuk santri ID ${item.santri_id}`);
  };

  const addHafalan = (item: Omit<SetoranHafalan, 'id'>) => {
    const id = 'haf_' + Date.now();
    const newRecord: SetoranHafalan = { id, ...item };
    setHafalanList((prev) => [newRecord, ...prev]);

    // Also update student's completed Juz count if they advanced
    if (item.juz) {
      setSantris((prev) =>
        prev.map((s) => {
          if (s.id === item.santri_id) {
            return {
              ...s,
              juz_selesai: Math.max(s.juz_selesai, item.juz)
            };
          }
          return s;
        })
      );
    }

    addAuditLog('CREATE', 'setoran_hafalan', id, `Input setoran ${item.surah} (Juz ${item.juz}) santri ID ${item.santri_id}`);

    // Create automatic parent notification
    const newNotif: Notifikasi = {
      id: 'notif_' + Date.now(),
      user_id: 'usr_wali_1',
      santri_id: item.santri_id,
      judul: `Setoran Hafalan Baru: ${item.surah}`,
      pesan: `Alhamdulillah, setoran ${item.surah} ayat ${item.ayat_mulai}-${item.ayat_selesai} telah tercatat dengan predikat ${item.status}.`,
      tipe: 'hafalan',
      dibaca: false,
      created_at: new Date().toISOString().slice(0, 19).replace('T', ' ')
    };
    setNotifikasiList((prev) => [newNotif, ...prev]);
  };

  const addKesehatan = (item: Omit<Kesehatan, 'id'>) => {
    const id = 'kes_' + Date.now();
    const newRecord: Kesehatan = { id, ...item };
    setKesehatanList((prev) => [newRecord, ...prev]);
    addAuditLog('CREATE', 'kesehatan', id, `Input rekam medis ${item.diagnosis} santri ID ${item.santri_id}`);

    // Alert notification to parent
    const newNotif: Notifikasi = {
      id: 'notif_' + Date.now(),
      user_id: 'usr_wali_1',
      santri_id: item.santri_id,
      judul: `Kunjungan UKS: ${item.diagnosis}`,
      pesan: `Informasi Kesehatan: Ananda telah ditangani di UKS oleh ${item.petugas_nama}. Kondisi: ${item.status_kesehatan}.`,
      tipe: 'kesehatan',
      dibaca: false,
      created_at: new Date().toISOString().slice(0, 19).replace('T', ' ')
    };
    setNotifikasiList((prev) => [newNotif, ...prev]);
  };

  const addPembayaran = (item: Omit<Pembayaran, 'id'>) => {
    const id = 'pem_' + Date.now();
    const newRecord: Pembayaran = { id, ...item };
    setPembayaranList((prev) => [newRecord, ...prev]);
    addAuditLog('CREATE', 'pembayaran', id, `Input tagihan ${item.jenis_tagihan} nominal Rp ${item.nominal.toLocaleString('id-ID')}`);
  };

  const updateStatusPembayaran = (id: string, status: 'LUNAS' | 'BELUM BAYAR' | 'MENUNGGU VERIFIKASI') => {
    setPembayaranList((prev) =>
      prev.map((p) => {
        if (p.id === id) {
          const nowFormatted = new Date().toISOString().slice(0, 10);
          return {
            ...p,
            status,
            tanggal_bayar: status === 'LUNAS' ? nowFormatted : p.tanggal_bayar,
            no_kwitansi: status === 'LUNAS' ? p.no_kwitansi || `KW-${Date.now().toString().slice(-6)}` : undefined
          };
        }
        return p;
      })
    );
    addAuditLog('VERIFIKASI_BAYAR', 'pembayaran', id, `Verifikasi status pembayaran ID ${id} menjadi ${status}`);
  };

  const addPelanggaranPrestasi = (item: Omit<PelanggaranPrestasi, 'id'>) => {
    const id = 'plg_' + Date.now();
    const newRecord: PelanggaranPrestasi = { id, ...item };
    setPelanggaranPrestasiList((prev) => [newRecord, ...prev]);
    addAuditLog('CREATE', 'pelanggaran_prestasi', id, `Pencatatan ${item.jenis}: "${item.judul}" (${item.poin > 0 ? '+' : ''}${item.poin} poin)`);
  };

  const addPengumuman = (item: Omit<Pengumuman, 'id'>) => {
    const id = 'pgm_' + Date.now();
    const newRecord: Pengumuman = { id, ...item };
    setPengumumanList((prev) => [newRecord, ...prev]);
    addAuditLog('CREATE', 'pengumuman', id, `Terbit pengumuman baru: "${item.judul}"`);
  };

  const markNotifikasiAsRead = (id: string) => {
    setNotifikasiList((prev) => prev.map((n) => (n.id === id ? { ...n, dibaca: true } : n)));
  };

  const resetAllData = () => {
    setSantris(INITIAL_SANTRIS);
    setNilaiList(INITIAL_NILAI);
    setHafalanList(INITIAL_HAFALAN);
    setKesehatanList(INITIAL_KESEHATAN);
    setPembayaranList(INITIAL_PEMBAYARAN);
    setPelanggaranPrestasiList(INITIAL_PELANGGARAN_PRESTASI);
    setPengumumanList(INITIAL_PENGUMUMAN);
    setNotifikasiList(INITIAL_NOTIFIKASI);
    setAuditLogs(INITIAL_AUDIT_LOGS);
    localStorage.clear();
    addAuditLog('UPDATE', 'system', 'all', 'Reset data simulasi ke data awal pondok');
  };

  return (
    <DataContext.Provider
      value={{
        santris,
        accessibleSantris,
        activeSantri,
        setActiveSantriId,
        nilaiList,
        hafalanList,
        kesehatanList,
        pembayaranList,
        pelanggaranPrestasiList,
        pengumumanList,
        notifikasiList,
        auditLogs,
        addNilai,
        addHafalan,
        addKesehatan,
        addPembayaran,
        updateStatusPembayaran,
        addPelanggaranPrestasi,
        addPengumuman,
        markNotifikasiAsRead,
        addAuditLog,
        resetAllData
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
