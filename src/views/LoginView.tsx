import React, { useState } from 'react';
import { BookOpen, Lock, Mail, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const LoginView: React.FC = () => {
  const { login, isAuthenticated } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const result = await login(email, password);
    if (!result.success) {
      setError(result.message);
    }
    setLoading(false);
  };

  if (isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-[#F8FAF6] flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <div className="bg-white rounded-3xl shadow-xl border border-emerald-100 p-8">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-emerald-800 to-emerald-950 rounded-2xl flex items-center justify-center text-amber-300 mx-auto mb-4 shadow-lg">
              <BookOpen className="w-8 h-8" />
            </div>
            <h1 className="text-2xl font-extrabold text-slate-900">WaliSantri Portal</h1>
            <p className="text-sm text-slate-500 mt-1">Pondok Pesantren Ar-Rahman Al-Firdaus</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="flex items-center gap-2 p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-700">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Alamat Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-700 bg-white text-sm"
                  placeholder="nama@arrhman-alfirdaus.ponpes.id"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Kata Sandi</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-700 bg-white text-sm"
                  placeholder="Masukkan kata sandi"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 px-4 bg-emerald-800 hover:bg-emerald-900 text-white font-bold rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer text-sm"
            >
              {loading ? 'Memverifikasi...' : 'Masuk ke Portal'}
            </button>
          </form>

          <div className="mt-6 p-4 bg-emerald-50 rounded-xl border border-emerald-100">
            <p className="text-[10px] font-bold text-emerald-800 mb-1 uppercase tracking-wider">Demo Akun:</p>
            <div className="text-[11px] text-slate-600 space-y-0.5">
              <p><span className="font-semibold">Super Admin:</span> gudiperpustakaan@arrhman-alfirdaus.ponpes.id / superadmin123</p>
              <p><span className="font-semibold">Admin:</span> admin@arrhman-alfirdaus.ponpes.id / admin123</p>
              <p><span className="font-semibold">Wali:</span> wali.budi@gmail.com / wali123</p>
              <p><span className="font-semibold">Ustadz:</span> ustadz.fauzi@arrhman-alfirdaus.ponpes.id / ustadz123</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
