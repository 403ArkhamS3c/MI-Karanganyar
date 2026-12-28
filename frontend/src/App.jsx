import { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
<<<<<<< HEAD
import ProfilSectionPage from './pages/ProfilSectionPage';
import {
  AgendaPage,
  ContactPage,
  NewsDetailPage,
  NewsPage,
} from './pages/PublicPages';
=======
import Profile from './pages/Profile';
import Teachers from './pages/Teachers';
import News from './pages/News';
import NewsDetail from './pages/NewsDetail';
import Contact from './pages/Contact';
>>>>>>> c04187c (feat: sambungkan frontend ke backend & lengkapi panduan website)

function ExternalAdminRedirect() {
  useEffect(() => {
    const baseUrl = (
      import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000'
    ).replace(/\/$/, '');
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
<<<<<<< HEAD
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
=======
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="profil" element={<Profile />} />
          <Route path="akademik" element={<PlaceholderPage title="Program Akademik" />} />
          <Route path="guru" element={<Teachers />} />
          <Route path="prestasi" element={<PlaceholderPage title="Prestasi Siswa" />} />
          <Route path="berita" element={<News />} />
          <Route path="berita/:slug" element={<NewsDetail />} />
          <Route path="galeri" element={<PlaceholderPage title="Galeri Kegiatan" />} />
          <Route path="kontak" element={<Contact />} />
          <Route path="*" element={<PlaceholderPage title="Halaman Tidak Ditemukan" />} />
        </Route>
      </Routes>
    </BrowserRouter>
>>>>>>> c04187c (feat: sambungkan frontend ke backend & lengkapi panduan website)
  );
}
