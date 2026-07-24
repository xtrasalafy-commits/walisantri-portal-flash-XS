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
import { useAuth } from './AuthContext';
import { db } from '../utils/database';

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
  loading: boolean;
  // Actions
  addNilai: (item: Omit<NilaiAkademik, 'id'>) => Promise<void>;
  addHafalan: (item: Omit<SetoranHafalan, 'id'>) => Promise<void>;
  addKesehatan: (item: Omit<Kesehatan, 'id'>) => Promise<void>;
  addPembayaran: (item: Omit<Pembayaran, 'id'>) => Promise<void>;
  updateStatusPembayaran: (id: string, status: 'LUNAS' | 'BELUM BAYAR' | 'MENUNGGU VERIFIKASI') => Promise<void>;
  addPelanggaranPrestasi: (item: Omit<PelanggaranPrestasi, 'id'>) => Promise<void>;
  addPengumuman: (item: Omit<Pengumuman, 'id'>) => Promise<void>;
  markNotifikasiAsRead: (id: string) => Promise<void>;
  addAuditLog: (aksi: AuditLog['aksi'], tabel: string, recordId: string, deskripsi: string) => Promise<void>;
  refreshData: () => Promise<void>;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { currentUser, currentRole, canAccessSantri } = useAuth();

  const [santris, setSantris] = useState<Santri[]>([]);
  const [nilaiList, setNilaiList] = useState<NilaiAkademik[]>([]);
  const [hafalanList, setHafalanList] = useState<SetoranHafalan[]>([]);
  const [kesehatanList, setKesehatanList] = useState<Kesehatan[]>([]);
  const [pembayaranList, setPembayaranList] = useState<Pembayaran[]>([]);
  const [pelanggaranPrestasiList, setPelanggaranPrestasiList] = useState<PelanggaranPrestasi[]>([]);
  const [pengumumanList, setPengumumanList] = useState<Pengumuman[]>([]);
  const [notifikasiList, setNotifikasiList] = useState<Notifikasi[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    if (!currentUser) {
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      let allSantris: Santri[] = [];
      
      if (currentRole === 'wali') {
        const wali = await db.getWaliByUserId(currentUser.user_id);
        if (wali) {
          allSantris = await db.getSantriByWali(wali.id);
        }
      } else {
        allSantris = await db.getAllSantri();
      }
      
      // Load all related data for accessible santris
      const santriIds = allSantris.map(s => s.id);
      
      const [logsResult, semuaPengumumanResult, notifikasiResult] = await Promise.all([
        db.getAllAuditLogs().catch(() => []),
        db.getAllPengumuman().catch(() => []),
        currentRole === 'wali' 
          ? db.getNotifikasiByUser(currentUser.user_id).catch(() => [])
          : Promise.resolve([] as Notifikasi[]),
      ]);

      // For each santri, load their specific data
      const nilaiPromises = santriIds.map(id => db.getNilaiBySantri(id));
      const hafalanPromises = santriIds.map(id => db.getHafalanBySantri(id));
      const kesehatanPromises = santriIds.map(id => db.getKesehatanBySantri(id));
      const pembayaranPromises = santriIds.map(id => db.getPembayaranBySantri(id));
      const pelanggaranPromises = santriIds.map(id => db.getPelanggaranPrestasiBySantri(id));

      const [nilaiResults, hafalanResults, kesehatanResults, pembayaranResults, pelanggaranResults] = await Promise.all([
        Promise.all(nilaiPromises),
        Promise.all(hafalanPromises),
        Promise.all(kesehatanPromises),
        Promise.all(pembayaranPromises),
        Promise.all(pelanggaranPromises),
      ]);

      setSantris(allSantris);
      setNilaiList(nilaiResults.flat());
      setHafalanList(hafalanResults.flat());
      setKesehatanList(kesehatanResults.flat());
      setPembayaranList(pembayaranResults.flat());
      setPelanggaranPrestasiList(pelanggaranResults.flat());
      setPengumumanList(semuaPengumumanResult);
      setNotifikasiList(notifikasiResult);
      setAuditLogs(logsResult);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [currentUser, currentRole]);

  // Accessible santris based on RLS rules
  const accessibleSantris = santris.filter((s) => canAccessSantri(s.wali_id));

  // Active santri selection for parent view
  const [activeSantriId, setActiveSantriId] = useState<string>(() => {
    return accessibleSantris[0]?.id || santris[0]?.id || '';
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

  const addAuditLog = async (aksi: AuditLog['aksi'], tabel: string, recordId: string, deskripsi: string) => {
    const newLog: Omit<AuditLog, 'id'> = {
      user_id: currentUser?.user_id || 'system',
      user_nama: currentUser?.nama_lengkap || 'Pengguna',
      role: currentRole,
      aksi,
      tabel,
      record_id: recordId,
      deskripsi,
      timestamp: new Date().toISOString().slice(0, 19).replace('T', ' ')
    };
    await db.insertAuditLog(newLog);
    setAuditLogs((prev) => [{ id: 'aud_' + Date.now(), ...newLog }, ...prev]);
  };

  const addNilai = async (item: Omit<NilaiAkademik, 'id'>) => {
    const newRecord = await db.insertNilai(item);
    setNilaiList((prev) => [newRecord, ...prev]);
    await addAuditLog('CREATE', 'nilai_akademik', newRecord.id, `Input nilai mapel ${item.mata_pelajaran} (${item.nilai}) untuk santri ID ${item.santri_id}`);
  };

  const addHafalan = async (item: Omit<SetoranHafalan, 'id'>) => {
    const newRecord = await db.insertHafalan(item);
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

    await addAuditLog('CREATE', 'setoran_hafalan', newRecord.id, `Input setoran ${item.surah} (Juz ${item.juz}) santri ID ${item.santri_id}`);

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

  const addKesehatan = async (item: Omit<Kesehatan, 'id'>) => {
    const newRecord = await db.insertKesehatan(item);
    setKesehatanList((prev) => [newRecord, ...prev]);
    await addAuditLog('CREATE', 'kesehatan', newRecord.id, `Input rekam medis ${item.diagnosis} santri ID ${item.santri_id}`);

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

  const addPembayaran = async (item: Omit<Pembayaran, 'id'>) => {
    const newRecord = await db.insertPembayaran(item);
    setPembayaranList((prev) => [newRecord, ...prev]);
    await addAuditLog('CREATE', 'pembayaran', newRecord.id, `Input tagihan ${item.jenis_tagihan} nominal Rp ${item.nominal.toLocaleString('id-ID')}`);
  };

  const updateStatusPembayaran = async (id: string, status: 'LUNAS' | 'BELUM BAYAR' | 'MENUNGGU VERIFIKASI') => {
    const nowFormatted = new Date().toISOString().slice(0, 10);
    const updated = await db.updatePembayaranStatus(
      id, 
      status, 
      status === 'LUNAS' ? nowFormatted : undefined,
      status === 'LUNAS' ? undefined : `KW-${Date.now().toString().slice(-6)}`
    );
    setPembayaranList((prev) =>
      prev.map((p) => {
        if (p.id === id) {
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
    await addAuditLog('VERIFIKASI_BAYAR', 'pembayaran', id, `Verifikasi status pembayaran ID ${id} menjadi ${status}`);
  };

  const addPelanggaranPrestasi = async (item: Omit<PelanggaranPrestasi, 'id'>) => {
    const newRecord = await db.insertPelanggaranPrestasi(item);
    setPelanggaranPrestasiList((prev) => [newRecord, ...prev]);
    await addAuditLog('CREATE', 'pelanggaran_prestasi', newRecord.id, `Pencatatan ${item.jenis}: "${item.judul}" (${item.poin > 0 ? '+' : ''}${item.poin} poin)`);
  };

  const addPengumuman = async (item: Omit<Pengumuman, 'id'>) => {
    const newRecord = await db.insertPengumuman(item);
    setPengumumanList((prev) => [newRecord, ...prev]);
    await addAuditLog('CREATE', 'pengumuman', newRecord.id, `Terbit pengumuman baru: "${item.judul}"`);
  };

  const markNotifikasiAsRead = async (id: string) => {
    await db.markNotifikasiAsRead(id);
    setNotifikasiList((prev) => prev.map((n) => (n.id === id ? { ...n, dibaca: true } : n)));
  };

  const refreshData = async () => {
    await loadData();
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
        loading,
        addNilai,
        addHafalan,
        addKesehatan,
        addPembayaran,
        updateStatusPembayaran,
        addPelanggaranPrestasi,
        addPengumuman,
        markNotifikasiAsRead,
        addAuditLog,
        refreshData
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
