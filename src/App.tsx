import React, { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { DataProvider, useData } from './context/DataContext';
import { Navbar } from './components/Navbar';
import { Sidebar, ActiveTabType } from './components/Sidebar';
import { RaporDigitalModal } from './components/RaporDigitalModal';
import { TrakteerWidget } from './components/TrakteerWidget';
import { DocumentationModal } from './components/DocumentationModal';

import { DashboardWali } from './views/DashboardWali';
import { AkademikView } from './views/AkademikView';
import { TahfidzView } from './views/TahfidzView';
import { KesehatanView } from './views/KesehatanView';
import { KeuanganView } from './views/KeuanganView';
import { KedisiplinanView } from './views/KedisiplinanView';
import { PengumumanView } from './views/PengumumanView';
import { AdminManagementView } from './views/AdminManagementView';
import { PimpinanExecutiveView } from './views/PimpinanExecutiveView';
import { SuperAdminView } from './views/SuperAdminView';
import { LoginView } from './views/LoginView';

const MainLayout: React.FC = () => {
  const { currentRole } = useAuth();
  const { activeSantri, loading } = useData();

  const [activeTab, setActiveTab] = useState<ActiveTabType>('dashboard');
  const [showRaporModal, setShowRaporModal] = useState(false);
  const [showDocsModal, setShowDocsModal] = useState(false);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F8FAF6] flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-emerald-200 border-t-emerald-800 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-sm text-slate-600 font-medium">Memuat data dari database...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAF6] text-slate-800 flex flex-col antialiased relative">
      
      {/* Top Navbar */}
      <Navbar
        onOpenRapor={() => setShowRaporModal(true)}
        onOpenDocs={() => setShowDocsModal(true)}
      />

      {/* Main Content Area with Sidebar */}
      <div className="flex-1 max-w-7xl w-full mx-auto flex flex-col md:flex-row p-3 sm:p-6 gap-6">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

        <main className="flex-1 min-w-0">
          {activeTab === 'dashboard' && (
            <DashboardWali onOpenRapor={() => setShowRaporModal(true)} />
          )}
          {activeTab === 'akademik' && (
            <AkademikView onOpenRapor={() => setShowRaporModal(true)} />
          )}
          {activeTab === 'tahfidz' && <TahfidzView />}
          {activeTab === 'kesehatan' && <KesehatanView />}
          {activeTab === 'keuangan' && <KeuanganView />}
          {activeTab === 'kedisiplinan' && <KedisiplinanView />}
          {activeTab === 'pengumuman' && <PengumumanView />}
          {activeTab === 'admin-management' && ['admin', 'superadmin'].includes(currentRole) && (
            <AdminManagementView />
          )}
          {activeTab === 'superadmin' && currentRole === 'superadmin' && (
            <SuperAdminView onClose={() => setActiveTab('dashboard')} />
          )}
          {activeTab === 'pimpinan-executive' && ['pimpinan', 'admin', 'superadmin'].includes(currentRole) && (
            <PimpinanExecutiveView />
          )}
        </main>
      </div>

      {/* Rapor Digital Modal (Printable & Downloadable PDF) */}
      {showRaporModal && activeSantri && (
        <RaporDigitalModal
          santri={activeSantri}
          onClose={() => setShowRaporModal(false)}
        />
      )}

      {/* Full Documentation & Source Code Download Modal */}
      {showDocsModal && (
        <DocumentationModal onClose={() => setShowDocsModal(false)} />
      )}

      {/* Trakteer In-App Floating Widget (Bottom-Right Corner) */}
      <TrakteerWidget />

      {/* Footer with Open Source Attribution */}
      <footer className="no-print bg-white border-t border-emerald-100 py-6 text-center text-xs text-slate-500 mt-auto">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-emerald-950 font-bold">
            WaliSantri Portal © 2026 — Pondok Pesantren Ar-Rahman Al-Firdaus
          </p>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowDocsModal(true)}
              className="text-emerald-800 font-bold hover:underline cursor-pointer"
            >
              Dokumentasi & Unduh Source Code
            </button>
            <span className="text-slate-300">•</span>
            <span className="text-amber-800 font-bold bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
              Open Source oleh MZF - 2026
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
};

const AppContent: React.FC = () => {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <LoginView />;
  }

  return <MainLayout />;
};

export function App() {
  return (
    <AuthProvider>
      <DataProvider>
        <AppContent />
      </DataProvider>
    </AuthProvider>
  );
}

export default App;
