"""Model layanan/program madrasah."""

from django.db import models

from apps.utils import generate_unique_slug


class Service(models.Model):
    """Program, fasilitas, atau layanan madrasah yang ditampilkan publik."""

    title = models.CharField("Judul", max_length=200)
    slug = models.SlugField("Slug", max_length=220, unique=True, blank=True)
    description = models.TextField("Deskripsi", blank=True)
    image = models.ImageField("Gambar", upload_to="layanan/", blank=True)
    order = models.PositiveIntegerField("Urutan tampil", default=0)
    is_published = models.BooleanField("Tayang", default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "Layanan"
        verbose_name_plural = "Layanan"
        ordering = ["order", "title"]

    def __str__(self) -> str:
        return self.title

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = generate_unique_slug(self, self.title)
        super().save(*args, **kwargs)
