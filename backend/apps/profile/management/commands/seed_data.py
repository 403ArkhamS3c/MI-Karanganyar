"""
Command ``seed_data`` — mengisi database dengan data awal dari dataset
``data/`` di root repository (hasil scraping mimkra.sch.id).

Sifatnya idempotent: boleh dijalankan berulang kali tanpa membuat
duplikasi data. Pembaruan dilakukan dengan ``update_or_create`` berdasarkan
kunci unik masing-masing entitas.

Pemakaian::

    uv run python manage.py seed_data

Variabel environment terkait:

- ``SEED_DATA_DIR``       -> lokasi folder ``data`` (default: ../data)
- ``SEED_ADMIN_USERNAME`` -> username admin yang dibuat (opsional)
- ``SEED_ADMIN_PASSWORD`` -> password admin yang diset (opsional)
"""

from __future__ import annotations

import html
import json
import os
import re
from datetime import datetime
from pathlib import Path

from django.conf import settings
from django.contrib.auth import get_user_model
from django.core.management.base import BaseCommand
from django.db import transaction
from django.utils import timezone
from django.utils.text import slugify

from apps.agenda.models import Agenda
from apps.links.models import Link
from apps.management.models import ManagementMember
from apps.news.models import Category, News
from apps.profile.models import Profile
from apps.services.models import Service

BACKEND_DIR = Path(__file__).resolve().parents[4]
DEFAULT_DATA_DIR = BACKEND_DIR.parent / "data"


def get_data_dir() -> Path:
    return Path(os.getenv("SEED_DATA_DIR", str(DEFAULT_DATA_DIR)))


# ---------------------------------------------------------------------------
# Utilitas parsing Markdown + front-matter
# ---------------------------------------------------------------------------


def parse_front_matter(text: str) -> tuple[dict, str]:
    """Pisahkan front-matter YAML sederhana dari isi body Markdown."""
    lines = text.splitlines()
    if not lines or lines[0].strip() != "---":
        return {}, text
    meta: dict[str, str] = {}
    end_idx = None
    for i in range(1, len(lines)):
        if lines[i].strip() == "---":
            end_idx = i
            break
        key, sep, value = lines[i].partition(":")
        if sep:
            meta[key.strip()] = value.strip().strip('"').strip()
    body = "\n".join(lines[end_idx + 1 :]) if end_idx is not None else text
    return meta, body


def strip_leading_h1(body: str) -> str:
    """Buang baris ``# Judul`` pertama (judul sudah dirender terpisah)."""
    lines = body.splitlines()
    for index, line in enumerate(lines):
        if not line.strip():
            continue
        if line.startswith("# "):
            return "\n".join(lines[index + 1 :]).strip("\n")
        break
    return body.strip("\n")


def make_excerpt(text: str, limit: int = 300) -> str:
    """Buat ringkasan pendek dari Markdown/teks biasa."""
    cleaned_lines = []
    for line in text.splitlines():
        stripped = line.strip()
        if not stripped or stripped.startswith(("#", "![", "|")):
            continue
        cleaned_lines.append(stripped)
    joined = " ".join(cleaned_lines)
    joined = re.sub(r"\[([^\]]*)\]\([^)]*\)", r"\1", joined)  # markdown link
    joined = re.sub(r"[*_`]+", "", joined)
    joined = re.sub(r"\s+", " ", joined).strip()
    if len(joined) <= limit:
        return joined
    return joined[:limit].rsplit(" ", 1)[0] + "…"


def strip_html(text: str) -> str:
    return html.unescape(re.sub(r"<[^>]+>", "", text)).strip()


def parse_iso_datetime(value: str) -> datetime | None:
    try:
        return datetime.fromisoformat(value)
    except (TypeError, ValueError):
        return None


def aware(dt: datetime | None) -> datetime | None:
    if dt is None:
        return None
    if timezone.is_naive(dt):
        return timezone.make_aware(dt, timezone.get_current_timezone())
    return dt


# ---------------------------------------------------------------------------
# Sumber data tambahan dari dump JSON mentah
# ---------------------------------------------------------------------------


