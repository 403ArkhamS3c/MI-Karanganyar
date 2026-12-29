# Website MI Muhammadiyah Karanganyar

Website resmi **Madrasah Ibtidaiyah (MI) Muhammadiyah Karanganyar** (MIM Karanganyar), sebuah **Amal Usaha Muhammadiyah (AUM)** bidang pendidikan di Kabupaten Karanganyar, Jawa Tengah. Website ini dibangun dengan arsitektur terpisah: **backend Django + Django REST Framework** (REST API + panel admin) dan **frontend Vite + React** yang mengambil data dari API dan dipasang di domain sendiri.

- **Tugas 2 — Pemrograman Web berbasis Framework (TIF1336)**
- **Anggota kelompok:**

| Nama | NIM |
|---|---|
| Satria Maulana | L200240042 |
| Nova Ayu Damayanti | L200240005 |

- **URL produksi:**

| Bagian | URL |
|---|---|
| Frontend (situs) | <https://mi-karanganyar.vercel.app> |
| API | <https://api-production-1ae85a7e.up.railway.app/api> |
| Swagger / dokumentasi API | <https://api-production-1ae85a7e.up.railway.app/api/docs/> |
| Panel admin (Django Admin) | <https://api-production-1ae85a7e.up.railway.app/admin/> |
| Domain sendiri | <https://mi-muhammadiyah-karanganyar.my.id> *(target; DNS belum diarahkan)* |

---

## 1. Profil AUM yang dipilih

| | |
|---|---|
| Nama | MI Muhammadiyah Karanganyar (MIM Karanganyar) |
| Jenis | AUM pendidikan (madrasah ibtidaiyah) |
| Wilayah / organisasi induk | Kabupaten Karanganyar, di bawah Pimpinan Daerah Muhammadiyah (PDM) Karanganyar |
| Alamat | Jl. Citarum I No. 9, Manggeh, Tegalgede, Kec. Karanganyar, Kabupaten Karanganyar, Jawa Tengah 57714 |
| Telepon | 0271-494485 |
| Email | mimuhkra1@gmail.com |
| Berdiri | 1 Januari 1974 |
| Kepala madrasah | Sartini, S.Pd., M.Pd. (periode 2025–2029) |
| Akreditasi | A |
| Jumlah siswa | 1.205 anak |
| Guru & karyawan | 104 orang |

**Sejarah singkat.** MI Muhammadiyah Karanganyar berdiri 1 Januari 1974 dengan Piagam Pendirian Nomor Lk/3.c/1223/Pgm.MI/1978 dari Kanwil Departemen Agama Provinsi Jawa Tengah dengan nama *Madrasah Ibtidaiyah Latihan PGA 6 tahun*, kemudian berubah menjadi MI Muhammadiyah Karanganyar melalui Piagam Nomor I.K/3.a/427/PGM/MI/1981 tertanggal 1 Juni 1981. Madrasah ini merupakan salah satu **Amal Usaha Muhammadiyah (AUM)** di Kabupaten Karanganyar dan menjalankan enam pilar pendidikan (*learning to know, to do, to be, to live together, to learn,* dan *to thought learn*) dengan metode pembelajaran berorientasi *multiple intelligences*.

**Keunggulan:** target hafalan 5 juz (metode Ummi & Muriqi), kelas ICP/Bilingual/Tahfidz/Reguler, ruang kelas ber-AC, kuota 28 anak/kelas, Madrasah Adiwiyata tingkat Nasional, 27 cabang ekstrakurikuler, serta juara lomba tingkat kabupaten hingga internasional.

**Visi:**

> Terwujudnya generasi berakhlak mulia, cerdas, unggul, peduli lingkungan dan berwawasan global berlandaskan nilai-nilai Islami

**Misi (ringkas):**

