"""Kelas dasar dan pembantu untuk pengujian API."""

from __future__ import annotations

import shutil
import tempfile

from django.core.cache import cache
from django.test import override_settings
from django.utils import timezone
from rest_framework.test import APITestCase

from apps.news.models import News
from apps.profile.models import Profile


def create_news(title: str, **kwargs) -> News:
    """Membuat satu entri berita untuk keperluan pengujian."""
    status = kwargs.pop("status", News.Status.PUBLISHED)
    published_at = kwargs.pop("published_at", timezone.now())
    content = kwargs.pop("content", f"Isi berita {title}.")
    return News.objects.create(
        title=title,
        status=status,
        published_at=published_at,
        content=content,
        **kwargs,
    )


class BaseAPITestCase(APITestCase):
    """
    Dasar pengujian API.

    - Membersihkan cache setiap test agar hitungan throttle tidak bocor
      antar test.
    - Mengarahkan MEDIA_ROOT ke folder sementara agar file upload hasil
      test tidak menumpuk di folder media proyek.
    """

    def setUp(self):
        cache.clear()
        self._media_dir = tempfile.mkdtemp(prefix="mi_karanganyar_test_media_")
        self._media_override = override_settings(MEDIA_ROOT=self._media_dir)
        self._media_override.enable()
        self.addCleanup(self._disable_media)

    def _disable_media(self):
        self._media_override.disable()
        shutil.rmtree(self._media_dir, ignore_errors=True)

    @staticmethod
    def create_profile() -> Profile:
        return Profile.objects.create(
            name="MI Muhammadiyah Karanganyar",
            tagline="Madrasahnya Para Juara",
            email="mimuhkra1@gmail.com",
            phone="0271-494485",
            address="Jl. Citarum I No. 9, Karanganyar",
            vision="Visi madrasah",
            mission=["Misi satu", "Misi dua"],
        )
