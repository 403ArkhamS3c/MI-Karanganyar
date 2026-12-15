# Backend — Website MI Muhammadiyah Karanganyar

REST API untuk website resmi **MI Muhammadiyah Karanganyar** dibangun dengan
**Django 6 + Django REST Framework**, autentikasi **Simple JWT**, dokumentasi
**Swagger (drf-spectacular)**, dan **PostgreSQL** untuk produksi.

Dokumen ini adalah **kontrak integrasi untuk frontend developer** — bentuk
endpoint, parameter, dan response di bawah ini yang disepakati bersama.

---

## 1. Prasyarat

- Python 3.12+ dan [uv](https://docs.astral.sh/uv/)
- Docker & Docker Compose (untuk jalur PostgreSQL/produksi)

## 2. Menjalankan secara lokal (SQLite)

```bash
cd backend
cp .env.example .env            # sesuaikan nilai, terutama SECRET_KEY
uv sync                         # instal dependensi sesuai uv.lock
uv run python manage.py migrate
uv run python manage.py seed_data
uv run python manage.py runserver
```

Server: `http://localhost:8000`

> `seed_data` bersifat **idempotent** — aman dijalankan berulang. Perintah ini
> membaca dataset di `../data` (hasil scraping mimkra.sch.id) dan mengisi
> profil, kategori, 712 berita, pengurus struktural, layanan, agenda contoh,
> serta tautan. Lokasi dataset dapat diubah dengan variabel `SEED_DATA_DIR`.

### Akun admin

`seed_data` membuat akun dari variabel `SEED_ADMIN_USERNAME` /
`SEED_ADMIN_PASSWORD` pada `.env`. Alternatif manual:

```bash
uv run python manage.py createsuperuser
```

Login: `POST /api/auth/token/` dengan `username` + `password`.
Django Admin tersedia di `/admin/`.

### Menjalankan pengujian

```bash
uv run python manage.py test tests
```

38 pengujian API (daftar berita, draft, pencarian, pagination 6/halaman,
daftar kategori, 401/403 kelola, login JWT, pesan kontak + throttling 429,
filter agenda, upload gambar, dsb.).

## 3. Menjalankan dengan Docker (PostgreSQL 17 + frontend)

Seluruh stack bisa dijalankan **hanya dengan Docker** — tanpa perlu
Python, uv, Node, atau npm terpasang di perangkat (aman dari perbedaan
versi antar device).

```bash
cd backend
docker compose up --build
docker compose exec api python manage.py seed_data
```

- **Situs (frontend):** `http://localhost:8080` (service `web`, port via `WEB_PORT`)
- **API:** `http://localhost:8000` — Swagger di `/api/docs/`
- **Frontend:** build React/Vite di dalam container `node:22-alpine`,
  dilayani nginx; path `/api` & `/media` di-proxy ke service `api`
  (same-origin, jadi tidak perlu CORS)
- PostgreSQL: service `db`, volume `postgres_data`
- Media upload: volume `media_data` (persisten, dibaca nginx & Django)
- Dataset: di-mount read-only ke `/data`
- Migrasi & collectstatic dijalankan otomatis oleh entrypoint sebelum Gunicorn.

> Bila kredensial `POSTGRES_USER`/`POSTGRES_PASSWORD` diubah, sesuaikan juga
> `DATABASE_URL` di `docker-compose.yml`/`.env`.

## 4. Dokumentasi API

| URL | Isi |
|---|---|
| `http://localhost:8000/api/docs/` | Swagger UI (bisa dicoba langsung) |
| `http://localhost:8000/api/schema/` | Skema OpenAPI (YAML/JSON) |
| `http://localhost:8000/health/` | Health check `{"status": "ok"}` |

Swagger menandai endpoint mana yang **publik** dan mana yang memerlukan
**JWT** (ikon gembok + skema `Authorization: Bearer <token>`).

---

## 5. Kontrak endpoint

### 5.1 Endpoint publik (tanpa token)

| Method | Endpoint | Keterangan |
|---|---|---|
| GET | `/api/profil/` | Profil madrasah (satu objek) |
| GET | `/api/pengurus/` | Daftar pengurus struktural (list polos, tanpa pagination) |
| GET | `/api/layanan/` | Daftar layanan/program (paginated 10/halaman) |
| GET | `/api/layanan/{slug}/` | Detail layanan |
| GET | `/api/berita/` | Daftar berita **published**, **6/halaman** |
| GET | `/api/berita/{slug}/` | Detail berita (termasuk `content`) |
| GET | `/api/kategori/` | Kategori pada berita terbit (untuk filter UI, tanpa paginasi) |
| GET | `/api/agenda/` | Daftar agenda tayang |
| POST | `/api/pesan/` | Kirim pesan kontak (throttled) |
| GET | `/api/tautan/` | Daftar tautan aktif (list polos) |

**Parameter query:**

| Endpoint | Parameter | Contoh |
|---|---|---|
| `/api/berita/` | `search` (judul, ringkasan, isi) | `/api/berita/?search=adiwiyata` |
| `/api/berita/` | `kategori` (slug kategori) | `/api/berita/?kategori=prestasi` |
| `/api/berita/` | `page` (1..n, **maks 6 item/halaman**) | `/api/berita/?page=2` |
| `/api/agenda/` | `tanggal` (`YYYY-MM-DD`, berdasar waktu mulai) | `/api/agenda/?tanggal=2026-12-20` |
| `/api/layanan/`, `/api/kelola/berita/` | `page`, `page_size` (maks 50) | `?page_size=20` |

**Contoh response daftar berita (paginated):**

```json
{
  "count": 712,
  "next": "http://localhost:8000/api/berita/?page=2",
  "previous": null,
  "results": [
    {
      "id": 8089,
      "title": "Kasi Penma Karanganyar Berikan Pembinaan...",
      "slug": "kasi-penma-karanganyar-berikan-pembinaan...",
      "excerpt": "KARANGANYAR – MI Muhammadiyah Karanganyar...",
      "image": null,
      "status": "published",
      "published_at": "2026-12-05T22:38:14+07:00",
      "categories": [{"id": 5, "name": "Berita", "slug": "berita"}],
      "source_url": "https://mimkra.sch.id/..."
    }
  ]
}
```

> Daftar berita **tidak** memuat `content` (hemat bandwidth); `content`
> (Markdown) hanya ada pada detail `/api/berita/{slug}/`.

**Kirim pesan kontak** — `POST /api/pesan/` (`application/json`):

```json
{
  "name": "Budi Santoso",
  "email": "budi@example.com",
  "subject": "Pendaftaran siswa baru",
  "body": "Assalamualaikum, saya ingin menanyakan ..."
}
```

- Wajib: `name` (≤150), `email` (format valid), `subject` (≤200), `body` (≤2000).
- Sukses: `201`. Gagal validasi: `400` berbentuk `{"field": ["pesan"]}`.
- Throttling: `5/menit` per IP (default) → `429` bila berlebih.

### 5.2 Autentikasi

| Method | Endpoint | Body | Response |
|---|---|---|---|
| POST | `/api/auth/token/` | `{"username", "password"}` | `200 {"access", "refresh"}` / `401` |
| POST | `/api/auth/token/refresh/` | `{"refresh"}` | `200 {"access"}` |
| POST | `/api/auth/logout/` | `{"refresh"}` + Bearer | `200` — refresh token di-blacklist |
| GET | `/api/auth/me/` | Bearer | `200` info user (username, is_staff, groups) |

- Access token: **15 menit** (env `JWT_ACCESS_MINUTES`), refresh: **1 hari**
  (env `JWT_REFRESH_DAYS`), rotasi + blacklist aktif.
- Login menghasilkan **401** saat kredensial salah; login juga di-throttle
  (`10/menit`, env `AUTH_THROTTLE_RATE`).

### 5.3 Endpoint pengelolaan (JWT + peran editor)

| Method | Endpoint | Keterangan |
|---|---|---|
| GET | `/api/kelola/berita/` | Semua berita termasuk draft |
| POST | `/api/kelola/berita/` | Buat berita (`multipart/form-data` bila ada gambar) |
| GET | `/api/kelola/berita/{id}/` | Detail satu berita |
| PUT/PATCH | `/api/kelola/berita/{id}/` | Ubah berita |
| DELETE | `/api/kelola/berita/{id}/` | Hapus berita |
| GET | `/api/kelola/pesan/` | Pesan masuk |
| GET | `/api/kelola/pesan/{id}/` | Detail pesan |
| PATCH | `/api/kelola/pesan/{id}/` | `{"is_read": true}` menandai sudah dibaca |

**Peran editor** (`apps/management/permissions.py`): `is_superuser`,
`is_staff`, atau anggota grup `editor`/`admin`.

| Skenario | Status |
|---|---|
| Tanpa token | **401** |
| Token valid, tanpa peran | **403** |
| Token valid + peran editor | 200/201/204 |

**Query kelola berita:** `search`, `status=draft|published`, `page`,
`page_size` (maks 50).

### 5.4 Upload gambar berita

- Field: `image`, tipe **JPEG/PNG/WebP** (divalidasi dari konten file via
  Pillow, bukan sekadar ekstensi), **maks 2 MB**.
- Kirim sebagai `multipart/form-data` bersama field lain.
- Response memuat URL gambar relatif, mis. `"/media/berita/foto.png"` —
  frontend menggabungkan dengan base URL media.

### 5.5 Format error

```json
{"title": ["This field is required."]}
{"detail": "Authentication credentials were not provided."}
```

Status: `200/201/204` sukses · `400` validasi · `401` belum login ·
`403` tanpa izin · `404` tidak ada · `429` terlalu banyak request.

---

## 6. Variabel environment

Lihat [.env.example](.env.example). Ringkasan:

| Variabel | Default | Fungsi |
|---|---|---|
| `SECRET_KEY` | (dev) | Kunci rahasia Django — **wajib** di produksi |
| `DEBUG` | `True` | `False` pada produksi |
| `ALLOWED_HOSTS` | `localhost,127.0.0.1` | Host yang diizinkan |
| `DATABASE_URL` | SQLite lokal | `postgresql://...` untuk produksi |
| `CORS_ALLOWED_ORIGINS` | `http://localhost:3000` | Origin frontend yang diizinkan |
| `CSRF_TRUSTED_ORIGINS` | `http://localhost:3000` | Origin tepercaya CSRF |
| `JWT_ACCESS_MINUTES` | `15` | Masa berlaku access token |
| `JWT_REFRESH_DAYS` | `1` | Masa berlaku refresh token |
| `CONTACT_THROTTLE_RATE` | `5/min` | Batas kirim pesan kontak |
| `AUTH_THROTTLE_RATE` | `10/min` | Batas percobaan login |
| `SEED_DATA_DIR` | `../data` | Lokasi dataset seed |
| `SEED_ADMIN_USERNAME/PASSWORD` | — | Akun admin hasil seed |

## 7. Struktur proyek

```text
backend/
├── config/                 # settings, urls, db, pagination, schema, health
├── apps/
│   ├── profile/            # profil madrasah + auth + command seed_data
│   ├── management/         # pengurus + permission khusus
│   ├── services/           # layanan/program
│   ├── news/               # berita, kategori, publik & kelola
│   ├── agenda/             # kegiatan + filter tanggal
│   ├── messages/           # pesan kontak + kelola (label: contact_messages)
│   └── links/              # tautan eksternal
├── tests/                  # 37 pengujian API
├── scripts/entrypoint.sh   # migrate -> collectstatic -> gunicorn
├── Dockerfile
├── docker-compose.yml      # db (PostgreSQL 17) + api + web (frontend/nginx)
├── .env.example
└── README.md               # dokumen ini
```

## 8. Checklist produksi

- [ ] `DEBUG=False`, `SECRET_KEY` dari secret manager
- [ ] `ALLOWED_HOSTS` & `CORS_ALLOWED_ORIGINS` hanya domain produksi
- [ ] HTTPS aktif (proxy terdepan: Nginx/Caddy/dll.)
- [ ] PostgreSQL produksi terjangkau dari backend
- [ ] Media upload persisten (volume permanen atau object storage:
      Cloudinary/Supabase Storage/Cloudflare R2)
- [ ] `/api/docs/` tetap dapat diakses tim (atau disembunyikan sesuai kebijakan)
- [ ] Tidak ada `.env`/secret dalam Git

## 9. Catatan

- **Agenda contoh**: dataset scraping tidak memuat jadwal kegiatan, sehingga
  `seed_data` mengisi 4 agenda contoh (PAS, libur, PMBM, awal semester) —
  silakan diedit/dihapus lewat Django Admin atau API kelola.
- **Pengurus** diambil hanya dari posisi struktural (kepala/wakil kepala/
  bendahara) pada data guru resmi — bukan seluruh guru.
- Perubahan kontrak API wajib dikomunikasikan ke frontend developer sebelum
  digabung ke branch utama.
