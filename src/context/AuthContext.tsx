import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserProfile, UserRole } from '../types/database';
import { INITIAL_PROFILES } from '../services/mockData';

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
  // Default to Wali Santri (Bapak Budi Pratama) for the primary parent portal experience
  const [currentUser, setCurrentUser] = useState<UserProfile>(() => {
    const saved = localStorage.getItem(AUTH_STORAGE_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        // fallback
      }
    }
    return INITIAL_PROFILES.find((p) => p.role === 'wali') || INITIAL_PROFILES[0];
  });

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(currentUser));
    }
  }, [currentUser]);

  const login = async (email: string, pass: string): Promise<{ success: boolean; message: string }> => {
    // Basic password validation
    if (!email || !pass) {
      return { success: false, message: 'Harap masukkan alamat email dan kata sandi dengan lengkap.' };
    }

    const found = INITIAL_PROFILES.find((p) => p.email.toLowerCase() === email.toLowerCase());
    if (found) {
      setCurrentUser(found);
      return { success: true, message: `Ahlan wa Sahlan, ${found.nama_lengkap}. Berhasil masuk ke sistem.` };
    }

    return {
      success: false,
      message: 'Email atau kata sandi tidak sesuai. Silakan periksa kembali atau hubungi Administrator Pondok.'
    };
  };

  const logout = () => {
    // Switch to null or default
    const waliProfile = INITIAL_PROFILES.find((p) => p.role === 'wali') || INITIAL_PROFILES[0];
    setCurrentUser(waliProfile);
  };

  const switchRole = (role: UserRole) => {
    const found = INITIAL_PROFILES.find((p) => p.role === role);
    if (found) {
      setCurrentUser(found);
    }
  };

  // Row-Level Security (RLS) enforcement helper
  const canAccessSantri = (santriWaliId: string): boolean => {
    if (!currentUser) return false;
    // Admins, Ustadz, Petugas Medis, Bendahara, and Pimpinan can view all santri according to their authorized modules
    if (currentUser.role !== 'wali') return true;
    // Wali Santri can ONLY access their own children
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
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
