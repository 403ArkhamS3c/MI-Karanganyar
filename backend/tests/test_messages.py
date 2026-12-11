"""Pengujian pesan kontak: validasi, throttling, dan pengelolaan."""

from django.contrib.auth import get_user_model
from django.core.cache import cache
from rest_framework import status
from rest_framework.throttling import SimpleRateThrottle
from rest_framework_simplejwt.tokens import RefreshToken

from apps.messages.models import ContactMessage
from tests.base import BaseAPITestCase


def bearer_for(user) -> dict:
    access = str(RefreshToken.for_user(user).access_token)
    return {"HTTP_AUTHORIZATION": f"Bearer {access}"}


class ContactMessageTests(BaseAPITestCase):
    def test_kirim_pesan_valid_mendapat_201(self):
        payload = {
            "name": "Budi Santoso",
            "email": "budi@example.com",
            "subject": "Pendaftaran siswa baru",
            "body": "Assalamualaikum, saya ingin menanyakan pendaftaran anak saya.",
        }
        response = self.client.post("/api/pesan/", payload)
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertTrue(ContactMessage.objects.filter(email="budi@example.com").exists())

    def test_email_tidak_valid_mendapat_400(self):
        payload = {
            "name": "Budi",
            "email": "bukan-email",
            "subject": "Halo",
            "body": "Pesan singkat.",
        }
        response = self.client.post("/api/pesan/", payload)
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertIn("email", response.data)

    def test_field_wajib_kosong_mendapat_400(self):
        response = self.client.post(
            "/api/pesan/", {"name": "", "email": "a@b.com", "subject": "", "body": ""}
        )
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)

    def test_pengiriman_berlebih_mendapat_429(self):
        # Catatan: DRF menyimpan THROTTLE_RATES sebagai class attribute yang
        # dibaca saat import, sehingga perlu dipatch langsung (bukan lewat
        # override_settings) agar rate 2/min aktif selama test ini.
        original_rates = SimpleRateThrottle.THROTTLE_RATES
        SimpleRateThrottle.THROTTLE_RATES = {**original_rates, "pesan": "2/min"}
        self.addCleanup(
            setattr, SimpleRateThrottle, "THROTTLE_RATES", original_rates
        )
        cache.clear()

        payload = {
            "name": "Spammer",
            "email": "spam@example.com",
            "subject": "Spam",
            "body": "Pesan berulang.",
        }
        statuses = []
        for _ in range(3):
            response = self.client.post("/api/pesan/", payload)
            statuses.append(response.status_code)
        self.assertEqual(statuses[:2], [status.HTTP_201_CREATED] * 2)
        self.assertEqual(statuses[2], status.HTTP_429_TOO_MANY_REQUESTS)


class KelolaPesanTests(BaseAPITestCase):
    def setUp(self):
        super().setUp()
        User = get_user_model()
        self.editor = User.objects.create_user(
            username="editor", password="rahasia123", is_staff=True
        )
        self.message = ContactMessage.objects.create(
            name="Ibu Siti",
            email="siti@example.com",
            subject="Info ekstrakurikuler",
            body="Apakah ekstrakurikuler robotik dibuka tahun ini?",
        )

    def test_kelola_pesan_tanpa_token_mendapat_401(self):
        response = self.client.get("/api/kelola/pesan/")
        self.assertEqual(response.status_code, status.HTTP_401_UNAUTHORIZED)

    def test_editor_dapat_melihat_pesan_masuk(self):
        response = self.client.get("/api/kelola/pesan/", **bearer_for(self.editor))
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data["count"], 1)

    def test_editor_menandai_pesan_dibaca(self):
        response = self.client.patch(
            f"/api/kelola/pesan/{self.message.id}/",
            {"is_read": True},
            **bearer_for(self.editor),
        )
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.message.refresh_from_db()
        self.assertTrue(self.message.is_read)

    def test_isi_pesan_tidak_bisa_diubah_via_api(self):
        response = self.client.patch(
            f"/api/kelola/pesan/{self.message.id}/",
            {"body": "diubah", "is_read": True},
            **bearer_for(self.editor),
        )
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.message.refresh_from_db()
        self.assertNotEqual(self.message.body, "diubah")
