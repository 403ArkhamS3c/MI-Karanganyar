"""Model tautan eksternal."""

from django.db import models


class Link(models.Model):
    """Tautan eksternal yang ditampilkan pada website."""

    title = models.CharField("Judul", max_length=150)
    url = models.URLField("URL")
    description = models.CharField("Deskripsi", max_length=300, blank=True)
    order = models.PositiveIntegerField("Urutan tampil", default=0)
    is_published = models.BooleanField("Tayang", default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "Tautan"
        verbose_name_plural = "Tautan"
        ordering = ["order", "title"]

    def __str__(self) -> str:
        return self.title
