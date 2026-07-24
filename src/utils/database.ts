import { supabase } from './supabase';
import { Santri, NilaiAkademik, SetoranHafalan, Kesehatan, Pembayaran, PelanggaranPrestasi, Pengumuman, Notifikasi, AuditLog, Wali } from '../types/database';

export const db = {
  async getSantriByWali(waliId: string): Promise<Santri[]> {
    const { data, error } = await supabase
      .from('santri')
      .select('*')
      .eq('wali_id', waliId)
      .order('nama_lengkap');
    if (error) throw error;
    return data || [];
  },

  async getAllSantri(): Promise<Santri[]> {
    const { data, error } = await supabase
      .from('santri')
      .select('*')
      .order('nama_lengkap');
    if (error) throw error;
    return data || [];
  },

  async getNilaiBySantri(santriId: string): Promise<NilaiAkademik[]> {
    const { data, error } = await supabase
      .from('nilai_akademik')
      .select('*')
      .eq('santri_id', santriId)
      .order('tanggal', { ascending: false });
    if (error) throw error;
    return data || [];
  },

  async getHafalanBySantri(santriId: string): Promise<SetoranHafalan[]> {
    const { data, error } = await supabase
      .from('setoran_hafalan')
      .select('*')
      .eq('santri_id', santriId)
      .order('tanggal', { ascending: false });
    if (error) throw error;
    return data || [];
  },

  async getKesehatanBySantri(santriId: string): Promise<Kesehatan[]> {
    const { data, error } = await supabase
      .from('kesehatan')
      .select('*')
      .eq('santri_id', santriId)
      .order('tanggal', { ascending: false });
    if (error) throw error;
    return data || [];
  },

  async getPembayaranBySantri(santriId: string): Promise<Pembayaran[]> {
    const { data, error } = await supabase
      .from('pembayaran')
      .select('*')
      .eq('santri_id', santriId)
      .order('tanggal_tagihan', { ascending: false });
    if (error) throw error;
    return data || [];
  },

  async getPelanggaranPrestasiBySantri(santriId: string): Promise<PelanggaranPrestasi[]> {
    const { data, error } = await supabase
      .from('pelanggaran_prestasi')
      .select('*')
      .eq('santri_id', santriId)
      .order('tanggal', { ascending: false });
    if (error) throw error;
    return data || [];
  },

  async getAllPengumuman(): Promise<Pengumuman[]> {
    const { data, error } = await supabase
      .from('pengumuman')
      .select('*')
      .order('is_pinned', { ascending: false })
      .order('tanggal', { ascending: false });
    if (error) throw error;
    return data || [];
  },

  async getNotifikasiByUser(userId: string): Promise<Notifikasi[]> {
    const { data, error } = await supabase
      .from('notifikasi')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });
    if (error) throw error;
    return data || [];
  },

  async getAllAuditLogs(): Promise<AuditLog[]> {
    const { data, error } = await supabase
      .from('audit_log')
      .select('*')
      .order('timestamp', { ascending: false });
    if (error) throw error;
    return data || [];
  },

  async getWaliByUserId(userId: string): Promise<Wali | null> {
    const { data, error } = await supabase
      .from('wali')
      .select('*')
      .eq('user_id', userId)
      .single();
    if (error) return null;
    return data;
  },

  async insertNilai(item: Omit<NilaiAkademik, 'id'>): Promise<NilaiAkademik> {
    const { data, error } = await supabase
      .from('nilai_akademik')
      .insert(item)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async insertHafalan(item: Omit<SetoranHafalan, 'id'>): Promise<SetoranHafalan> {
    const { data, error } = await supabase
      .from('setoran_hafalan')
      .insert(item)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async insertKesehatan(item: Omit<Kesehatan, 'id'>): Promise<Kesehatan> {
    const { data, error } = await supabase
      .from('kesehatan')
      .insert(item)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async insertPembayaran(item: Omit<Pembayaran, 'id'>): Promise<Pembayaran> {
    const { data, error } = await supabase
      .from('pembayaran')
      .insert(item)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async updatePembayaranStatus(id: string, status: Pembayaran['status'], tanggal_bayar?: string, no_kwitansi?: string): Promise<Pembayaran> {
    const updateData: any = { status };
    if (tanggal_bayar) updateData.tanggal_bayar = tanggal_bayar;
    if (no_kwitansi) updateData.no_kwitansi = no_kwitansi;
    
    const { data, error } = await supabase
      .from('pembayaran')
      .update(updateData)
      .eq('id', id)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async insertPelanggaranPrestasi(item: Omit<PelanggaranPrestasi, 'id'>): Promise<PelanggaranPrestasi> {
    const { data, error } = await supabase
      .from('pelanggaran_prestasi')
      .insert(item)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async insertPengumuman(item: Omit<Pengumuman, 'id'>): Promise<Pengumuman> {
    const { data, error } = await supabase
      .from('pengumuman')
      .insert(item)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async markNotifikasiAsRead(id: string): Promise<void> {
    const { error } = await supabase
      .from('notifikasi')
      .update({ dibaca: true })
      .eq('id', id);
    if (error) throw error;
  },

  async insertAuditLog(item: Omit<AuditLog, 'id'>): Promise<AuditLog> {
    const { data, error } = await supabase
      .from('audit_log')
      .insert(item)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async seedInitialData(): Promise<void> {
    const { error } = await supabase.rpc('seed_initial_data');
    if (error) {
      console.error('Error seeding data:', error);
    }
  }
};
