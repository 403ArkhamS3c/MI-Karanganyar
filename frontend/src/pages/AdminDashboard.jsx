import { useMemo, useState } from 'react';
import { DEFAULT_NEWS, loadNews, saveNews, slugify } from '../data/adminStorage';

const EMPTY_FORM = {
  id: '',
  title: '',
  category: 'Pengumuman',
  date: new Date().toISOString().slice(0, 10),
  excerpt: '',
  content: '',
};

export default function AdminDashboard() {
  const [items, setItems] = useState(() => loadNews());
  const [form, setForm] = useState(EMPTY_FORM);
  const [search, setSearch] = useState('');
  const [statusMsg, setStatusMsg] = useState('');

  const filteredItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.excerpt.toLowerCase().includes(q)
    );
  }, [items, search]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const title = form.title.trim();
    if (!title) return;

    const nextItem = {
      id: form.id || String(Date.now()),
      slug: slugify(title) || `berita-${Date.now()}`,
      title,
      category: form.category.trim() || 'Berita',
      date: form.date || new Date().toISOString().slice(0, 10),
      excerpt: form.excerpt.trim() || 'Informasi terbaru dari MI Muhammadiyah Karanganyar.',
      content: form.content.trim(),
    };

    const updated = form.id
      ? items.map((row) => (row.id === form.id ? nextItem : row))
      : [nextItem, ...items];

    setItems(updated);
    saveNews(updated);
    setForm(EMPTY_FORM);
    setStatusMsg(form.id ? 'Berita berhasil diperbarui.' : 'Berita baru berhasil ditambahkan.');
  };

  const handleEdit = (item) => {
    setForm({
      id: item.id,
      title: item.title,
      category: item.category,
      date: item.date || '',
      excerpt: item.excerpt,
      content: item.content || '',
    });
    setStatusMsg('');
  };

  const handleDelete = (id) => {
    const updated = items.filter((row) => row.id !== id);
    setItems(updated);
    saveNews(updated);
    if (form.id === id) setForm(EMPTY_FORM);
    setStatusMsg('Berita dihapus.');
  };

  const handleResetDefault = () => {
    setItems(DEFAULT_NEWS);
    saveNews(DEFAULT_NEWS);
    setForm(EMPTY_FORM);
    setStatusMsg('Data dikembalikan ke contoh awal.');
  };

  return (
    <div style={{ display: 'grid', gap: '24px' }}>
      <div className="grid-stats">
        <div className="card-pink" style={{ padding: '20px' }}>
          <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>Total Berita &amp; Info</div>
          <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--accent-pink-text)' }}>{items.length}</div>
        </div>
        <div className="card-pink" style={{ padding: '20px' }}>
          <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>Mode Penyimpanan</div>
          <div style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--accent-pink-text)', marginTop: '8px' }}>
            Lokal (Siap API Django)
          </div>
        </div>
      </div>

      <div className="card-pink" style={{ padding: '24px' }}>
        <h1 style={{ margin: '0 0 14px', fontSize: '1.35rem', color: 'var(--accent-pink-text)' }}>
          {form.id ? 'Edit Berita / Pengumuman' : 'Tambah Berita / Pengumuman'}
        </h1>

        <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '12px' }}>
          <div className="grid-cards" style={{ gap: '12px' }}>
            <input
              type="text"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="Judul berita"
              required
              style={{ padding: '10px 12px', borderRadius: '10px', border: '1px solid var(--accent-pink-border)' }}
            />
            <input
              type="text"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              placeholder="Kategori (mis. Pengumuman, Kegiatan)"
              style={{ padding: '10px 12px', borderRadius: '10px', border: '1px solid var(--accent-pink-border)' }}
            />
            <input
              type="date"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
              style={{ padding: '10px 12px', borderRadius: '10px', border: '1px solid var(--accent-pink-border)' }}
            />
          </div>

          <input
            type="text"
            value={form.excerpt}
            onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
            placeholder="Ringkasan singkat"
            style={{ padding: '10px 12px', borderRadius: '10px', border: '1px solid var(--accent-pink-border)' }}
          />

          <textarea
            rows={4}
            value={form.content}
            onChange={(e) => setForm({ ...form, content: e.target.value })}
            placeholder="Isi lengkap berita atau pengumuman"
            style={{ padding: '10px 12px', borderRadius: '10px', border: '1px solid var(--accent-pink-border)', resize: 'vertical' }}
          />

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
            <button type="submit" className="btn btn-primary">
              {form.id ? 'Simpan Perubahan' : 'Publikasikan'}
            </button>
            {form.id && (
              <button type="button" className="btn btn-secondary" onClick={() => setForm(EMPTY_FORM)}>
                Batal Edit
              </button>
            )}
          </div>
        </form>

        {statusMsg && (
          <p style={{ margin: '12px 0 0', color: 'var(--accent-pink-text)', fontWeight: 600 }}>{statusMsg}</p>
        )}
      </div>

      <div className="card-pink" style={{ padding: '24px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '12px', marginBottom: '16px' }}>
          <h2 style={{ margin: 0, fontSize: '1.2rem', color: 'var(--accent-pink-text)' }}>Daftar Berita</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari berita..."
              style={{ padding: '8px 12px', borderRadius: '10px', border: '1px solid var(--accent-pink-border)' }}
            />
            <button type="button" className="btn btn-secondary" onClick={handleResetDefault}>
              Reset Contoh
            </button>
          </div>
        </div>

        <div style={{ display: 'grid', gap: '12px' }}>
          {filteredItems.map((item) => (
            <div
              key={item.id}
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '12px',
                padding: '14px 16px',
                borderRadius: '12px',
                backgroundColor: '#FFF4F7',
                border: '1px solid var(--accent-pink-border)',
              }}
            >
              <div>
                <span className="badge-pink">{item.category}</span>
                <div style={{ fontWeight: 700, color: 'var(--accent-pink-text)', marginTop: '6px' }}>{item.title}</div>
                <div style={{ fontSize: '0.88rem', color: 'var(--color-text-muted)' }}>{item.excerpt}</div>
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button type="button" className="btn btn-secondary" onClick={() => handleEdit(item)}>
                  Edit
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  style={{ color: '#9D174D' }}
                  onClick={() => handleDelete(item.id)}
                >
                  Hapus
                </button>
              </div>
            </div>
          ))}
          {filteredItems.length === 0 && (
            <p style={{ margin: 0, color: 'var(--color-text-muted)' }}>Tidak ada berita yang cocok.</p>
          )}
        </div>
      </div>
    </div>
  );
}