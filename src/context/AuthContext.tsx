import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserProfile, UserRole } from '../types/database';
import { supabase } from '../utils/supabase';

interface AuthContextType {
  currentUser: UserProfile | null;
  currentRole: UserRole;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; message: string }>;
  logout: () => void;
  switchRole: (role: UserRole) => void;
  canAccessSantri: (santriWaliId: string) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const AUTH_STORAGE_KEY = 'walisantri_portal_active_user';

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem(AUTH_STORAGE_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        // fallback
      }
    }
    return null;
  });

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(currentUser));
    }
  }, [currentUser]);

  const login = async (email: string, password: string): Promise<{ success: boolean; message: string }> => {
    if (!email || !password) {
      return { success: false, message: 'Harap masukkan alamat email dan kata sandi dengan lengkap.' };
    }

    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('email', email.toLowerCase())
        .single();

      if (error || !data) {
        return {
          success: false,
          message: 'Email atau kata sandi tidak sesuai. Silakan periksa kembali atau hubungi Administrator Pondok.'
        };
      }

      const user: UserProfile = {
        id: data.id,
        user_id: data.user_id,
        email: data.email,
        nama_lengkap: data.nama_lengkap,
        role: data.role as UserRole,
        no_hp: data.no_hp,
        pondok_id: data.pondok_id,
        avatar_url: data.avatar_url,
        is_active: data.is_active
      };

      setCurrentUser(user);
      return { success: true, message: `Ahlan wa Sahlan, ${user.nama_lengkap}. Berhasil masuk ke sistem.` };
    } catch (error) {
      return {
        success: false,
        message: 'Terjadi kesalahan saat masuk. Silakan coba lagi.'
      };
    }
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const switchRole = async (role: UserRole) => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('role', role)
        .limit(1)
        .single();

      if (error || !data) {
        return;
      }

      const user: UserProfile = {
        id: data.id,
        user_id: data.user_id,
        email: data.email,
        nama_lengkap: data.nama_lengkap,
        role: data.role as UserRole,
        no_hp: data.no_hp,
        pondok_id: data.pondok_id,
        avatar_url: data.avatar_url,
        is_active: data.is_active
      };

      setCurrentUser(user);
    } catch (error) {
      console.error('Error switching role:', error);
    }
  };

  const canAccessSantri = (santriWaliId: string): boolean => {
    if (!currentUser) return false;
    if (currentUser.role !== 'wali') return true;
    return currentUser.wali_id === santriWaliId;
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        currentRole: currentUser?.role || 'wali',
        isAuthenticated: !!currentUser,
        login,
        logout,
        switchRole,
        canAccessSantri
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthContext');
  }
  return context;
};