1. Menanamkan nilai-nilai keislaman dan akhlak mulia melalui pembiasaan ibadah dan keteladanan.
2. Meningkatkan mutu pembelajaran yang aktif, kreatif, dan berorientasi kebutuhan abad 21.
3. Mengembangkan potensi akademik dan non-akademik melalui kelas Reguler, Tahfidz, Bilingual, dan ICP.
4. Mewujudkan lingkungan belajar yang aman, nyaman, asri, dan menyenangkan.
5. Membangun kemitraan harmonis dengan orang tua, masyarakat, dan instansi terkait.
6. Mempersiapkan generasi muslim yang mampu bersaing di era globalisasi.
7. Menanamkan semangat bermuhammadiyah melalui pembinaan ideologi, organisasi, dan budaya persyarikatan.

### Tabel sumber data

Seluruh data riil madrasah diambil dari situs resminya, <https://mimkra.sch.id/>.

| Data | Sumber | Tanggal diambil |
|---|---|---|
| Profil, visi & misi, sejarah | <https://mimkra.sch.id/about/> , <https://mimkra.sch.id/profil/> | 8 Desember 2026 |
| Data pokok (akreditasi, statistik) | <https://mimkra.sch.id/about/> | 8 Desember 2026 |
| Guru & karyawan (96 data) | <https://mimkra.sch.id/guru/> , <https://mimkra.sch.id/civitas/> | 8 Desember 2026 |
| Program madrasah & fasilitas | <https://mimkra.sch.id/program-madrasah/> , <https://mimkra.sch.id/fasilitas/> | 8 Desember 2026 |
| Ekstrakurikuler (32 kegiatan) | <https://mimkra.sch.id/ekstrakurikuler/> | 28 Desember 2026 |
| Berita & pengumuman (712 postingan, 26 kategori) | <https://mimkra.sch.id/academics/> | 8 Desember 2026 |
| Arsip video (6 video) | <https://mimkra.sch.id/video/> | 28 Desember 2026 |
| Agenda kegiatan (contoh, dapat diedit admin) | dataset & admin | 28 Desember 2026 |

---

## 2. Arsitektur

```
┌────────────────────────┐         ┌─────────────────────────┐
│  Browser pengunjung     │  HTTPS  │  Frontend (Vite+React)  │
│  mi-karanganyar.vercel  ├────────►│  Vercel (CDN global)    │
│  .app + .my.id          │         │  mi-karanganyar.vercel.app
└───────────┬────────────┘         └───────────┬─────────────┘
            │                                  │ REST API (JSON)
            │                                  ▼
            │                    ┌─────────────────────────┐
            │                    │  Backend (Django + DRF) │
            │                    │  Railway (container)    │
            │                    │  api-production-...app  │
            │                    └───────┬─────────┬───────┘
            │                            │         │
            │              PostgreSQL 19 │         │ Media (gambar berita/
            │              (Railway DB)  │         │ profil) — filesystem
            │                            ▼         ▼
            │                     ┌──────────┐  ┌──────────────┐
            └────────────────────►│ Postgres │  │ Railway disk │
                                  └──────────┘  └──────────────┘

Panel admin (Django Admin) diakses pengurus lewat browser ke
https://api-production-.../admin/ (autentikasi session + CSRF).
```

- **Frontend** dipasang di **Vercel** (alasan: deploy otomatis dari GitHub, CDN global gratis, dukungan SPA rewrite untuk React Router).
- **Backend** dijalankan di **Railway** sebagai container (alasan: satu platform untuk app + PostgreSQL + environment secrets, mudah di-deploy dari repo).
- **Database** PostgreSQL 19 (service `Postgres` di Railway).
- Panel admin **Django Admin** dipakai pengurus untuk mengelola berita, agenda, pesan, pengurus, layanan, dan profil tanpa menyentuh kode.

### Kode yang dipakai ulang dari Tugas 1

