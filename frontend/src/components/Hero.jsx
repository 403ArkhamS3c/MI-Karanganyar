import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Hero() {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    const q = query.trim();
    if (q) {
      navigate(`/berita?q=${encodeURIComponent(q)}`);
    } else {
      navigate('/berita');
    }
  };

  return (
    <section
      className="hero-fullscreen"
      style={{ backgroundImage: "url('/hero-sekolah.png')" }}
    >
      <div className="hero-fullscreen__overlay" aria-hidden="true" />

      <div className="hero-fullscreen__content">
        <h1 className="hero-fullscreen__title">
          MI MUHAMMADIYAH KARANGANYAR
        </h1>

        <form className="hero-search-pill" onSubmit={handleSearch} role="search">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Apa yang ingin Anda cari?"
            aria-label="Apa yang ingin Anda cari?"
          />
          <button type="submit">Cari</button>
        </form>
      </div>
    </section>
  );
}