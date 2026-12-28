import { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import ProfilSectionPage from './pages/ProfilSectionPage';
import {
  AgendaPage,
  ContactPage,
  NewsDetailPage,
  NewsPage,
} from './pages/PublicPages';

function ExternalAdminRedirect() {
  useEffect(() => {
    // VITE_API_BASE_URL berisi .../api; panel admin Django ada di root origin.
    const apiBase = (
      import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api'
    ).replace(/\/$/, '');
    const baseUrl = apiBase.replace(/\/api$/, '').replace(/\/$/, '');
    window.location.replace(`${baseUrl}/admin/`);
  }, []);

  return (
    <div className="container" style={{ padding: '48px 0' }}>
      Mengalihkan ke panel admin...
    </div>
  );
}

export default function App() {
  const { pathname } = useLocation();
  const isHome = pathname === '/';

  return (
    <div className="site-shell">
      <Navbar />
      <main className={`site-main ${isHome ? 'site-main--home' : ''}`}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/profil" element={<ProfilSectionPage />} />
          <Route path="/profil/:section" element={<ProfilSectionPage />} />
          <Route path="/berita" element={<NewsPage />} />
          <Route path="/berita/:slug" element={<NewsDetailPage />} />
          <Route path="/agenda" element={<AgendaPage />} />
          <Route path="/kontak" element={<ContactPage />} />
          <Route path="/admin" element={<ExternalAdminRedirect />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <footer className="site-footer">
        <div className="container">
          © {new Date().getFullYear()} MI Muhammadiyah Karanganyar
        </div>
      </footer>
    </div>
  );
}
