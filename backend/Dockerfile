# Backend website MI Muhammadiyah Karanganyar
# Base image Python slim sesuai syarat tugas (Python 3.12+).
FROM python:3.12-slim

# uv untuk instalasi dependensi berdasarkan uv.lock
COPY --from=ghcr.io/astral-sh/uv:latest /uv /uvx /bin/

WORKDIR /app

ENV UV_COMPILE_BYTECODE=1 \
    UV_LINK_MODE=copy \
    UV_NO_CACHE=1 \
    PATH="/app/.venv/bin:$PATH" \
    PYTHONUNBUFFERED=1

# Instal dependensi lebih dulu agar lapisan image tidak berubah
# hanya karena perubahan kode.
COPY pyproject.toml uv.lock ./
RUN uv sync --frozen --no-install-project

COPY . .

# Jalankan proses sebagai user non-root.
RUN useradd --create-home --uid 1000 app \
    && mkdir -p /app/media /app/staticfiles /data \
    && chown -R app:app /app
USER app

EXPOSE 8000

ENTRYPOINT ["/app/scripts/entrypoint.sh"]
