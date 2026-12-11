"""Pengujian autentikasi JWT, permission, dan endpoint pengelolaan berita."""

from django.contrib.auth import get_user_model
from rest_framework import status
from rest_framework_simplejwt.tokens import RefreshToken

from apps.news.models import News
from tests.base import BaseAPITestCase, create_news


def bearer_for(user) -> dict:
    """Buat header Authorization JWT untuk pengguna tertentu."""
    access = str(RefreshToken.for_user(user).access_token)
    return {"HTTP_AUTHORIZATION": f"Bearer {access}"}


class AuthTests(BaseAPITestCase):
    def setUp(self):
        super().setUp()
        self.User = get_user_model()
        self.admin = self.User.objects.create_user(
            username="admin", password="rahasia123", is_staff=True, is_superuser=True
        )

    def test_login_kredensial_valid_mendapatkan_token(self):
        response = self.client.post(
            "/api/auth/token/",
            {"username": "admin", "password": "rahasia123"},
        )
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn("access", response.data)
        self.assertIn("refresh", response.data)

    def test_login_kredensial_salah_ditolak(self):
        response = self.client.post(
            "/api/auth/token/",
            {"username": "admin", "password": "salah"},
        )
        self.assertEqual(response.status_code, status.HTTP_401_UNAUTHORIZED)

    def test_refresh_token_menghasilkan_access_baru(self):
        refresh = str(RefreshToken.for_user(self.admin))
        response = self.client.post("/api/auth/token/refresh/", {"refresh": refresh})
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn("access", response.data)

    def test_me_mengembalikan_info_pengguna_login(self):
        response = self.client.get("/api/auth/me/", **bearer_for(self.admin))
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data["username"], "admin")
        self.assertTrue(response.data["is_staff"])


class KelolaBeritaPermissionTests(BaseAPITestCase):
    def setUp(self):
        super().setUp()
        User = get_user_model()
        self.editor = User.objects.create_user(
            username="editor", password="rahasia123", is_staff=True
        )
        self.biasa = User.objects.create_user(
            username="pengunjung", password="rahasia123", is_staff=False
        )

    def test_akses_kelola_tanpa_token_mendapat_401(self):
        response = self.client.get("/api/kelola/berita/")
        self.assertEqual(response.status_code, status.HTTP_401_UNAUTHORIZED)

    def test_pengguna_tanpa_peran_mengubah_berita_mendapat_403(self):
        news = create_news("Berita Awal")
        response = self.client.patch(
            f"/api/kelola/berita/{news.id}/",
            {"title": "Judul Baru"},
            **bearer_for(self.biasa),
        )
        self.assertEqual(response.status_code, status.HTTP_403_FORBIDDEN)

    def test_pengguna_tanpa_peran_melihat_daftar_kelola_mendapat_403(self):
        response = self.client.get("/api/kelola/berita/", **bearer_for(self.biasa))
        self.assertEqual(response.status_code, status.HTTP_403_FORBIDDEN)

    def test_editor_dapat_membuat_berita(self):
        payload = {
            "title": "Berita Baru dari Editor",
            "content": "Isi lengkap berita.",
            "status": "published",
        }
        response = self.client.post(
            "/api/kelola/berita/", payload, **bearer_for(self.editor)
        )
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertTrue(
            News.objects.filter(title="Berita Baru dari Editor", status="published").exists()
        )

    def test_editor_dapat_melihat_draft_pada_daftar_kelola(self):
        create_news("Berita Terbit")
        create_news("Sebuah Draft", status=News.Status.DRAFT, published_at=None)
        response = self.client.get("/api/kelola/berita/", **bearer_for(self.editor))
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data["count"], 2)

    def test_editor_dapat_menghapus_berita(self):
        news = create_news("Akan Dihapus")
        response = self.client.delete(
            f"/api/kelola/berita/{news.id}/", **bearer_for(self.editor)
        )
        self.assertEqual(response.status_code, status.HTTP_204_NO_CONTENT)
        self.assertFalse(News.objects.filter(pk=news.pk).exists())
