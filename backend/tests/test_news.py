"""Pengujian endpoint berita publik: daftar, draft, pencarian, pagination."""

from django.utils import timezone
from rest_framework import status

from apps.news.models import Category, News
from tests.base import BaseAPITestCase, create_news


class NewsPublicAPITests(BaseAPITestCase):
    def test_daftar_berita_publik_berhasil(self):
        create_news("Berita Pertama")
        response = self.client.get("/api/berita/")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn("results", response.data)
        self.assertEqual(response.data["count"], 1)
        self.assertEqual(response.data["results"][0]["title"], "Berita Pertama")

    def test_berita_draft_tidak_tampil_di_endpoint_publik(self):
        create_news("Berita Terbit", status=News.Status.PUBLISHED)
        draft = create_news("Berita Draft", status=News.Status.DRAFT, published_at=None)

        # Daftar publik hanya memuat berita published.
        response = self.client.get("/api/berita/")
        titles = [item["title"] for item in response.data["results"]]
        self.assertIn("Berita Terbit", titles)
        self.assertNotIn("Berita Draft", titles)

        # Detail draft tidak dapat diakses.
        detail = self.client.get(f"/api/berita/{draft.slug}/")
        self.assertEqual(detail.status_code, status.HTTP_404_NOT_FOUND)

    def test_pencarian_berita(self):
        create_news("Program Adiwiyata Madrasah", content="Cerita tentang program adiwiyata.")
        create_news("Kegiatan Olahraga", content="Lomba lari antar kelas.")

        response = self.client.get("/api/berita/", {"search": "adiwiyata"})
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data["count"], 1)
        self.assertEqual(response.data["results"][0]["title"], "Program Adiwiyata Madrasah")

    def test_pagination_berita_maksimal_6_per_halaman(self):
        for index in range(7):
            create_news(
                f"Berita {index}",
                published_at=timezone.now() - timezone.timedelta(minutes=index),
            )

        page1 = self.client.get("/api/berita/")
        self.assertEqual(page1.status_code, status.HTTP_200_OK)
        self.assertEqual(page1.data["count"], 7)
        self.assertEqual(len(page1.data["results"]), 6)
        self.assertIsNotNone(page1.data["next"])
        self.assertIsNone(page1.data["previous"])

        page2 = self.client.get("/api/berita/", {"page": 2})
        self.assertEqual(page2.status_code, status.HTTP_200_OK)
        self.assertEqual(len(page2.data["results"]), 1)

    def test_filter_kategori(self):
        kategori = Category.objects.create(name="Prestasi", slug="prestasi")
        matching = create_news("Juara Olimpiade")
        matching.categories.add(kategori)
        create_news("Berita Umum")

        response = self.client.get("/api/berita/", {"kategori": "prestasi"})
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data["count"], 1)
        self.assertEqual(response.data["results"][0]["title"], "Juara Olimpiade")

    def test_daftar_kategori_hanya_yang_dipakai_berita_terbit(self):
        dipakai = Category.objects.create(name="Prestasi", slug="prestasi")
        Category.objects.create(name="Tak Terpakai", slug="tak-terpakai")
        berita = create_news("Juara Olimpiade")
        berita.categories.add(dipakai)

        kategori_draf = Category.objects.create(name="Kategori Draf", slug="kategori-draf")
        draf = create_news("Masih Draf", status=News.Status.DRAFT, published_at=None)
        draf.categories.add(kategori_draf)

        response = self.client.get("/api/kategori/")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        names = [item["name"] for item in response.data]
        self.assertIn("Prestasi", names)
        self.assertNotIn("Tak Terpakai", names)
        self.assertNotIn("Kategori Draf", names)