def load_raw() -> dict:
    raw_path = get_data_dir() / "raw" / "scraped_raw.json"
    if not raw_path.exists():
        return {}
    try:
        with raw_path.open(encoding="utf-8") as handle:
            return json.load(handle)
    except (OSError, json.JSONDecodeError):
        return {}


# ---------------------------------------------------------------------------
# Seeder per entitas
# ---------------------------------------------------------------------------

PROFILE_DATA = {
    "name": "MI Muhammadiyah Karanganyar",
    "tagline": "Madrasahnya Para Juara, Cerdas, Kreatif, Sholeh",
    "description": (
        "MI Muhammadiyah Karanganyar berdiri 1 Januari 1974 dan merupakan salah satu "
        "Amal Usaha Muhammadiyah (AUM) di Kabupaten Karanganyar. Madrasah ini menjalankan "
        "enam pilar pendidikan dengan metode pembelajaran berorientasi multiple "
        "intelligences, serta menargetkan hafalan Al-Qur'an 5 juz bagi peserta didik."
    ),
    "address": (
        "Jl. Citarum I No. 9, Manggeh, Tegalgede, Kec. Karanganyar, "
        "Kabupaten Karanganyar, Jawa Tengah 57714"
    ),
    "phone": "0271-494485",
    "email": "mimuhkra1@gmail.com",
    "website": "https://mimkra.sch.id",
    "founded_date": datetime(1974, 1, 1).date(),
    "accreditation": "A",
    "headmaster": "Sartini, S.Pd., M.Pd.",
    "student_count": 1205,
    "teacher_count": 104,
    "vision": (
        "Terwujudnya generasi berakhlak mulia, cerdas, unggul, peduli lingkungan "
        "dan berwawasan global berlandaskan nilai-nilai Islami"
    ),
    "mission": [
        "Menanamkan nilai-nilai keislaman dan akhlak mulia dalam setiap aspek kehidupan peserta didik melalui pembiasaan ibadah dan keteladanan.",
        "Meningkatkan mutu pembelajaran dengan pendekatan yang aktif, kreatif, dan berorientasi pada kebutuhan abad 21.",
        "Mengembangkan potensi akademik dan non-akademik peserta didik melalui program kelas reguler, Tahfidz, Bilingual, dan International Class Program (ICP).",
        "Mewujudkan lingkungan belajar yang aman, nyaman, asri, peduli terhadap pelestarian sumber daya alam sekitar dan menyenangkan untuk mendukung perkembangan intelektual, emosional, dan spiritual peserta didik.",
        "Membangun kemitraan yang harmonis dengan orang tua, masyarakat, dan instansi terkait dalam rangka mewujudkan pendidikan yang berkemajuan.",
        "Mempersiapkan generasi muslim yang mampu bersaing di era globalisasi tanpa meninggalkan nilai-nilai keislaman.",
        "Menanamkan semangat bermuhammadiyah melalui kegiatan pembinaan ideologi, organisasi, dan budaya persyarikatan.",
    ],
}


def seed_profile() -> str:
    profile = Profile.get_solo()
    if profile is None:
        Profile.objects.create(pk=1, **PROFILE_DATA)
        return "dibuat"
    for field, value in PROFILE_DATA.items():
        setattr(profile, field, value)
    profile.save()
    return "diperbarui"


def seed_categories(raw: dict) -> dict[str, Category]:
    """Buat kategori dari dump JSON (atau daftar nama pada front-matter)."""
    mapping: dict[str, Category] = {}
    categories_raw = raw.get("categories") or []
    for item in categories_raw:
        name = item.get("name")
        if not name:
            continue
        category, _ = Category.objects.get_or_create(
            name=name, defaults={"slug": item.get("slug") or slugify(name)}
        )
        mapping[name] = category
    return mapping


def build_category_id_map(raw: dict) -> dict[int, int]:
    """
    Peta ID kategori WordPress -> PK kategori lokal.

    ID pada dump JSON bukan PK database lokal, sehingga harus dipetakan
    berdasarkan nama kategori.
    """
    id_map: dict[int, int] = {}
    for item in raw.get("categories") or []:
        name = item.get("name")
        if not name:
            continue
        category = Category.objects.filter(name=name).first()
        if category is not None:
            id_map[item["id"]] = category.pk
    return id_map


