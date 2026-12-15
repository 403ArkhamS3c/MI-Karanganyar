# Frontend — Website MI Muhammadiyah Karanganyar

Situs React19 + Vite8 yang menarik seluruh data (profil, berita, pengurus,
agenda, layanan, tautan) dari [backend Django REST Framework](../backend/).

## Menjalankan (pengembangan)

Prasyarat: Node.js18+ (diuji dengan Node22).

```bash
npm install
npm run dev            # → http://localhost:5173
```

Pastikan backend sudah berjalan di `http://localhost:8000` (lihat
[`backend/README.md`](../backend/README.md)) — bila belum, halaman menampilkan
pesan "Gagal memuat data".

Perintah lain:

```bash
npm run lint           # periksa kode dengan ESLint
npm run build          # build produksi ke folder dist/
npm run preview        # pratinjau hasil build
```

## Konfigurasi

| Berkas | Fungsi |
|---|---|
| `.env` | `VITE_API_BASE_URL` — base URL API (default `http://localhost:8000/api`) |
| `.env.example` | templat untuk `.env` |

Saat **build lewat Docker**, nilai `VITE_API_BASE_URL=/api` dibake otomatis
(lewat `ARG` di Dockerfile) sehingga request diteruskan nginx ke backend
tanpa CORS.

## Menjalankan dengan Docker

Tanpa perlu Node lokal — build dilakukan di container `node:22-alpine`,
hasilnya dilayani nginx:

```bash
cd backend
docker compose up --build     # service `web` → http://localhost:8080
```

Berkas terkait:

- `Dockerfile` — dua tahap: build Vite (Node22) → saji nginx
- `nginx.conf` — fallback SPA + proxy `/api` dan `/media` ke service `api`
- `.dockerignore` — jauhkan `node_modules`, `dist`, dan `.env` dari konteks build

## Struktur

```
src/
├── main.jsx              ← bootstrap React
├── App.jsx               ← rute (react-router)
├── services/api.js       ← semua pemanggilan endpoint backend
├── utils/format.js       ← format tanggal/angka/inisial, pemetaan berita
├── layouts/MainLayout.jsx
├── components/           ← Navbar, Footer, Hero, NewsCard, ProgramCard
├── pages/                ← Home, Profile, Teachers, News, NewsDetail, Contact
└── data/dummyData.js     ← data cadangan (belum dipakai halaman aktif)
```
