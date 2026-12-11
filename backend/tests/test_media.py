"""Pengujian upload gambar berita (tipe file & ukuran)."""

import io
import os

from django.contrib.auth import get_user_model
from PIL import Image
from rest_framework import status
from rest_framework_simplejwt.tokens import RefreshToken

from tests.base import BaseAPITestCase


def bearer_for(user) -> dict:
    access = str(RefreshToken.for_user(user).access_token)
    return {"HTTP_AUTHORIZATION": f"Bearer {access}"}


def png_bytes(width: int = 8, height: int = 8, noise: bool = False) -> bytes:
    """Hasilkan byte PNG kecil (atau PNG acak berukuran besar bila noise=True)."""
    if noise:
        image = Image.frombytes("RGB", (width, height), os.urandom(width * height * 3))
    else:
        image = Image.new("RGB", (width, height), (30, 120, 60))
    buffer = io.BytesIO()
    image.save(buffer, format="PNG")
    return buffer.getvalue()


class NewsImageUploadTests(BaseAPITestCase):
    def setUp(self):
        super().setUp()
        User = get_user_model()
        self.editor = User.objects.create_user(
            username="editor", password="rahasia123", is_staff=True
        )

    def _payload(self, file_obj) -> dict:
        return {
            "title": "Berita Berfoto",
            "content": "Isi berita yang memiliki gambar.",
            "image": file_obj,
        }

    def test_upload_gambar_valid_berhasil(self):
        from django.core.files.uploadedfile import SimpleUploadedFile

        file = SimpleUploadedFile("foto.png", png_bytes(), content_type="image/png")
        response = self.client.post(
            "/api/kelola/berita/",
            self._payload(file),
            format="multipart",
            **bearer_for(self.editor),
        )
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertTrue(response.data["image"])
        self.assertIn("berita/", response.data["image"])

    def test_upload_tipe_file_tidak_diizinkan_ditolak(self):
        from django.core.files.uploadedfile import SimpleUploadedFile

        file = SimpleUploadedFile(
            "dokumen.txt", b"ini bukan gambar", content_type="text/plain"
        )
        response = self.client.post(
            "/api/kelola/berita/",
            self._payload(file),
            format="multipart",
            **bearer_for(self.editor),
        )
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertIn("image", response.data)

    def test_upload_file_bukan_gambar_valid_ditolak(self):
        from django.core.files.uploadedfile import SimpleUploadedFile

        # Ekstensi .png tetapi isinya bukan gambar.
        file = SimpleUploadedFile("palsu.png", b"bukan isi gambar", content_type="image/png")
        response = self.client.post(
            "/api/kelola/berita/",
            self._payload(file),
            format="multipart",
            **bearer_for(self.editor),
        )
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertIn("image", response.data)

    def test_upload_gambar_terlalu_besar_ditolak(self):
        from django.core.files.uploadedfile import SimpleUploadedFile

        # PNG tak terkompresi ~7 MB (batas 2 MB).
        big_png = png_bytes(width=1600, height=1600, noise=True)
        self.assertGreater(len(big_png), 2 * 1024 * 1024)
        file = SimpleUploadedFile("besar.png", big_png, content_type="image/png")
        response = self.client.post(
            "/api/kelola/berita/",
            self._payload(file),
            format="multipart",
            **bearer_for(self.editor),
        )
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertIn("image", response.data)
