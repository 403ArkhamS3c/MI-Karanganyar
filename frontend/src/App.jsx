import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home';
import Profile from './pages/Profile';
import Teachers from './pages/Teachers';
import News from './pages/News';
import NewsDetail from './pages/NewsDetail';
import Contact from './pages/Contact';

const PlaceholderPage = ({ title }) => (
  <div className="container" style={{ padding: '64px 24px' }}>
    <h1 style={{ marginBottom: '12px' }}>{title}</h1>
    <p style={{ color: 'var(--color-text-muted)' }}>Halaman {title} sedang dalam pengembangan.</p>
  </div>
);

export default function App() {
  return (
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
  );
}
