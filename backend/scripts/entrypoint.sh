#!/bin/sh
# Entry point container API: migrasi -> collectstatic -> Gunicorn.
set -e

echo "[entrypoint] Menjalankan migrasi database..."
python manage.py migrate --noinput

echo "[entrypoint] Mengumpulkan static files..."
python manage.py collectstatic --noinput

echo "[entrypoint] Menjalankan Gunicorn..."
exec gunicorn config.wsgi:application \
    --bind 0.0.0.0:8000 \
    --workers "${GUNICORN_WORKERS:-3}" \
    --access-logfile - \
    --error-logfile -
