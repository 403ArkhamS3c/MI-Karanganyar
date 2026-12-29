import { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import ProfilSectionPage from './pages/ProfilSectionPage';
import {
  AgendaPage,
  ContactPage,
  EkstrakurikulerPage,
  NewsDetailPage,
  NewsPage,
  VideoPage,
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
  return (
    <div className="site-shell">
      <a href="#konten" className="skip-link">
        Lewati ke konten utama
      </a>
      <ScrollToTop />
      <Navbar />
      <main id="konten" className="site-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/profil" element={<ProfilSectionPage />} />
          <Route path="/profil/:section" element={<ProfilSectionPage />} />
          <Route path="/berita" element={<NewsPage />} />
          <Route path="/berita/:slug" element={<NewsDetailPage />} />
          <Route path="/agenda" element={<AgendaPage />} />
          <Route path="/video" element={<VideoPage />} />
          <Route path="/ekstrakurikuler" element={<EkstrakurikulerPage />} />
          <Route path="/kontak" element={<ContactPage />} />
          <Route path="/admin" element={<ExternalAdminRedirect />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
