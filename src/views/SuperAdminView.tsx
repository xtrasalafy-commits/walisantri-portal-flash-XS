import React, { useState, useEffect } from 'react';
import {
  Users,
  Plus,
  Trash2,
  Save,
  X,
  Search,
  Shield,
  BookOpen,
  Award,
  Activity,
  ChevronDown,
  ChevronRight,
  AlertTriangle,
  CheckCircle,
  Clock,
  TrendingUp,
  DollarSign,
  Heart,
  BookMarked,
  UserCheck,
  UserX,
  RefreshCw
} from 'lucide-react';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';

type RoleFilter = 'all' | 'admin' | 'ustadz' | 'kesehatan' | 'bendahara' | 'wali' | 'pimpinan' | 'superadmin';

interface SuperAdminViewProps {
  onClose: () => void;
}

export const SuperAdminView: React.FC<SuperAdminViewProps> = ({ onClose }) => {
  const { currentUser } = useAuth();
  const [activeTab, setActiveTab] = useState<'users' | 'santri' | 'stats'>('stats');
  const [users, setUsers] = useState<any[]>([]);
  const [santri, setSantri] = useState<any[]>([]);
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [santriLoading, setSantriLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState<RoleFilter>('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showSantriModal, setShowSantriModal] = useState(false);
  const [editingUser, setEditingUser] = useState<any | null>(null);
  const [editingSantri, setEditingSantri] = useState<any | null>(null);
  const [formData, setFormData] = useState({
    email: '', nama_lengkap: '', role: 'wali', no_hp: '', password: '', wali_id: ''
  });
  const [santriFormData, setSantriFormData] = useState({
    nis: '', nama_lengkap: '', jenis_kelamin: 'L', tanggal_lahir: '', kelas: '', kamar: '', halaqah: '', wali_id: '', nama_wali: '', status: 'Aktif'
  });

  const fetchStats = async () => {
    try {
      const res = await fetch('http://localhost:3000/api/stats');
      if (res.ok) {
        const data = await res.json();
        setStats(data);
      }
    } catch (e) {
      console.error('Fetch stats error:', e);
    }
  };

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await fetch('http://localhost:3000/api/profiles/all');
      if (res.ok) {
        const data = await res.json();
        setUsers(data);
      }
    } catch (e) {
      console.error('Fetch users error:', e);
    } finally {
      setLoading(false);
    }
  };

  const fetchSantri = async () => {
    try {
      setSantriLoading(true);
      const res = await fetch('http://localhost:3000/api/santri');
      if (res.ok) {
        const data = await res.json();
        setSantri(data);
      }
    } catch (e) {
      console.error('Fetch santri error:', e);
    } finally {
      setSantriLoading(false);
    }
  };

  useEffect(() => { fetchUsers(); fetchStats(); fetchSantri(); }, []);

  const filteredUsers = users.filter((u: any) => {
    const matchesSearch = u.nama_lengkap.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = roleFilter === 'all' || u.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  const filteredSantri = santri.filter((s: any) => {
    const matchesSearch = s.nama_lengkap.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.nis.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSearch;
  });

  const handleSaveUser = async () => {
    try {
      if (editingUser) {
        await fetch(`http://localhost:3000/api/profiles/${editingUser.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData)
        });
      } else {
        await fetch('http://localhost:3000/api/profiles', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData)
        });
      }
      setShowAddModal(false);
      setEditingUser(null);
      setFormData({ email: '', nama_lengkap: '', role: 'wali', no_hp: '', password: '', wali_id: '' });
      fetchUsers();
      fetchStats();
    } catch (e) {
      console.error('Save user error:', e);
    }
  };

  const handleDeleteUser = async (id: string) => {
    if (!confirm('Hapus user ini?')) return;
    try {
      await fetch(`http://localhost:3000/api/profiles/${id}`, { method: 'DELETE' });
      fetchUsers();
      fetchStats();
    } catch (e) {
      console.error('Delete user error:', e);
    }
  };

  const handleSaveSantri = async () => {
    try {
      if (editingSantri) {
        await fetch(`http://localhost:3000/api/santri/${editingSantri.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(santriFormData)
        });
      } else {
        await fetch('http://localhost:3000/api/santri', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(santriFormData)
        });
      }
      setShowSantriModal(false);
      setEditingSantri(null);
      setSantriFormData({ nis: '', nama_lengkap: '', jenis_kelamin: 'L', tanggal_lahir: '', kelas: '', kamar: '', halaqah: '', wali_id: '', nama_wali: '', status: 'Aktif' });
      fetchSantri();
      fetchStats();
    } catch (e) {
      console.error('Save santri error:', e);
    }
  };

  const handleDeleteSantri = async (id: string) => {
    if (!confirm('Hapus santri ini?')) return;
    try {
      await fetch(`http://localhost:3000/api/santri/${id}`, { method: 'DELETE' });
      fetchSantri();
      fetchStats();
    } catch (e) {
      console.error('Delete santri error:', e);
    }
  };

  const roleColors = {
    superadmin: 'bg-red-700 text-white',
    admin: 'bg-slate-800 text-white',
    pimpinan: 'bg-indigo-700 text-white',
    wali: 'bg-emerald-700 text-white',
    ustadz: 'bg-teal-700 text-white',
    kesehatan: 'bg-rose-700 text-white',
    bendahara: 'bg-amber-600 text-white'
  };

  const defaultStats = {
    totalSantri: 0, totalWali: 0, totalUstadz: 0,
    totalPembayaranLunas: 0, totalPembayaranBelumBayar: 0,
    totalPengumuman: 0, totalNilai: 0, totalHafalan: 0,
    totalBendahara: 0, totalPimpinan: 0, totalAdmin: 0,
    totalSuperAdmin: 0, totalKesehatan: 0
  };

  const displayStats = stats || defaultStats;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
            <Shield className="w-6 h-6 text-red-600" /> Super Admin Panel
          </h2>
          <p className="text-xs text-slate-500 mt-1">Masuk sebagai {currentUser?.nama_lengkap}</p>
        </div>
        <button onClick={onClose} className="p-2 rounded-lg hover:bg-slate-100 cursor-pointer">
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="flex gap-2 border-b border-slate-200 pb-2">
        {[
          { id: 'stats', label: 'Statistik', icon: Activity },
          { id: 'users', label: 'Manajemen User', icon: Users },
          { id: 'santri', label: 'Manajemen Santri', icon: BookOpen }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
              activeTab === tab.id
                ? 'bg-emerald-800 text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            <tab.icon className="w-4 h-4" /> {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'stats' && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'Total Santri', value: displayStats.totalSantri, icon: BookOpen, color: 'text-emerald-700', bg: 'bg-emerald-50' },
              { label: 'Total Wali', value: displayStats.totalWali, icon: Users, color: 'text-blue-700', bg: 'bg-blue-50' },
              { label: 'Pembayaran Lunas', value: displayStats.totalPembayaranLunas, icon: CheckCircle, color: 'text-green-700', bg: 'bg-green-50' },
              { label: 'Pembayaran Belum', value: displayStats.totalPembayaranBelumBayar, icon: Clock, color: 'text-amber-700', bg: 'bg-amber-50' }
            ].map((s, i) => (
              <div key={i} className={`p-4 rounded-2xl border border-slate-200 ${s.bg}`}>
                <div className="flex items-center gap-2 mb-2">
                  <s.icon className={`w-4 h-4 ${s.color}`} />
                  <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">{s.label}</span>
                </div>
                <p className="text-2xl font-extrabold text-slate-900">{s.value}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'Pengumuman', value: displayStats.totalPengumuman, icon: Award, color: 'text-purple-700', bg: 'bg-purple-50' },
              { label: 'Total Nilai', value: displayStats.totalNilai, icon: TrendingUp, color: 'text-cyan-700', bg: 'bg-cyan-50' },
              { label: 'Total Hafalan', value: displayStats.totalHafalan, icon: BookMarked, color: 'text-orange-700', bg: 'bg-orange-50' },
              { label: 'Ustadz Aktif', value: displayStats.totalUstadz, icon: UserCheck, color: 'text-teal-700', bg: 'bg-teal-50' }
            ].map((s, i) => (
              <div key={i} className={`p-4 rounded-2xl border border-slate-200 ${s.bg}`}>
                <div className="flex items-center gap-2 mb-2">
                  <s.icon className={`w-4 h-4 ${s.color}`} />
                  <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">{s.label}</span>
                </div>
                <p className="text-2xl font-extrabold text-slate-900">{s.value}</p>
              </div>
            ))}
          </div>

          <button
            onClick={() => { fetchStats(); fetchUsers(); fetchSantri(); }}
            className="flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-xs transition-colors cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" /> Refresh Data
          </button>
        </div>
      )}

      {activeTab === 'users' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Cari user..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-700 bg-white text-sm"
                />
              </div>
              <select
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value as RoleFilter)}
                className="px-3 py-2 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-700 bg-white text-xs font-semibold"
              >
                <option value="all">Semua Role</option>
                <option value="admin">Admin</option>
                <option value="superadmin">Super Admin</option>
                <option value="pimpinan">Pimpinan</option>
                <option value="wali">Wali Santri</option>
                <option value="ustadz">Ustadz</option>
                <option value="kesehatan">Petugas Medis</option>
                <option value="bendahara">Bendahara</option>
              </select>
            </div>
            <button
              onClick={() => { setShowAddModal(true); setEditingUser(null); setFormData({ email: '', nama_lengkap: '', role: 'wali', no_hp: '', password: '', wali_id: '' }); }}
              className="flex items-center gap-2 px-4 py-2 bg-emerald-800 hover:bg-emerald-900 text-white font-bold rounded-xl text-xs transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" /> Tambah User
            </button>
          </div>

          {loading ? (
            <div className="text-center py-8 text-slate-500">Memuat data user...</div>
          ) : (
            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200">
                    <th className="text-left px-4 py-3 text-xs font-bold text-slate-500 uppercase">User</th>
                    <th className="text-left px-4 py-3 text-xs font-bold text-slate-500 uppercase">Email</th>
                    <th className="text-left px-4 py-3 text-xs font-bold text-slate-500 uppercase">Role</th>
                    <th className="text-left px-4 py-3 text-xs font-bold text-slate-500 uppercase">Status</th>
                    <th className="text-right px-4 py-3 text-xs font-bold text-slate-500 uppercase">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredUsers.map((user: any) => (
                    <tr key={user.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-800 font-bold text-xs">
                            {user.nama_lengkap.charAt(0)}
                          </div>
                          <span className="font-semibold text-slate-800">{user.nama_lengkap}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-slate-600">{user.email}</td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${roleColors[user.role as keyof typeof roleColors] || 'bg-slate-200 text-slate-700'}`}>
                          {user.role}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        {user.is_active ? (
                          <span className="flex items-center gap-1 text-emerald-700 text-xs"><CheckCircle className="w-3 h-3" /> Aktif</span>
                        ) : (
                          <span className="flex items-center gap-1 text-rose-700 text-xs"><UserX className="w-3 h-3" /> Nonaktif</span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => { setEditingUser(user); setFormData({ email: user.email, nama_lengkap: user.nama_lengkap, role: user.role, no_hp: user.no_hp, password: '', wali_id: '' }); setShowAddModal(true); }}
                            className="p-1.5 text-slate-500 hover:text-emerald-700 hover:bg-emerald-50 rounded-lg cursor-pointer"
                          >
                            <Save className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteUser(user.id)}
                            className="p-1.5 text-slate-500 hover:text-rose-700 hover:bg-rose-50 rounded-lg cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {activeTab === 'santri' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900">Semua Santri ({displayStats.totalSantri})</h3>
            <button
              onClick={() => { setShowSantriModal(true); setEditingSantri(null); setSantriFormData({ nis: '', nama_lengkap: '', jenis_kelamin: 'L', tanggal_lahir: '', kelas: '', kamar: '', halaqah: '', wali_id: '', nama_wali: '', status: 'Aktif' }); }}
              className="flex items-center gap-2 px-4 py-2 bg-emerald-800 hover:bg-emerald-900 text-white font-bold rounded-xl text-xs transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" /> Tambah Santri
            </button>
          </div>

          {santriLoading ? (
            <div className="text-center py-8 text-slate-500">Memuat data santri...</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredSantri.map((s: any) => (
                <div key={s.id} className="bg-white rounded-2xl border border-slate-200 p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-10 h-10 rounded-full bg-emerald-200 flex items-center justify-center text-emerald-800 font-bold text-sm">
                      {s.nama_lengkap.charAt(0)}
                    </div>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${s.status === 'Aktif' ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-700'}`}>
                      {s.status}
                    </span>
                  </div>
                  <h4 className="font-bold text-slate-900 text-sm">{s.nama_lengkap}</h4>
                  <p className="text-[11px] text-slate-500 mt-0.5">NIS: {s.nis}</p>
                  <div className="mt-3 space-y-1">
                    <p className="text-[11px] text-slate-600"><span className="font-semibold">Kelas:</span> {s.kelas}</p>
                    <p className="text-[11px] text-slate-600"><span className="font-semibold">Wali:</span> {s.nama_wali}</p>
                  </div>
                  <div className="mt-3 flex gap-2">
                    <button
                      onClick={() => { setEditingSantri(s); setSantriFormData({ nis: s.nis, nama_lengkap: s.nama_lengkap, jenis_kelamin: s.jenis_kelamin, tanggal_lahir: s.tanggal_lahir ? s.tanggal_lahir.substring(0, 10) : '', kelas: s.kelas, kamar: s.kamar, halaqah: s.halaqah, wali_id: s.wali_id, nama_wali: s.nama_wali, status: s.status }); setShowSantriModal(true); }}
                      className="flex-1 px-3 py-1.5 bg-emerald-50 text-emerald-700 text-[11px] font-bold rounded-lg hover:bg-emerald-100 cursor-pointer"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDeleteSantri(s.id)}
                      className="px-3 py-1.5 bg-rose-50 text-rose-700 text-[11px] font-bold rounded-lg hover:bg-rose-100 cursor-pointer"
                    >
                      Hapus
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-6 animate-fadeIn">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-extrabold text-slate-900">
                {editingUser ? 'Edit User' : 'Tambah User Baru'}
              </h3>
              <button onClick={() => { setShowAddModal(false); setEditingUser(null); }} className="p-1 hover:bg-slate-100 rounded-lg cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Nama Lengkap</label>
                <input type="text" value={formData.nama_lengkap} onChange={(e) => setFormData({...formData, nama_lengkap: e.target.value})} className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-700 bg-white text-sm" placeholder="Nama lengkap" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Email</label>
                <input type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-700 bg-white text-sm" placeholder="email@arrhman-alfirdaus.ponpes.id" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Password</label>
                <input type="password" value={formData.password} onChange={(e) => setFormData({...formData, password: e.target.value})} className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-700 bg-white text-sm" placeholder={editingUser ? 'Kosongkan jika tidak diubah' : 'Masukkan password'} />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Role</label>
                <select value={formData.role} onChange={(e) => setFormData({...formData, role: e.target.value})} className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-700 bg-white text-sm">
                  <option value="admin">Admin</option>
                  <option value="superadmin">Super Admin</option>
                  <option value="pimpinan">Pimpinan</option>
                  <option value="wali">Wali Santri</option>
                  <option value="ustadz">Ustadz</option>
                  <option value="kesehatan">Petugas Medis</option>
                  <option value="bendahara">Bendahara</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">No HP</label>
                <input type="text" value={formData.no_hp} onChange={(e) => setFormData({...formData, no_hp: e.target.value})} className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-700 bg-white text-sm" placeholder="0812-xxx-xxxx" />
              </div>
            </div>

            <div className="mt-6 flex gap-3">
              <button onClick={() => { setShowAddModal(false); setEditingUser(null); }} className="flex-1 px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-xs transition-colors cursor-pointer">Batal</button>
              <button onClick={handleSaveUser} className="flex-1 px-4 py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white font-bold rounded-xl text-xs transition-colors cursor-pointer">Simpan</button>
            </div>
          </div>
        </div>
      )}

      {showSantriModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-6 animate-fadeIn">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-extrabold text-slate-900">
                {editingSantri ? 'Edit Santri' : 'Tambah Santri Baru'}
              </h3>
              <button onClick={() => { setShowSantriModal(false); setEditingSantri(null); }} className="p-1 hover:bg-slate-100 rounded-lg cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">NIS</label>
                <input type="text" value={santriFormData.nis} onChange={(e) => setSantriFormData({...santriFormData, nis: e.target.value})} className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-700 bg-white text-sm" placeholder="NIS" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Nama Lengkap</label>
                <input type="text" value={santriFormData.nama_lengkap} onChange={(e) => setSantriFormData({...santriFormData, nama_lengkap: e.target.value})} className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-700 bg-white text-sm" placeholder="Nama lengkap" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Jenis Kelamin</label>
                <select value={santriFormData.jenis_kelamin} onChange={(e) => setSantriFormData({...santriFormData, jenis_kelamin: e.target.value})} className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-700 bg-white text-sm">
                  <option value="L">Laki-laki</option>
                  <option value="P">Perempuan</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Tanggal Lahir</label>
                <input type="date" value={santriFormData.tanggal_lahir} onChange={(e) => setSantriFormData({...santriFormData, tanggal_lahir: e.target.value})} className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-700 bg-white text-sm" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Kelas</label>
                <input type="text" value={santriFormData.kelas} onChange={(e) => setSantriFormData({...santriFormData, kelas: e.target.value})} className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-700 bg-white text-sm" placeholder="Kelas" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Kamar</label>
                <input type="text" value={santriFormData.kamar} onChange={(e) => setSantriFormData({...santriFormData, kamar: e.target.value})} className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-700 bg-white text-sm" placeholder="Kamar" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Halaqah</label>
                <input type="text" value={santriFormData.halaqah} onChange={(e) => setSantriFormData({...santriFormData, halaqah: e.target.value})} className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-700 bg-white text-sm" placeholder="Halaqah" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Nama Wali</label>
                <input type="text" value={santriFormData.nama_wali} onChange={(e) => setSantriFormData({...santriFormData, nama_wali: e.target.value})} className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-700 bg-white text-sm" placeholder="Nama wali" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Status</label>
                <select value={santriFormData.status} onChange={(e) => setSantriFormData({...santriFormData, status: e.target.value})} className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-700 bg-white text-sm">
                  <option value="Aktif">Aktif</option>
                  <option value="Tidak Aktif">Tidak Aktif</option>
                </select>
              </div>
            </div>

            <div className="mt-6 flex gap-3">
              <button onClick={() => { setShowSantriModal(false); setEditingSantri(null); }} className="flex-1 px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-xs transition-colors cursor-pointer">Batal</button>
              <button onClick={handleSaveSantri} className="flex-1 px-4 py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white font-bold rounded-xl text-xs transition-colors cursor-pointer">Simpan</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};