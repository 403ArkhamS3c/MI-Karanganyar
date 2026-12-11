"""Model pesan dari formulir kontak."""

from django.db import models


class ContactMessage(models.Model):
    """Pesan masuk dari pengunjung website (disimpan, bukan dikirim ke email)."""

    name = models.CharField("Nama pengirim", max_length=150)
    email = models.EmailField("Email pengirim")
    subject = models.CharField("Subjek", max_length=200)
    body = models.TextField("Isi pesan")
    is_read = models.BooleanField("Sudah dibaca", default=False)
    created_at = models.DateTimeField("Waktu kirim", auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "Pesan kontak"
        verbose_name_plural = "Pesan kontak"
        ordering = ["-created_at"]

    def __str__(self) -> str:
        return f"{self.name} — {self.subject}"