def seed_news(raw: dict) -> tuple[int, int]:
    """Sinkronkan seluruh ``data/posts/*.md`` ke model News."""
    posts_dir = get_data_dir() / "posts"
    if not posts_dir.exists():
        return 0, 0

    raw_posts = {item.get("id"): item for item in (raw.get("posts") or [])}
    name_to_category = {
        category.name: category for category in Category.objects.all()
    }
    wp_id_to_local = build_category_id_map(raw)

    created = updated = 0
    for path in sorted(posts_dir.glob("*.md")):
        try:
            text = path.read_text(encoding="utf-8")
        except OSError:
            continue
        meta, body = parse_front_matter(text)
        slug = meta.get("slug") or path.stem
        title = meta.get("title") or slug.replace("-", " ").title()
        if not slug:
            continue

        body = strip_leading_h1(body)
        raw_post = raw_posts.get(int(meta["id"])) if meta.get("id", "").isdigit() else None

        # Ringkasan: prioritaskan excerpt dari dump WordPress.
        excerpt = ""
        if raw_post and isinstance(raw_post.get("excerpt"), dict):
            excerpt = strip_html(raw_post["excerpt"].get("rendered") or "")
        if not excerpt:
            excerpt = make_excerpt(body)

        published_at = aware(parse_iso_datetime(meta.get("date", "")))
        source_url = meta.get("url", "")
        status = News.Status.DRAFT
        if raw_post is None or raw_post.get("status") == "publish":
            status = News.Status.PUBLISHED if published_at else News.Status.DRAFT

        defaults = {
            "title": title,
            "excerpt": excerpt,
            "content": body,
            "status": status,
            "published_at": published_at,
            "source_url": source_url,
        }
        news, was_created = News.objects.update_or_create(slug=slug, defaults=defaults)
        if was_created:
            created += 1
        else:
            updated += 1

        # Kategori: dari ID pada dump JSON bila tersedia, fallback ke nama.
        category_ids: list[int] = []
        if raw_post:
            category_ids = [
                wp_id_to_local[pk]
                for pk in raw_post.get("categories") or []
                if pk in wp_id_to_local
            ]
        if not category_ids:
            try:
                names = json.loads(meta.get("categories", "[]"))
            except json.JSONDecodeError:
                names = []
            category_ids = [
                name_to_category[name].pk
                for name in names
                if name in name_to_category
            ]
        news.categories.set(category_ids)

    return created, updated


def seed_pengurus() -> int:
    """
    Ambil pengurus struktural dari ``data/pages/guru.md``.

    Hanya posisi struktural (mengandung "kepala" atau "bendahara") yang
    dianggap pengurus — guru dan petugas operasional tidak disertakan.
    """
    guru_path = get_data_dir() / "pages" / "guru.md"
    if not guru_path.exists():
        return 0
    text = guru_path.read_text(encoding="utf-8")

    count = 0
    pattern = re.compile(r"^\s*(\d+)\|\s*([^|]+?)\s*\|\s*([^|\n]+?)\s*$", re.MULTILINE)
    for match in pattern.finditer(text):
        order_raw, name, position = match.groups()
        name = name.strip()
        position = position.strip()
        if not name or not position:
            continue
        if not re.search(r"kepala|bendahara", position, re.IGNORECASE):
            continue  # bukan pengurus struktural
        period = ""
        if position.lower() == "kepala madrasah":
            period = "2025–2029"  # periode kepala madrasah (sumber: README)
        ManagementMember.objects.update_or_create(
            name=name,
            position=position,
            defaults={"order": int(order_raw), "period": period, "is_published": True},
        )
        count += 1
    return count


def clean_markdown_lines(text: str, drop_heading_prefix: str | None = None) -> str:
    """Rapikan body Markdown: buang baris gambar/link kosong & spasi berlebih."""
    kept: list[str] = []
    for line in text.splitlines():
        line = re.sub(r"\[\]\([^)]*\)", "", line).strip()  # link gambar kosong
        if not line:
            continue
        if drop_heading_prefix and line.startswith(drop_heading_prefix):
            continue
        kept.append(line)
    return "\n\n".join(kept).strip()


