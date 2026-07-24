const API_BASE = import.meta.env.DEV ? 'http://localhost:3000/api' : '/api';

export const db = {
  async get(path) {
    const res = await fetch(`${API_BASE}${path}`);
    if (!res.ok) throw new Error(`Failed GET ${path}`);
    return res.json();
  },

  async post(path, body) {
    const res = await fetch(`${API_BASE}${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });
    if (!res.ok) throw new Error(`Failed POST ${path}`);
    return res.json();
  },

  async put(path, body) {
    const res = await fetch(`${API_BASE}${path}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });
    if (!res.ok) throw new Error(`Failed PUT ${path}`);
    return res.json();
  },

  async getAllSantri() {
    return this.get('/santri');
  },

  async getSantriByWali(waliId) {
    return this.get(`/santri/wali/${waliId}`);
  },

  async getNilaiBySantri(santriId) {
    return this.get(`/nilai/santri/${santriId}`);
  },

  async getHafalanBySantri(santriId) {
    return this.get(`/hafalan/santri/${santriId}`);
  },

  async getKesehatanBySantri(santriId) {
    return this.get(`/kesehatan/santri/${santriId}`);
  },

  async getPembayaranBySantri(santriId) {
    return this.get(`/pembayaran/santri/${santriId}`);
  },

  async getPelanggaranPrestasiBySantri(santriId) {
    return this.get(`/pelanggaran/santri/${santriId}`);
  },

  async getAllPengumuman() {
    return this.get('/pengumuman');
  },

  async getNotifikasiByUser(userId) {
    return this.get(`/notifikasi/user/${userId}`);
  },

  async getAllAuditLogs() {
    return this.get('/audit-logs');
  },

  async getWaliByUserId(userId) {
    return this.get(`/wali/user/${userId}`);
  },

  async insertNilai(item) {
    return this.post('/nilai', item);
  },

  async insertHafalan(item) {
    return this.post('/hafalan', item);
  },

  async insertKesehatan(item) {
    return this.post('/kesehatan', item);
  },

  async insertPembayaran(item) {
    return this.post('/pembayaran', item);
  },

  async updatePembayaranStatus(id, status, tanggal_bayar, no_kwitansi) {
    return this.put(`/pembayaran/${id}/status`, { status, tanggal_bayar, no_kwitansi });
  },

  async insertPelanggaranPrestasi(item) {
    return this.post('/pelanggaran', item);
  },

  async insertPengumuman(item) {
    return this.post('/pengumuman', item);
  },

  async markNotifikasiAsRead(id) {
    return this.put(`/notifikasi/${id}/read`, {});
  },

  async insertAuditLog(item) {
    return this.post('/audit-logs', item);
  },

  async getProfileByRole(role) {
    const data = await this.get(`/profiles/role/${role}`);
    return data;
  },

  async seedInitialData() {
    return this.post('/seed', {});
  }
};
