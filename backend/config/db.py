"""Parser DATABASE_URL sederhana untuk SQLite dan PostgreSQL."""

from __future__ import annotations

from urllib.parse import parse_qs, unquote, urlparse


def parse_database_url(url: str) -> dict:
    """
    Ubah DATABASE_URL menjadi konfigurasi ``DATABASES`` Django.

    Contoh yang didukung::

        sqlite:///db.sqlite3                      # relatif terhadap BASE_DIR
        sqlite:////absolute/path/db.sqlite3       # path absolut
        sqlite://:memory:                         # database dalam memori
        postgresql://user:password@localhost:5432/dbname
        postgres://user:password@db:5432/dbname?sslmode=require
    """
    parsed = urlparse(url)
    scheme = (parsed.scheme or "").lower()

    if scheme in {"sqlite", "sqlite3"}:
        # sqlite:///path  -> netloc kosong, path = /path (relatif: tanpa awalan ganda)
        if parsed.netloc in {"", ":memory:"} and (parsed.path in {"", "/", ":memory:"}):
            name = ":memory:"
        else:
            name = unquote(parsed.path)
            # "sqlite:///db.sqlite3" menghasilkan path "/db.sqlite3";
            # buang satu garis miring agar tetap relatif.
            if name.startswith("//"):  # sqlite:////abs/path -> /abs/path
                pass
            elif name.startswith("/"):
                name = name[1:]
        return {"ENGINE": "django.db.backends.sqlite3", "NAME": name}

    if scheme in {"postgres", "postgresql"}:
        query = parse_qs(parsed.query)
        options = {}
        if "sslmode" in query:
            options["sslmode"] = query["sslmode"][0]
        return {
            "ENGINE": "django.db.backends.postgresql",
            "NAME": unquote(parsed.path.lstrip("/")),
            "USER": unquote(parsed.username or ""),
            "PASSWORD": unquote(parsed.password or ""),
            "HOST": parsed.hostname or "",
            "PORT": str(parsed.port or ""),
            "OPTIONS": options,
        }

    raise ValueError(
        f"Skema database '{scheme}' tidak didukung. Gunakan sqlite:// atau postgresql://."
    )
