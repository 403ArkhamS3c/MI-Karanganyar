import { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { ScrollProgress } from './components/Motion';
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
    <div className="container page-state">
      <p className="page-state__text">Mengalihkan ke panel admin...</p>
    </div>
  );
}

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView();
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

export default function App() {
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  const stageKey = pathname.startsWith('/profil') ? '/profil' : pathname;

  return (
    <div className="site-shell">
      <ScrollProgress />
      <ScrollToTop />
      <Navbar />
      <main className={`site-main ${isHome ? 'site-main--home' : ''}`}>
        <div className="route-stage" key={stageKey}>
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
        </div>
      </main>
      <Footer />
    </div>
  );
}