def paragraphs_before_table(text: str) -> str:
    """Ambil paragraf sebelum tabel Markdown dimulai."""
    lines: list[str] = []
    for line in text.splitlines():
        stripped = line.strip()
        if re.match(r"^(NO\.?|No)\.?\s*\|", stripped) or stripped.startswith("---|"):
            break
        lines.append(line)
    return clean_markdown_lines("\n".join(lines))


def parse_program_services(text: str) -> list[tuple[str, str]]:
    """Ekstrak section ``# Judul`` dari halaman program menjadi daftar layanan."""
    _, body = parse_front_matter(text)
    sections: list[tuple[str, list[str]]] = []
    current_title: str | None = None
    current_lines: list[str] = []
    for line in body.splitlines():
        if line.startswith("# ") and not line.startswith("## "):
            if current_title:
                sections.append((current_title, current_lines))
            current_title = line[2:].strip()
            current_lines = []
            continue
        if current_title is None:
            continue
        # Buang subheading pemisah "### Program Madrasah".
        if line.strip().startswith("###") and "rogram madrasah" in line.lower():
            continue
        current_lines.append(line)
    if current_title:
        sections.append((current_title, current_lines))

    services: list[tuple[str, str]] = []
    for title, lines in sections:
        if title.lower() == "program madrasah":  # intro, bukan program
            continue
        description = clean_markdown_lines("\n".join(lines))
        if description:
            services.append((title, description))
    return services


def seed_services() -> int:
    pages_dir = get_data_dir() / "pages"
    entries: list[tuple[str, str]] = []

    program_path = pages_dir / "program-madrasah.md"
    if program_path.exists():
        entries.extend(parse_program_services(program_path.read_text(encoding="utf-8")))

    fasilitas_path = pages_dir / "fasilitas.md"
    if fasilitas_path.exists():
        _, body = parse_front_matter(fasilitas_path.read_text(encoding="utf-8"))
        description = clean_markdown_lines(body)
        if description:
            entries.append(("Fasilitas Madrasah", description))

    ekstra_path = pages_dir / "ekstrakurikuler.md"
    if ekstra_path.exists():
        _, body = parse_front_matter(ekstra_path.read_text(encoding="utf-8"))
        description = paragraphs_before_table(body)
        if description:
            entries.append(("Ekstrakurikuler", description))

    for order, (title, description) in enumerate(entries, start=1):
        Service.objects.update_or_create(
            slug=slugify(title),
            defaults={
                "title": title,
                "description": description,
                "order": order,
                "is_published": True,
            },
        )
    return len(entries)


# Data contoh agenda — sumber dataset tidak memuat jadwal kegiatan,
# sehingga diisi beberapa contoh yang bisa diedit melalui Django Admin.
AGENDA_SAMPLES = [
    {
        "title": "Penilaian Akhir Semester Ganjil 2026/2027",
        "description": "Pelaksanaan Penilaian Akhir Semester (PAS) seluruh kelas.",
        "location": "MI Muhammadiyah Karanganyar",
        "start_time": datetime(2026, 12, 14, 7, 30),
        "end_time": datetime(2026, 12, 19, 12, 0),
    },
    {
        "title": "Libur Semester Ganjil 2026/2027",
        "description": "Libur semester ganjil bagi seluruh warga madrasah.",
        "location": "",
        "start_time": datetime(2026, 12, 21, 0, 0),
        "end_time": datetime(2027, 1, 2, 23, 59),
    },
    {
        "title": "Pendaftaran Peserta Didik Baru 2028/2029",
        "description": "Penerimaan Peserta Didik Baru (PMBM) tahun ajaran 2028/2029.",
        "location": "Ruang Tata Usaha",
        "start_time": datetime(2026, 12, 1, 8, 0),
        "end_time": datetime(2027, 3, 31, 15, 0),
    },
    {
        "title": "Awal Semester Genap 2026/2027",
        "description": "Kegiatan belajar mengajar semester genap dimulai.",
        "location": "MI Muhammadiyah Karanganyar",
        "start_time": datetime(2027, 1, 4, 7, 0),
        "end_time": datetime(2027, 1, 4, 15, 0),
    },
]


