"""Pengujian endpoint publik lain: profil, layanan, pengurus, tautan."""

from rest_framework import status

from apps.links.models import Link
from apps.management.models import ManagementMember
from apps.services.models import Service
from tests.base import BaseAPITestCase


class ProfilTests(BaseAPITestCase):
    def test_profil_tampil(self):
        self.create_profile()
        response = self.client.get("/api/profil/")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data["name"], "MI Muhammadiyah Karanganyar")
        self.assertIsInstance(response.data["mission"], list)

    def test_profil_belum_ada_mendapat_404(self):
        response = self.client.get("/api/profil/")
        self.assertEqual(response.status_code, status.HTTP_404_NOT_FOUND)


class LayananTests(BaseAPITestCase):
    def test_daftar_layanan_hanya_yang_tayang(self):
        Service.objects.create(title="Program A", slug="program-a", is_published=True)
        Service.objects.create(title="Program B", slug="program-b", is_published=False)
        response = self.client.get("/api/layanan/")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        titles = [item["title"] for item in response.data["results"]]
        self.assertEqual(titles, ["Program A"])

    def test_detail_layanan_berdasarkan_slug(self):
        Service.objects.create(
            title="Kelas Tahfidz",
            slug="kelas-tahfidz",
            description="Program tahfidz 5 juz.",
            is_published=True,
        )
        response = self.client.get("/api/layanan/kelas-tahfidz/")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data["title"], "Kelas Tahfidz")

    def test_detail_layanan_tak_tayang_404(self):
        Service.objects.create(title="Rahasia", slug="rahasia", is_published=False)
        response = self.client.get("/api/layanan/rahasia/")
        self.assertEqual(response.status_code, status.HTTP_404_NOT_FOUND)


class PengurusTests(BaseAPITestCase):
    def test_pengurus_hanya_yang_tayang(self):
        ManagementMember.objects.create(
            name="Sartini, S.Pd., M.Pd.", position="Kepala Madrasah", is_published=True
        )
        ManagementMember.objects.create(
            name="Belum Tayang", position="Bendahara", is_published=False
        )
        response = self.client.get("/api/pengurus/")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        # Endpoint pengurus tidak dipaginasi (objek list polos).
        names = [item["name"] for item in response.data]
        self.assertEqual(names, ["Sartini, S.Pd., M.Pd."])


class TautanTests(BaseAPITestCase):
    def test_tautan_hanya_yang_aktif(self):
        Link.objects.create(title="Aktif", url="https://example.com", is_published=True)
        Link.objects.create(title="Nonaktif", url="https://example.org", is_published=False)
        response = self.client.get("/api/tautan/")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        titles = [item["title"] for item in response.data]
        self.assertEqual(titles, ["Aktif"])