Struktur dasar proyek (setup Vite + React Router, konfigurasi ESLint, pola komponen `Navbar`/`Footer`/`PageHero`, serta utilitas format tanggal) diadaptasi dari proyek Tugas 1 mata kuliah yang sama, dengan penyesuaian untuk integrasi API dan tema visual baru. Tidak ada kode yang disalin utuh dari pihak ketiga; library yang dipakai: React 19, React Router 7, Vite 8, lucide-react, react-markdown, Django 6, DRF, Simple JWT, drf-spectacular.

### Tabel kontribusi anggota

| Anggota | Kontribusi |
|---|---|
| Satria Maulana | Backend (model, serializer, view, admin, seed data), deploy Railway + PostgreSQL, integrasi CORS/CSRF |
| Nova Ayu Damayanti | Frontend (halaman, komponen, styling), deploy Vercel, konten & data profil, pengujian end-to-end |

*(Kedua anggota terlibat dalam perancangan arsitektur, review kode, dan penyusunan README.)*

---

## 3. Struktur repository

```
.
├── README.md                  ← file ini
├── backend/                   ← Django + DRF
│   ├── config/                ← settings, urls, pagination, schema
│   ├── apps/                  ← profile, management, services, news, agenda, messages, links
│   ├── tests/                 ← 38 pengujian API
│   ├── Dockerfile
│   ├── docker-compose.yml     ← compose db + api + web (port web 8080)
│   └── .env.example
├── frontend/                  ← Vite + React (situs publik)
│   ├── src/pages/             ← Home, Profil, Berita, Agenda, Kontak, Ekstrakurikuler, Video
│   ├── src/services/api.js    ← klien REST API
│   ├── Dockerfile, nginx.conf
│   ├── vercel.json            ← SPA rewrite untuk deploy Vercel
│   └── .env.example
└── data/                      ← dataset sumber (halaman & postingan Markdown) untuk seed
```

---

## 4. Menjalankan secara lokal (tanpa Docker)

### Prasyarat