def seed_agenda() -> int:
    for item in AGENDA_SAMPLES:
        Agenda.objects.update_or_create(
            title=item["title"],
            defaults={
                "description": item["description"],
                "location": item["location"],
                "start_time": aware(item["start_time"]),
                "end_time": aware(item["end_time"]),
                "is_published": True,
            },
        )
    return len(AGENDA_SAMPLES)


LINK_SAMPLES = [
    {
        "title": "Website Resmi MI Muhammadiyah Karanganyar",
        "url": "https://mimkra.sch.id",
        "description": "Situs resmi madrasah.",
        "order": 1,
    },
    {
        "title": "Pendaftaran Peserta Didik Baru 2028/2029",
        "url": "http://bit.ly/inden20282029",
        "description": "Formulir penerimaan peserta didik baru.",
        "order": 2,
    },
    {
        "title": "Muhammadiyah",
        "url": "https://www.muhammadiyah.or.id",
        "description": "Situs resmi Pimpinan Pusat Muhammadiyah.",
        "order": 3,
    },
    {
        "title": "Kementerian Agama Republik Indonesia",
        "url": "https://www.kemenag.go.id",
        "description": "Situs resmi Kemenag RI.",
        "order": 4,
    },
    {
        "title": "Kementerian Pendidikan, Kebudayaan, Riset, dan Teknologi",
        "url": "https://www.kemdikbud.go.id",
        "description": "Situs resmi Kemendikbudristek.",
        "order": 5,
    },
]


def seed_links() -> int:
    for item in LINK_SAMPLES:
        Link.objects.update_or_create(
            url=item["url"],
            defaults={
                "title": item["title"],
                "description": item["description"],
                "order": item["order"],
                "is_published": True,
            },
        )
    return len(LINK_SAMPLES)


def seed_admin_user() -> str:
    """Buat akun admin bila SEED_ADMIN_USERNAME & SEED_ADMIN_PASSWORD diisi."""
    username = os.getenv("SEED_ADMIN_USERNAME", "").strip()
    password = os.getenv("SEED_ADMIN_PASSWORD", "")
    if not username or not password:
        return "dilewati"
    User = get_user_model()
    user, created = User.objects.get_or_create(
        username=username,
        defaults={"is_staff": True, "is_superuser": True},
    )
    if not created:
        user.is_staff = True
        user.is_superuser = True
    user.set_password(password)
    user.save()
    return "dibuat" if created else "diperbarui"


# ---------------------------------------------------------------------------
# Command
# ---------------------------------------------------------------------------


class Command(BaseCommand):
    help = (
        "Mengisi data awal (profil, pengurus, layanan, berita, agenda, tautan) "
        "dari folder data/ hasil scraping. Idempotent — aman dijalankan berulang."
    )

    @transaction.atomic
    def handle(self, *args, **options):
        data_dir = get_data_dir()
        if not data_dir.exists():
            self.stderr.write(
                self.style.ERROR(
                    f"Folder data tidak ditemukan: {data_dir}. "
                    "Atur lokasi lewat variabel SEED_DATA_DIR."
                )
            )
            return

        raw = load_raw()

        self.stdout.write(f"Membaca data dari: {data_dir}")

        self.stdout.write(f"- Profil: {seed_profile()}")

        seed_categories(raw)
        category_count = Category.objects.count()
        self.stdout.write(f"- Kategori: {category_count} tersimpan")

        created, updated = seed_news(raw)
        self.stdout.write(
            f"- Berita: {created} baru, {updated} diperbarui "
            f"(total {News.objects.count()})"
        )

        pengurus_count = seed_pengurus()
        self.stdout.write(f"- Pengurus: {pengurus_count} posisi struktural")

        services_count = seed_services()
        self.stdout.write(f"- Layanan: {services_count} program/layanan")

        agenda_count = seed_agenda()
        self.stdout.write(f"- Agenda: {agenda_count} contoh jadwal")

        links_count = seed_links()
        self.stdout.write(f"- Tautan: {links_count} tautan")

        admin_status = seed_admin_user()
        self.stdout.write(f"- Admin ({os.getenv('SEED_ADMIN_USERNAME', 'tanpa username')}): {admin_status}")

        self.stdout.write(self.style.SUCCESS("Seed data selesai."))
