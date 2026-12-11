"""Model pengurus madrasah yang ditampilkan pada website."""

from django.db import models


class ManagementMember(models.Model):
    """
    Anggota pengurus madrasah.

    Hanya memuat posisi struktural (kepala madrasah, wakil kepala,
    kepala tata usaha, bendahara, dst.) yang telah terverifikasi —
    bukan seluruh guru.
    """

    name = models.CharField("Nama", max_length=200)
    position = models.CharField("Jabatan", max_length=200)
    period = models.CharField("Periode", max_length=100, blank=True)
    photo = models.ImageField("Foto", upload_to="pengurus/", blank=True)
    order = models.PositiveIntegerField("Urutan tampil", default=0)
    is_published = models.BooleanField("Tayang", default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "Pengurus"
        verbose_name_plural = "Pengurus"
        ordering = ["order", "name"]

    def __str__(self) -> str:
        return f"{self.name} — {self.position}"