- [uv](https://docs.astral.sh/uv/) (Python 3.12+)
- Node.js 18+ dan npm (diuji dengan Node 22)

### 4.1 Backend

```bash
cd backend
cp .env.example .env             # sekali saja; sesuaikan SECRET_KEY bila perlu
uv sync
uv run python manage.py migrate
uv run python manage.py seed_data     # mengisi data dari folder data/ (idempoten)
uv run python manage.py runserver     # → http://localhost:8000
```

- Swagger UI: <http://localhost:8000/api/docs/>
- Django Admin: <http://localhost:8000/admin/>
- Health check: <http://localhost:8000/health/>

`seed_data` membuat akun admin dari variabel `SEED_ADMIN_USERNAME` / `SEED_ADMIN_PASSWORD` pada `.env` (lokal: `admin` / `admin123`, **wajib diganti di produksi**).

### 4.2 Frontend

```bash
cd frontend
cp .env.example .env
npm install
npm run dev                      # → http://localhost:5173
```

Konfigurasi lewat `frontend/.env` (salinan `frontend/.env.example`):

```env
VITE_API_BASE_URL=http://localhost:8000/api
```

> **Urutan penting:** jalankan **backend dulu**, baru frontend. Jika backend belum jalan, halaman akan menampilkan pesan "Gagal memuat data".

### 4.3 Panduan penggunaan website

Buka <http://localhost:5173>. Rute yang tersedia:

| Rute | Halaman | Fitur & sumber data |
|---|---|---|
| `/` | Beranda | Statistik madrasah, 3 program unggulan, 3 berita terbaru, agenda, lokasi & peta |
| `/profil` | Profil Madrasah | Identitas, visi & misi, sejarah (`/api/profil/`) |
| `/profil/civitas-akademika` | Civitas Akademika | 96 guru & karyawan dari data guru + `/api/pengurus/`, filter kelompok |
| `/berita` | Berita & Pengumuman | 712 berita: pencarian, chip kategori, paginasi 6/halaman |
| `/berita/{slug}` | Detail Berita | Isi lengkap (Markdown), kategori, tautan sumber asli |
| `/agenda` | Agenda | Kegiatan madrasah (`/api/agenda/`) |
| `/ekstrakurikuler` | Ekstrakurikuler | 32 kegiatan dalam 6 bidang |
| `/video` | Arsip Video | 6 video YouTube |
| `/kontak` | Kontak & PPDB | Alamat/telepon/email, agenda, tautan terkait, formulir pesan |
| `/admin` | Panel Admin | Dialihkan ke Django Admin (`/admin/` di backend) |

**Cara memakai fitur utama:**

- **Mencari berita** — ketik kata kunci pada kolom pencarian di `/berita` (mencari judul, ringkasan, dan isi), lalu tekan *Cari*.
- **Filter kategori** — klik chip kategori (mis. `Prestasi`, `PPDB`, `Artikel`); klik *Semua* untuk menghapus filter.
- **Navigasi halaman** — gunakan tombol *← Sebelumnya / Berikutnya →* di bawah daftar berita (tepat 6 berita per halaman).
- **Mengirim pesan** — isi formulir di `/kontak` (nama, email, subjek, pesan). Pesan tersimpan di backend dan dibaca pengurus lewat Django Admin. Pengiriman dibatasi **5 pesan/menit** per IP.
- **Mengelola konten** — pengurus login ke Django Admin (`/admin/` di backend) untuk mengelola berita, kategori, agenda, pengurus, layanan, tautan, dan membaca pesan masuk tanpa menyentuh kode.

---

## 5. Menjalankan dengan Docker (tanpa Python/Node lokal)

Cocok untuk perangkat baru atau agar hasil identik antar device — cukup Docker:

```bash
cd backend
docker compose up --build        # db + api + web sekaligus
docker compose exec api python manage.py seed_data    # sekali saja
```

| Layanan | URL |
|---|---|
| Situs (frontend, nginx) | <http://localhost:8080> |
| API + Swagger | <http://localhost:8000/api/docs/> |

- Compose menjalankan tiga service: `db` (PostgreSQL 17 + healthcheck + volume), `api` (Django + Gunicorn, non-root), `web` (frontend dibuild di container `node:22-alpine`, dilayani nginx; path `/api` & `/media` di-proxy ke backend sehingga same-origin tanpa CORS).
- Media upload disimpan pada volume `media_data` agar gambar tidak hilang saat container dibuat ulang.
- Migrasi & collectstatic dijalankan otomatis oleh entrypoint sebelum Gunicorn.

---

## 6. Deployment produksi

| Bagian | Platform | URL |
|---|---|---|
| Frontend | Vercel | <https://mi-karanganyar.vercel.app> |
| Backend | Railway | <https://api-production-1ae85a7e.up.railway.app> |
| Database | PostgreSQL 19 (Railway) | internal Railway |

- Frontend di-deploy ke Vercel (project `mi-karanganyar`, dari folder `frontend/`); environment variable `VITE_API_BASE_URL` diisi dengan URL API produksi.
- Backend di-deploy dari folder `backend/` dengan `DATABASE_URL`, `SECRET_KEY`, `DEBUG=False`, `ALLOWED_HOSTS`, `CORS_ALLOWED_ORIGINS`, dan `CSRF_TRUSTED_ORIGINS` disimpan sebagai environment variable Railway (bukan di dalam kode).
- Migrasi database dijalankan otomatis oleh entrypoint (`backend/scripts/entrypoint.sh`) sebelum Gunicorn; data diisi sekali melalui perintah seed ke database produksi.
- **Domain sendiri:** `mi-muhammadiyah-karanganyar.my.id` (dan `www`) sudah diizinkan di backend (`ALLOWED_HOSTS`, CORS, CSRF); DNS ke Vercel tinggal diarahkan sesuai tabel di bawah.

### Record DNS domain (target konfigurasi)

| Domain | Tipe | Nilai | Keterangan |
|---|---|---|---|
| `mi-muhammadiyah-karanganyar.my.id` | A | `76.76.21.21` | Frontend (Vercel) |
| `www.mi-muhammadiyah-karanganyar.my.id` | CNAME | `cname.vercel-dns.com` | Frontend (Vercel) |

> Nilai final DNS ditampilkan oleh Vercel saat menambahkan domain pada project; sesuaikan bila Vercel memberikan record yang berbeda.

---

## 7. Environment variables

### Backend (lihat `backend/.env.example`)

| Variabel | Fungsi | Contoh |
|---|---|---|
| `SECRET_KEY` | Kunci rahasia Django | string acak unik |
| `DEBUG` | Mode debug (produksi wajib `False`) | `False` |
| `ALLOWED_HOSTS` | Host yang diizinkan (dipisah koma) | `.up.railway.app,.mi-muhammadiyah-karanganyar.my.id` |
| `DATABASE_URL` | Koneksi database | `postgresql://...` atau `sqlite:///db.sqlite3` |
| `CORS_ALLOWED_ORIGINS` | Origin frontend yang boleh memanggil API | `https://mi-karanganyar.vercel.app,...` |
| `CSRF_TRUSTED_ORIGINS` | Origin terpercaya untuk CSRF (login admin) | sama dengan CORS + URL API |
| `SEED_ADMIN_USERNAME` / `SEED_ADMIN_PASSWORD` | Akun admin awal untuk seed | `admin` / password kuat |

### Frontend (lihat `frontend/.env.example`)

| Variabel | Fungsi | Contoh |
|---|---|---|
| `VITE_API_BASE_URL` | Base URL REST API | `https://api-production-1ae85a7e.up.railway.app/api` |

### Penyimpanan token & sesi

- **Panel admin (Django Admin):** pengurus login lewat browser di `/admin/` dan sesi disimpan pada **cookie sesi Django** (`HttpOnly`, `SameSite=Lax`), dilindungi CSRF token + `CSRF_TRUSTED_ORIGINS` di backend.
- **REST API pengelolaan (`/api/kelola/...`):** memakai **JWT** (Simple JWT). Login lewat `POST /api/auth/token/` menghasilkan access token (15 menit) dan refresh token (1 hari); token dikirim pada header `Authorization: Bearer <token>` dan token dapat diuji langsung di Swagger.
- **Risiko & mitigasi:** bila token disimpan di `localStorage` (rencana dashboard frontend), token dapat dibaca skrip di halaman (XSS). Mitigasi saat ini: tidak ada skrip pihak ketiga, validasi input ketat di backend, masa berlaku access token pendek, refresh token di-rotasi dan di-blacklist saat logout.
- **Saat token expired:** request mendapat `HTTP 401`; klien melakukan refresh via `POST /api/auth/token/refresh/` dengan refresh token. Bila refresh juga gagal, pengguna login ulang.

---

## 8. Pengujian & verifikasi

```bash
# backend: 38 test API
cd backend && uv run python manage.py test tests

# frontend: lint + build produksi
cd frontend && npx eslint src/ && npm run build
```

Cek kesehatan produksi: `curl https://api-production-1ae85a7e.up.railway.app/health/` → `{"status": "ok"}`.

---

## 9. Atribusi & disclaimer

- Logo, foto, dan sebagian konten berasal dari situs resmi MI Muhammadiyah Karanganyar (<https://mimkra.sch.id/>) dan digunakan untuk keperluan tugas kuliah.
- **Website ini dibuat untuk memenuhi tugas mata kuliah Pemrograman Web berbasis Framework (TIF1336) dan bukan merupakan website resmi MI Muhammadiyah Karanganyar.** Untuk informasi resmi, silakan kunjungi situs resminya.
