"""Model berita/arsip postingan madrasah."""

from django.db import models

from apps.utils import generate_unique_slug


class Category(models.Model):
    """Kategori konten (Berita, Prestasi, PPDB, dst.)."""

    name = models.CharField("Nama", max_length=100, unique=True)
    slug = models.SlugField("Slug", max_length=120, unique=True, blank=True)

    class Meta:
        verbose_name = "Kategori"
        verbose_name_plural = "Kategori"
        ordering = ["name"]

    def __str__(self) -> str:
        return self.name

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = generate_unique_slug(self, self.name)
        super().save(*args, **kwargs)


class NewsQuerySet(models.QuerySet):
    """QuerySet khusus berita."""

    def published(self):
        """Hanya berita yang sudah dipublikasikan."""
        return self.filter(status=News.Status.PUBLISHED)


class NewsManager(models.Manager.from_queryset(NewsQuerySet)):
    """Manager berita dengan method ``published()``."""

    def published(self):
        return self.get_queryset().published()


class News(models.Model):
    """Artikel/berita madrasah."""

    class Status(models.TextChoices):
        DRAFT = "draft", "Draft"
        PUBLISHED = "published", "Published"

    title = models.CharField("Judul", max_length=300)
    slug = models.SlugField("Slug", max_length=320, unique=True, blank=True)
    excerpt = models.TextField("Ringkasan", blank=True)
    content = models.TextField("Isi")
    image = models.ImageField("Gambar", upload_to="berita/", blank=True)
    status = models.CharField(
        "Status", max_length=20, choices=Status.choices, default=Status.DRAFT
    )
    published_at = models.DateTimeField("Tanggal publikasi", null=True, blank=True)
    categories = models.ManyToManyField(
        Category, verbose_name="Kategori", blank=True, related_name="news"
    )
    source_url = models.URLField(
        "Tautan sumber",
        blank=True,
        max_length=500,
        help_text="Tautan asli postingan (opsional).",
    )
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    objects = NewsManager()

    class Meta:
        verbose_name = "Berita"
        verbose_name_plural = "Berita"
        ordering = ["-published_at", "-created_at"]

    def __str__(self) -> str:
        return self.title

    @property
    def is_published(self) -> bool:
        return self.status == self.Status.PUBLISHED

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = generate_unique_slug(self, self.title)
        super().save(*args, **kwargs)
