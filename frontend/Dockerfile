# Frontend website MI Muhammadiyah Karanganyar (React19 + Vite8).
#
# Strategi: build statis di dalam container Node (versi Node host TIDAK
# berpengaruh), lalu dilayani nginx. Endpoint /api dan /media di-proxy ke
# container backend sehingga browser hanya melihat satu origin (tanpa CORS).
#
# Build:  docker build -t mi-karanganyar-web ../frontend
# Jalankan: lewat docker compose di folder backend/ (service `web`).

# ---------- Tahap1: build aset ----------
FROM node:22-alpine AS build

WORKDIR /app

# Instal dependensi lebih dulu agar lapisan image tidak berubah
# hanya karena perubahan kode.
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

COPY . .

# URL API dibake saat build. Default relatif "/api" → di-proxy nginx ke
# backend (same-origin, CORS tidak diperlukan). Nilai process.env
# mengalahkan berkas .env di Vite, jadi override ini selalu menang.
ARG VITE_API_BASE_URL=/api
ENV VITE_API_BASE_URL=$VITE_API_BASE_URL

RUN npm run build

# ---------- Tahap2: sajikan dengan nginx ----------
FROM nginx:1.27-alpine

# Konfigurasi server: fallback SPA + proxy /api & /media ke backend.
COPY nginx.conf /etc/nginx/conf.d/default.conf

COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE80
